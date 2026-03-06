import { useState, useEffect } from 'react';

interface CountdownTime {
  hours: number;
  minutes: number;
  seconds: number;
}

export function useCountdown(initialHours: number = 4): CountdownTime {
  const [timeLeft, setTimeLeft] = useState<CountdownTime>({
    hours: initialHours,
    minutes: 59,
    seconds: 59
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.hours === 0 && prev.minutes === 0 && prev.seconds === 0) {
          return { hours: initialHours, minutes: 59, seconds: 59 };
        }
        
        let newSeconds = prev.seconds - 1;
        let newMinutes = prev.minutes;
        let newHours = prev.hours;
        
        if (newSeconds < 0) {
          newSeconds = 59;
          newMinutes -= 1;
        }
        
        if (newMinutes < 0) {
          newMinutes = 59;
          newHours -= 1;
        }
        
        return { hours: newHours, minutes: newMinutes, seconds: newSeconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [initialHours]);

  return timeLeft;
}

export function useStockCounter(initialStock: number = 47): number {
  const [stock, setStock] = useState(initialStock);

  useEffect(() => {
    // Randomly decrease stock occasionally
    const interval = setInterval(() => {
      if (Math.random() > 0.7 && stock > 5) {
        setStock(prev => Math.max(prev - 1, 5));
      }
    }, 15000);

    return () => clearInterval(interval);
  }, [stock]);

  return stock;
}

export function useVisitorCounter(): number {
  const [visitors, setVisitors] = useState(1247);

  useEffect(() => {
    const interval = setInterval(() => {
      // Random fluctuation between -2 and +5
      const change = Math.floor(Math.random() * 8) - 2;
      setVisitors(prev => Math.max(prev + change, 1000));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return visitors;
}