"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "./api";

export function useApi<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setData(null);
    setError("");
    api<T>(path)
      .then((d) => { if (active) setData(d); })
      .catch((e) => { if (active) { setError(e.message); toast.error(e.message); } });
    return () => { active = false; };
  }, [path]);

  return { data, error };
}