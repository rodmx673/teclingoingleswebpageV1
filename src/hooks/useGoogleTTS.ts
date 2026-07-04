'use client'

import { useState, useRef, useCallback, useEffect } from 'react'

interface TTSSpeakOptions {
  text: string
  languageCode?: string
  voiceName?: string
  speakingRate?: number
  onStart?: () => void
  onEnd?: () => void
  onError?: (err: any) => void
}

export function useGoogleTTS() {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isServerAvailable, setIsServerAvailable] = useState<boolean | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    audioRef.current = new Audio()
    audioRef.current.onended = () => setIsSpeaking(false)
    audioRef.current.onerror = () => setIsSpeaking(false)
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.src = ''
      }
    }
  }, [])

  const speak = useCallback(async (options: TTSSpeakOptions) => {
    const {
      text,
      languageCode = 'en-US',
      voiceName = 'en-US-Neural2-J',
      speakingRate = 1.0,
      onStart,
      onEnd,
      onError,
    } = options

    if (isServerAvailable === false) {
      return fallbackToWebSpeech(text, speakingRate, onStart, onEnd)
    }

    try {
      const res = await fetch('/api/tts/synthesize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, languageCode, voiceName, speakingRate }),
      })

      if (!res.ok) {
        setIsServerAvailable(false)
        return fallbackToWebSpeech(text, speakingRate, onStart, onEnd)
      }

      const data = await res.json()
      if (!data.audioContent) {
        setIsServerAvailable(false)
        return fallbackToWebSpeech(text, speakingRate, onStart, onEnd)
      }

      setIsServerAvailable(true)
      setIsSpeaking(true)
      onStart?.()

      const audio = audioRef.current
      if (!audio) return

      audio.src = `data:audio/mp3;base64,${data.audioContent}`
      audio.play().catch((err) => {
        console.warn('Audio playback failed, fallback to Web Speech:', err)
        setIsServerAvailable(false)
        fallbackToWebSpeech(text, speakingRate, onStart, onEnd)
      })

      audio.onended = () => {
        setIsSpeaking(false)
        onEnd?.()
      }
      audio.onerror = () => {
        setIsSpeaking(false)
        onError?.(new Error('Audio playback error'))
      }
    } catch {
      setIsServerAvailable(false)
      fallbackToWebSpeech(text, speakingRate, onStart, onEnd)
    }
  }, [isServerAvailable])

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.src = ''
    }
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }
    setIsSpeaking(false)
  }, [])

  return { speak, stop, isSpeaking }
}

function fallbackToWebSpeech(
  text: string,
  rate: number,
  onStart?: () => void,
  onEnd?: () => void
) {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  window.speechSynthesis.cancel()
  const cleanText = text.replace(/\*\*/g, '').replace(/[🛡️🤖👾🤝✨⭐💬🔊]/g, '')
  const utterance = new SpeechSynthesisUtterance(cleanText)
  utterance.lang = 'en-US'
  utterance.rate = rate
  const voices = window.speechSynthesis.getVoices()
  const englishVoices = voices.filter(v => v.lang.startsWith('en'))
  const preferred = ['google us english', 'google uk english', 'natural', 'samantha', 'susan', 'zira']
  for (const pref of preferred) {
    const match = englishVoices.find(v => v.name.toLowerCase().includes(pref))
    if (match) { utterance.voice = match; break }
  }
  utterance.onstart = () => onStart?.()
  utterance.onend = () => onEnd?.()
  window.speechSynthesis.speak(utterance)
}
