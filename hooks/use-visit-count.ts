import { useState, useEffect } from "react";
import { VISIT_KEY } from "@/lib/constants";

export function useVisitCount() {
  const [visitCount, setVisitCount] = useState<number | null>(null);

  useEffect(() => {
    const storedCount = Number(localStorage.getItem(VISIT_KEY) || "0");
    const newCount = storedCount + 1;
    localStorage.setItem(VISIT_KEY, String(newCount));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisitCount(newCount);
  }, []);

  return visitCount;
}
