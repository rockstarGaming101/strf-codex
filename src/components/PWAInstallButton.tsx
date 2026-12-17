import React, { useState } from 'react';
import { Check, Download, ExternalLink, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';
import { downloadOfflineWikiHtml } from '../utils/offlineExport';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, isInIframe, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  if (isInstalled) {
    return null;
  }

  // 1-Click Native Android / Chrome PWA Install when prompt is available
  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="min-h-[40px] px-3.5 py-2 rounded-md bg-[#D8CEB8] hover:bg-[#EFE8D8] text-[#141210] text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        <Download className="w-3.5 h-3.5" />
        Install App
      </button>
    );
  }

  // Inside embedded preview iframe: browsers block PWA install inside iframes,
  // so 1 tap opens the standalone URL directly in Chrome where 1-click install activates.
  if (isInIframe) {
    return (
      <a
        href={typeof window !== 'undefined' ? window.location.href : '/'}
        target="_blank"
        rel="noopener noreferrer"
        className="min-h-[40px] px-3.5 py-2 rounded-md bg-[#D8CEB8] hover:bg-[#EFE8D8] text-[#141210] text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
      >
        <ExternalLink className="w-3.5 h-3.5" />
        Open to Install
      </a>
    );
  }

  // iOS Safari (Apple blocks beforeinstallprompt)
  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="min-h-[40px] px-3.5 py-2 rounded-md border border-[#5B4B2E] bg-[#1E1913] hover:border-[#C8A252] text-[#E5C16C] text-xs font-medium inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          Install iOS
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
            <div className="w-full max-w-sm rounded-xl border border-[#5B4B2E] bg-[#171411] p-6 shadow-2xl space-y-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg text-[#EFE8D8] font-semibold">
                  Install on iPhone / iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="p-1.5 text-[#A69A84] hover:text-[#EFE8D8] cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-[#DED4BF] leading-relaxed">
                1. Tap <strong>Share</strong> in Safari.<br />
                2. Tap <strong>Add to Home Screen</strong>.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full min-h-[44px] rounded-md bg-[#D8CEB8] text-[#141210] text-sm font-semibold cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  // Direct 1-click offline HTML package download when browser suppresses beforeinstallprompt
  const handleOneClickDownload = () => {
    downloadOfflineWikiHtml();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <button
      type="button"
      onClick={handleOneClickDownload}
      className="min-h-[40px] px-3.5 py-2 rounded-md bg-[#D8CEB8] hover:bg-[#EFE8D8] text-[#141210] text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
    >
      {downloaded ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
      {downloaded ? 'Saved Offline' : 'Download Offline'}
    </button>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-20 md:bottom-4 left-4 z-50 flex items-center gap-2 rounded-md border border-[#6E5631] bg-[#1B1712] px-3 py-2 text-xs font-medium text-[#E5C16C] shadow-lg">
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>Offline Mode — Local Wiki Active</span>
    </div>
  );
};
