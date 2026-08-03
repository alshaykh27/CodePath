import { useEffect, useState } from "react";

/**
 * Hook لقراءة وكتابة قيمة في localStorage مع مزامنة تلقائية.
 * @param {string} key مفتاح التخزين
 * @param {*} initialValue القيمة الابتدائية
 * @returns {[value, setValue]}
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* تجاهل أخطاء التخزين */
    }
  }, [key, value]);

  return [value, setValue];
}
