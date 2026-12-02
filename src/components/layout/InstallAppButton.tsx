"use client";

import { Download } from "lucide-react";
import { useEffect, useState } from "react";

interface InstallPromptEvent extends Event {
  prompt(): Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function InstallAppButton() {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);

  useEffect(() => {
    const handleInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const handleAppInstalled = () => setInstallPrompt(null);

    window.addEventListener("beforeinstallprompt", handleInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  if (!installPrompt) return null;

  const handleInstall = () => {
    setInstallPrompt(null);
    void installPrompt.prompt().catch((error: unknown) => {
      console.warn("NovaFlix installation prompt failed.", error);
    });
  };

  return (
    <button
      type="button"
      onClick={handleInstall}
      aria-label="Cài ứng dụng NovaFlix"
      title="Cài ứng dụng NovaFlix"
      className="inline-flex min-h-11 lg:min-h-9 min-w-11 lg:min-w-9 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-red-500/35 bg-red-950/85 px-2.5 text-xs font-semibold text-red-100 transition-colors hover:bg-red-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
    >
      <Download aria-hidden="true" className="size-4" />
      <span className="lg:hidden xl:inline">Cài app</span>
    </button>
  );
}
