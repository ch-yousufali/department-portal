import { useState } from "react";

export function IOSInstallBanner() {
  const [dismissed, setDismissed] = useState(
    () => localStorage.getItem("ios-banner-dismissed") === "1"
  );

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches;

  if (!isIOS || isStandalone || dismissed) return null;

  return (
    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4 flex gap-3">
      <div className="flex-1 text-sm">
        <p className="font-medium text-amber-900">Enable notifications on iOS</p>
        <p className="text-amber-800 mt-1">
          Tap Share → Add to Home Screen, then open the app from your home screen to receive push notifications.
        </p>
      </div>
      <button
        onClick={() => {
          localStorage.setItem("ios-banner-dismissed", "1");
          setDismissed(true);
        }}
        className="text-amber-700 text-sm shrink-0"
      >
        Dismiss
      </button>
    </div>
  );
}
