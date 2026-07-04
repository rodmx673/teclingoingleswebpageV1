import { useState, useEffect } from 'react';

export function useFreemiumGate(selectedLevel: string = 'A1') {
  const [isPremiumUser, setIsPremiumUser] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('teclingo_is_premium') === 'true';
    }
    return false;
  });
  
  const [interactionCount, setInteractionCount] = useState<number>(0);
  const [showPremiumModal, setShowPremiumModal] = useState<boolean>(false);

  useEffect(() => {
    const handleStorageChange = () => {
      setIsPremiumUser(localStorage.getItem('teclingo_is_premium') === 'true');
    };
    window.addEventListener('storage', handleStorageChange);
    // Also periodically poll local storage as a fallback
    const interval = setInterval(handleStorageChange, 1000);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const levelUpper = selectedLevel ? selectedLevel.toUpperCase() : 'A1';
  const isFreeLevel = levelUpper === 'A1';
  const isLocked = !isPremiumUser && !isFreeLevel && interactionCount >= 1;

  const incrementInteraction = () => {
    setInteractionCount(prev => prev + 1);
  };

  const resetInteractions = () => {
    setInteractionCount(0);
  };

  return {
    isPremiumUser,
    setIsPremiumUser: (val: boolean) => {
      localStorage.setItem('teclingo_is_premium', String(val));
      setIsPremiumUser(val);
      window.dispatchEvent(new Event('storage'));
    },
    interactionCount,
    setInteractionCount,
    incrementInteraction,
    resetInteractions,
    isLocked,
    showPremiumModal,
    setShowPremiumModal,
  };
}
