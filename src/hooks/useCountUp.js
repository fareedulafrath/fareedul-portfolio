import { useEffect, useRef, useState } from 'react';

export const useCountUp = (target, duration = 2000, start = false) => {
  const [count, setCount] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!start || startedRef.current) return;
    startedRef.current = true;

    const numericTarget = parseFloat(target.toString().replace(/[^0-9.]/g, ''));
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * numericTarget));
      if (progress < 1) requestAnimationFrame(tick);
      else setCount(numericTarget);
    };

    requestAnimationFrame(tick);
  }, [start, target, duration]);

  return count;
};
