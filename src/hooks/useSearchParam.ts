"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

function useSearchParam(paramKey: string, defaultValue: string) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const value = searchParams.get(paramKey) ?? defaultValue;

  const buildUrl = useCallback(
    (newValue: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(paramKey, newValue);
      return `${pathname}?${params.toString()}`;
    },
    [searchParams, pathname, paramKey],
  );

  const setValue = useCallback(
    (newValue: string) => router.replace(buildUrl(newValue)),
    [router, buildUrl],
  );

  const pushValue = useCallback(
    (newValue: string) => router.push(buildUrl(newValue)),
    [router, buildUrl],
  );

  return { value, setValue, pushValue };
}

export default useSearchParam;
