"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { FaMobileScreenButton } from "react-icons/fa6";
import { IoShareOutline } from "react-icons/io5";

/** Chrome, Edge and Samsung Internet offer installing through this event. */
type InstallPromptEvent = Event & { prompt: () => Promise<{ outcome: "accepted" | "dismissed" }> };

const noSubscribe = () => () => {};

/** Already opened as an app from the home screen: nothing to offer. */
const isStandalone = () =>
  window.matchMedia("(display-mode: standalone)").matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true;

/** iPhone and iPad have no install prompt: there it goes through Share → "Zet op beginscherm". */
const isIos = () =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.userAgent.includes("Macintosh") && navigator.maxTouchPoints > 1);

/**
 * "Zet op je beginscherm": installs the site as an app where the browser allows it,
 * and explains the two taps on iPhone and iPad. Hidden everywhere else.
 */
export default function InstallApp() {
  const standalone = useSyncExternalStore(noSubscribe, isStandalone, () => true);
  const ios = useSyncExternalStore(noSubscribe, isIos, () => false);
  const [prompt, setPrompt] = useState<InstallPromptEvent | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPromptEvent);
    };
    const onInstalled = () => setInstalled(true);

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (standalone || installed || (!prompt && !ios)) return null;

  const install = async () => {
    if (prompt) {
      const { outcome } = await prompt.prompt();
      if (outcome === "accepted") setInstalled(true);
      setPrompt(null);
    } else {
      setShowHint((shown) => !shown);
    }
  };

  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <button
        type="button"
        onClick={install}
        aria-expanded={prompt ? undefined : showHint}
        className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-foreground hover:text-primary-text transition-colors cursor-pointer"
      >
        <FaMobileScreenButton aria-hidden="true" />
        Zet Salsera Cubana op je beginscherm
      </button>
      {showHint && (
        <p className="text-sm text-foreground/70 max-w-xs">
          Tik in Safari op Deel{" "}
          <IoShareOutline aria-hidden="true" className="inline -mt-1 text-white" /> en kies{" "}
          <strong className="text-white">Zet op beginscherm</strong>.
        </p>
      )}
    </div>
  );
}
