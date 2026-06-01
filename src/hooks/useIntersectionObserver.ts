"use client";

import { useCallback, useEffect, useRef } from "react";

export function useIntersectionObserver<T extends Element>(
  callback: () => void,
  options?: IntersectionObserverInit,
): React.RefCallback<T> {
  const callbackRef = useRef(callback);
  useEffect(() => {
    callbackRef.current = callback;
  });

  const optionsKey = JSON.stringify(options);

  return useCallback(
    (node: T | null) => {
      if (!node) return;
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) callbackRef.current();
      }, options);
      observer.observe(node);
      return () => observer.disconnect();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [optionsKey],
  );
}
