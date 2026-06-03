"use client";

import { useCallback, useEffect, useRef } from "react";

export function useIntersectionObserver<T extends Element>(
  callback: () => void,
  enabled: boolean,
  options?: IntersectionObserverInit,
): React.RefCallback<T> {
  const callbackRef = useRef(callback);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(function syncCallback() {
    callbackRef.current = callback;
  });

  return useCallback(
    (node: T | null) => {
      observerRef.current?.disconnect();
      if (!node || !enabled) return;

      observerRef.current = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) callbackRef.current();
      }, options);
      observerRef.current.observe(node);
    },

    [enabled],
  );
}
