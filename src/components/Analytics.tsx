"use client";
import { useEffect } from "react";
export default function Analytics({ measurementId }: { measurementId: string }) {
  useEffect(() => {
    if (!measurementId || !document.cookie.split("; ").some((item) => item === "analytics_consent=accepted")) return;
    if (document.querySelector('script[data-consent-ga="true"]')) return;
    const w = window as Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
    w.dataLayer = w.dataLayer || [];
    w.gtag = (...args: unknown[]) => { w.dataLayer?.push(args); };
    w.gtag("js", new Date());
    w.gtag("config", measurementId, { page_path: window.location.pathname });
    const script = document.createElement("script");
    script.async = true;
    script.dataset.consentGa = "true";
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  }, [measurementId]);
  return null;
}
