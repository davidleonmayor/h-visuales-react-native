import { useState } from "react";

interface Props {
  initialValue: number;
  min: number;
  max: number;
  incStep?: 1;
  decStep?: 1;
}

/*
 * increment and decrement counter logic
 */
export function useCounter({
  initialValue = 0,
  min,
  max,
  decStep,
  incStep,
}: Props) {
  const [counter, setCounter] = useState<number>(initialValue);
  const [history, setHistory] = useState<number[]>([]);

  function increment() {
    if (counter < max) {
      setHistory([...history, counter]);
      setCounter((prev) => (incStep ? prev + incStep : prev + 1));
    }
  }

  function decrement() {
    if (counter > min) {
      setHistory([...history, counter]);
      setCounter((prev) => (incStep ? prev - incStep : prev - 1));
    }
  }

  function resetCounter() {
    setHistory([...history, counter]);
    setCounter(initialValue);
  }

  return {
    counter,
    history,
    increment,
    decrement,
    resetCounter,
  };
}
