"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "./api";

export function useApi<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let active = true;
    setData(null);
    setError("");
    api<T>(path)
      .then((d) => { if (active) setData(d); })
      .catch((e) => { if (active) { setError(e.message); toast.error(e.message); } });
    return () => { active = false; };
  }, [path, tick]);

  const refetch = useCallback(() => setTick((t) => t + 1), []);
  return { data, error, refetch };
}
