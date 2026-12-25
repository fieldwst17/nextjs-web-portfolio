"use client";
import { useCallback, useEffect, useRef, useState } from "react";

// One message at a time. A new one restarts the 3 seconds.
export function useToast() {
  const [toast, setToast] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const showToast = useCallback((message, type = "success") => {
    clearTimeout(timer.current);
    setToast({ message, type });
    timer.current = setTimeout(() => setToast(null), 3000);
  }, []);

  return [toast, showToast];
}
