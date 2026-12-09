'use client';

import { useEffect, useRef } from 'react';

/** Public site key; when empty the checkbox is not shown (and the server does not require it). */
export const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? '';

type Grecaptcha = {
  ready: (cb: () => void) => void;
  render: (
    el: HTMLElement,
    options: {
      sitekey: string;
      theme?: 'dark' | 'light';
      callback: (token: string) => void;
      'expired-callback': () => void;
      'error-callback': () => void;
    },
  ) => number;
  reset: (id?: number) => void;
};

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
    __vipRecaptchaLoad?: Promise<Grecaptcha>;
  }
}

function loadRecaptcha(): Promise<Grecaptcha> {
  if (window.__vipRecaptchaLoad) return window.__vipRecaptchaLoad;
  window.__vipRecaptchaLoad = new Promise((resolve, reject) => {
    const finish = () => window.grecaptcha?.ready(() => resolve(window.grecaptcha!));
    if (window.grecaptcha?.render) {
      finish();
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://www.google.com/recaptcha/api.js?render=explicit&hl=de';
    script.async = true;
    script.defer = true;
    script.onload = finish;
    script.onerror = () => {
      window.__vipRecaptchaLoad = undefined;
      reject(new Error('reCAPTCHA could not load'));
    };
    document.head.appendChild(script);
  });
  return window.__vipRecaptchaLoad;
}

/**
 * The "Ich bin kein Roboter" checkbox. Calls onToken with the token when ticked
 * and with null when it expires. Change resetKey to clear it (tokens work once).
 */
export default function RecaptchaCheckbox({
  onToken,
  resetKey = 0,
}: {
  onToken: (token: string | null) => void;
  resetKey?: number;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<number | null>(null);
  const onTokenRef = useRef(onToken);
  onTokenRef.current = onToken;

  useEffect(() => {
    if (!RECAPTCHA_SITE_KEY || !boxRef.current) return;
    let cancelled = false;
    loadRecaptcha()
      .then((grecaptcha) => {
        if (cancelled || !boxRef.current || widgetId.current !== null) return;
        widgetId.current = grecaptcha.render(boxRef.current, {
          sitekey: RECAPTCHA_SITE_KEY,
          theme: 'dark',
          callback: (token) => onTokenRef.current(token),
          'expired-callback': () => onTokenRef.current(null),
          'error-callback': () => onTokenRef.current(null),
        });
      })
      .catch(() => onTokenRef.current(null));
    return () => {
      cancelled = true;
      // Unmounted (e.g. the chat left its confirm step): its token is gone too.
      onTokenRef.current(null);
    };
  }, []);

  useEffect(() => {
    if (resetKey === 0 || widgetId.current === null) return;
    window.grecaptcha?.reset(widgetId.current);
    onTokenRef.current(null);
  }, [resetKey]);

  if (!RECAPTCHA_SITE_KEY) return null;

  return <div ref={boxRef} className="min-h-[78px]" />;
}
