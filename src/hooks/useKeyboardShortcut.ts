import { useEffect } from "react";

export function useKeyboardShortcut(
  key: string,
  callback: () => void,
  ctrlOrCmd: boolean = true
) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const isCmdOrCtrl = ctrlOrCmd ? event.metaKey || event.ctrlKey : true;
      if (isCmdOrCtrl && event.key.toLowerCase() === key.toLowerCase()) {
        event.preventDefault();
        callback();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [key, callback, ctrlOrCmd]);
}
