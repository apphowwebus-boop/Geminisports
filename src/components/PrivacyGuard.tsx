import React, { useEffect, useRef, useState } from 'react';
import { Lock, ShieldAlert } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

/**
 * Web-layer privacy guard that disables right-click image saving, image dragging,
 * clipboard copy/cut/paste, text selection, print/source/inspect keyboard shortcuts,
 * and activates an immediate blur curtain on PrintScreen, screenshot key chords,
 * tab switching, or window focus loss.
 */
export const PrivacyGuard: React.FC = () => {
  const [curtainReason, setCurtainReason] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const lockTimerRef = useRef<number | null>(null);
  const hasInteractedRef = useRef(false);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2200);
  };

  const triggerTemporaryCurtain = (reason: string, durationMs = 2600) => {
    setCurtainReason(reason);
    if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => {
      if (document.hasFocus() && !document.hidden) {
        setCurtainReason(null);
      }
    }, durationMs);
  };

  useEffect(() => {
    const clearSelectionSafely = () => {
      try {
        window.getSelection()?.removeAllRanges();
      } catch {
        // Ignore selection errors
      }
    };

    const blankClipboard = () => {
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          void navigator.clipboard.writeText('').catch(() => {});
        }
      } catch {
        // Clipboard API may be denied without gesture
      }
    };

    const handleFirstInteraction = () => {
      hasInteractedRef.current = true;
    };

    const blockContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      showToast('DARSA IMPEX · Right-click & image download disabled');
    };

    const blockDrag = (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
    };

    const blockSelect = (e: Event) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      e.preventDefault();
      clearSelectionSafely();
    };

    const blockClipboard = (e: ClipboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.clipboardData) {
        try {
          e.clipboardData.setData('text/plain', '');
        } catch {
          // Ignore immutable clipboard data
        }
      }
      blankClipboard();
      showToast('DARSA IMPEX · Copy & paste disabled');
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const keyLower = (e.key || '').toLowerCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;
      const shift = e.shiftKey;

      // PrintScreen / SysRq key capture prevention
      if (e.key === 'PrintScreen' || e.code === 'PrintScreen' || e.keyCode === 44) {
        e.preventDefault();
        e.stopPropagation();
        blankClipboard();
        triggerTemporaryCurtain('Screen Capture Blocked · DARSA IMPEX Protected Catalog', 3200);
        return;
      }

      // macOS Cmd+Shift+3 / 4 / 5 / 6 or Windows Win+Shift+S screenshot chords
      if (e.metaKey && shift && (keyLower === '3' || keyLower === '4' || keyLower === '5' || keyLower === '6' || keyLower === 's')) {
        e.preventDefault();
        e.stopPropagation();
        blankClipboard();
        triggerTemporaryCurtain('Screen Capture Blocked · DARSA IMPEX Protected Catalog', 3200);
        return;
      }

      // Developer Tools shortcuts (F12, Ctrl/Cmd+Shift+I/J/C/K, Cmd+Option+I/J/C/U)
      if (
        e.key === 'F12' ||
        (ctrlOrMeta && shift && (keyLower === 'i' || keyLower === 'j' || keyLower === 'c' || keyLower === 'k')) ||
        (e.metaKey && e.altKey && (keyLower === 'i' || keyLower === 'j' || keyLower === 'c' || keyLower === 'u'))
      ) {
        e.preventDefault();
        e.stopPropagation();
        showToast('DARSA IMPEX · Inspection tools locked');
        return;
      }

      // Print, Save Page, View Source, Select All, Copy, Cut, Paste
      if (
        ctrlOrMeta &&
        (keyLower === 'p' ||
          keyLower === 's' ||
          keyLower === 'u' ||
          keyLower === 'c' ||
          keyLower === 'x' ||
          keyLower === 'v' ||
          keyLower === 'a')
      ) {
        e.preventDefault();
        e.stopPropagation();
        if (keyLower === 'p') {
          triggerTemporaryCurtain('Printing & PDF Export Disabled', 2400);
        } else {
          showToast('DARSA IMPEX · Copy, save & source shortcuts disabled');
        }
        clearSelectionSafely();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen' || e.code === 'PrintScreen' || e.keyCode === 44) {
        blankClipboard();
        triggerTemporaryCurtain('Screen Capture Blocked · DARSA IMPEX Protected Catalog', 3200);
      }
    };

    const handleBeforePrint = () => {
      setCurtainReason('Printing & PDF Export Disabled · DARSA IMPEX');
    };

    const handleAfterPrint = () => {
      if (document.hasFocus() && !document.hidden) {
        setCurtainReason(null);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setCurtainReason('Screen Protected · Return to View DARSA IMPEX Studio');
      } else if (document.hasFocus()) {
        setCurtainReason(null);
      }
    };

    const handleWindowBlur = () => {
      // Protect content whenever an external capture app/window takes focus
      if (hasInteractedRef.current) {
        setCurtainReason('Screen Protected While Window Unfocused');
      }
    };

    const handleWindowFocus = () => {
      if (!document.hidden) {
        setCurtainReason(null);
      }
    };

    const clearOnPointerActive = () => {
      hasInteractedRef.current = true;
      if (!document.hidden && document.hasFocus()) {
        setCurtainReason((prev) =>
          prev && prev.includes('Unfocused') ? null : prev,
        );
      }
    };

    document.addEventListener('pointerdown', handleFirstInteraction, { capture: true, passive: true });
    document.addEventListener('contextmenu', blockContextMenu, { capture: true });
    document.addEventListener('dragstart', blockDrag, { capture: true });
    document.addEventListener('selectstart', blockSelect, { capture: true });
    document.addEventListener('copy', blockClipboard, { capture: true });
    document.addEventListener('cut', blockClipboard, { capture: true });
    document.addEventListener('paste', blockClipboard, { capture: true });
    window.addEventListener('keydown', handleKeyDown, { capture: true });
    window.addEventListener('keyup', handleKeyUp, { capture: true });
    window.addEventListener('beforeprint', handleBeforePrint);
    window.addEventListener('afterprint', handleAfterPrint);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);
    window.addEventListener('pointerdown', clearOnPointerActive, { passive: true });

    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
      document.removeEventListener('pointerdown', handleFirstInteraction, { capture: true });
      document.removeEventListener('contextmenu', blockContextMenu, { capture: true });
      document.removeEventListener('dragstart', blockDrag, { capture: true });
      document.removeEventListener('selectstart', blockSelect, { capture: true });
      document.removeEventListener('copy', blockClipboard, { capture: true });
      document.removeEventListener('cut', blockClipboard, { capture: true });
      document.removeEventListener('paste', blockClipboard, { capture: true });
      window.removeEventListener('keydown', handleKeyDown, { capture: true });
      window.removeEventListener('keyup', handleKeyUp, { capture: true });
      window.removeEventListener('beforeprint', handleBeforePrint);
      window.removeEventListener('afterprint', handleAfterPrint);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('focus', handleWindowFocus);
      window.removeEventListener('pointerdown', clearOnPointerActive);
    };
  }, []);

  return (
    <>
      {/* Subtle Non-Intrusive Protection Notice Toast */}
      {toastMsg && !curtainReason && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[9990] pointer-events-none flex items-center gap-2 px-4 py-2 rounded-full bg-[#090D16]/95 border border-amber-400/50 shadow-2xl text-xs font-semibold text-amber-300 backdrop-blur-xl animate-[fadeIn_160ms_ease-out]"
        >
          <Lock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Opaque Privacy Blur Curtain on Focus Loss / PrintScreen / Capture Attempt */}
      {curtainReason && (
        <div
          onClick={() => {
            if (!document.hidden) setCurtainReason(null);
          }}
          className="fixed inset-0 z-[9999] bg-[#050810]/96 backdrop-blur-3xl flex flex-col items-center justify-center px-6 text-center select-none"
        >
          <div className="max-w-md rounded-3xl bg-[#0B101B] border border-amber-400/35 p-8 shadow-[0_32px_90px_rgba(0,0,0,0.9)] flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-400/15 border border-amber-400/40 flex items-center justify-center text-amber-400">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <BrandLogo variant="dark" size="md" />
            <h2 className="font-display text-lg font-bold text-white">
              {curtainReason}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Images, designs, and brand assets on DARSA IMPEX are protected against screenshots, downloads, and copying.
            </p>
            <button
              type="button"
              onClick={() => setCurtainReason(null)}
              className="mt-1 px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
            >
              Resume Studio View
            </button>
          </div>
        </div>
      )}
    </>
  );
};
