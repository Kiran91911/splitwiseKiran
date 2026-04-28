import { useState, useCallback } from "react";

/**
 * Simple boolean toggle hook returning an object for destructuring
 * @param {boolean} initial
 * @returns {{ value: boolean, toggle: () => void, on: () => void, off: () => void }}
 */
export function useToggle(initial = false) {
  const [value, setValue] = useState(initial);

  const toggle = useCallback(() => setValue((v) => !v), []);
  const on = useCallback(() => setValue(true), []);
  const off = useCallback(() => setValue(false), []);

  return { value, toggle, on, off };
}

