"use client";

import { useCallback, useEffect, useState } from "react";

export function useApiQuery<T>(
  key: string | number | undefined,
  query: () => Promise<T>,
  errorMessage: string,
) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(Boolean(key));

  const reload = useCallback(async () => {
    if (key === undefined) return;
    setIsLoading(true);
    setError(null);
    try {
      setData(await query());
    } catch (cause) {
      console.error(errorMessage, cause);
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [key, query, errorMessage]);

  useEffect(() => {
    if (key === undefined) {
      setIsLoading(false);
      return;
    }

    let isActive = true;
    setIsLoading(true);
    void query()
      .then((result) => isActive && setData(result))
      .catch((cause) => {
        if (!isActive) return;
        console.error(errorMessage, cause);
        setError(errorMessage);
      })
      .finally(() => isActive && setIsLoading(false));

    return () => {
      isActive = false;
    };
  }, [key]);

  return { data, error, isLoading, reload };
}
