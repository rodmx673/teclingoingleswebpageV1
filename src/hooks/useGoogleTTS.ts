'use client'

import { useState, useRef, useCallback } from 'react'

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
  const urlRef = useRef<string | null>(null)

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.src = ''
    }
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current)
      urlRef.current = null
    }
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }
    setIsSpeaking(false)
    audioRef.current = null
  }, [])

  const speak = useCallback(async (options: TTSSpeakOptions) => {
    const {
      text,
      speakingRate = 1.0,
      onStart,
      onEnd,
      onError,
    } = options

    stop()

    if (isServerAvailable === false) {
      fallbackToWebSpeech(text, speakingRate, onStart, onEnd)
      return
    }

    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, speakingRate }),
      })

      if (!res.ok) {
        setIsServerAvailable(false)
        fallbackToWebSpeech(text, speakingRate, onStart, onEnd)
        return
      }

      setIsServerAvailable(true)
      setIsSpeaking(true)
      onStart?.()

      const blob = await res.blob()
      const audioUrl = URL.createObjectURL(blob)
      urlRef.current = audioUrl

      const audio = new Audio()
      audioRef.current = audio
      audio.src = audioUrl
      audio.playbackRate = speakingRate

      audio.onended = () => {
        URL.revokeObjectURL(audioUrl)
        urlRef.current = null
        setIsSpeaking(false)
        onEnd?.()
        audioRef.current = null
      }

      audio.onerror = () => {
        URL.revokeObjectURL(audioUrl)
        urlRef.current = null
        setIsSpeaking(false)
        onError?.(new Error('Audio playback error'))
        audioRef.current = null
      }

      audio.play().catch((err) => {
        console.warn('Audio playback failed, fallback to Web Speech:', err)
        URL.revokeObjectURL(audioUrl)
        urlRef.current = null
        setIsServerAvailable(false)
        fallbackToWebSpeech(text, speakingRate, onStart, onEnd)
      })
    } catch {
      setIsServerAvailable(false)
      fallbackToWebSpeech(text, speakingRate, onStart, onEnd)
    }
  }, [isServerAvailable, stop])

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
