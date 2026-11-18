import { useEffect, useState } from "react";

/** Today's date as display text, computed after hydration to avoid server/client mismatch. */
export function useTodayLabel() {
  const [label, setLabel] = useState("");
  useEffect(() => {
    setLabel(
      new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }),
    );
  }, []);
  return label;
}
