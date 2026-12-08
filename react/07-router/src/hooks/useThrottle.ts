import { useEffect, useRef, useState } from "react";

export const useThrottle = <T>(value: T, delay: number): T => {
  const [throttledValue, setThrottledValue] = useState<T>(value);
  const lastExecuted = useRef<number>(0);

  useEffect(() => {
    const now = Date.now();
    const remaining = delay - (now - lastExecuted.current);

    const timeout = setTimeout(
      () => {
        lastExecuted.current = Date.now();
        setThrottledValue(value);
        console.log("throttled value", value);
      },
      Math.max(remaining, 0),
    );

    return () => clearTimeout(timeout);
  }, [value, delay]);

  return throttledValue;
};
