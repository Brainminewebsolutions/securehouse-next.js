"use client";

import { useEffect } from "react";

// GTM, GA4, Microsoft Clarity and Tawk.to are the heaviest things on the page
// and none of them is needed to read or use it, so they load on the first user
// interaction, or after a delay once the page has loaded if there is none.
//
// IDs (unchanged): GTM-WTK7FBRM, GA4 G-QLSKV64SDB and Clarity yocy49mxqb were
// sent by Sudeep Joshi 2026-09-26. The Tawk.to property ID was confirmed from
// the live secure-house.co.uk site.
const IDLE_DELAY_MS = 6000;
const INTERACTIONS = ["pointerdown", "keydown", "touchstart", "scroll", "mousemove"] as const;

type TrackingWindow = Window & {
  dataLayer?: unknown[];
  clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
  Tawk_API?: object;
  Tawk_LoadStart?: Date;
  __thirdPartyLoaded?: boolean;
};

function addScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function loadAll() {
  const w = window as TrackingWindow;
  if (w.__thirdPartyLoaded) return;
  w.__thirdPartyLoaded = true;

  const dataLayer = (w.dataLayer = w.dataLayer || []);
  // gtag.js only recognises the `arguments` object, not a plain array.
  function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  }
  dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  gtag("js", new Date());
  gtag("config", "G-QLSKV64SDB");
  addScript("https://www.googletagmanager.com/gtm.js?id=GTM-WTK7FBRM");
  addScript("https://www.googletagmanager.com/gtag/js?id=G-QLSKV64SDB");

  w.clarity =
    w.clarity ||
    Object.assign(
      (...args: unknown[]) => {
        (w.clarity!.q = w.clarity!.q || []).push(args);
      },
      {},
    );
  addScript("https://www.clarity.ms/tag/yocy49mxqb");

  w.Tawk_API = w.Tawk_API || {};
  w.Tawk_LoadStart = new Date();
  // No `crossorigin` attribute: a plain script request cannot fail a CORS check.
  addScript("https://embed.tawk.to/5dcaa5a1d96992700fc70d72/default");
}

export default function ThirdPartyScripts() {
  useEffect(() => {
    let timer: number | undefined;
    let idle: number | undefined;

    const stop = () => {
      INTERACTIONS.forEach((name) => window.removeEventListener(name, run));
      window.removeEventListener("load", schedule);
      window.clearTimeout(timer);
      if (idle !== undefined) window.cancelIdleCallback?.(idle);
    };
    function run() {
      stop();
      loadAll();
    }
    function schedule() {
      timer = window.setTimeout(() => {
        if (window.requestIdleCallback) idle = window.requestIdleCallback(run, { timeout: 2000 });
        else run();
      }, IDLE_DELAY_MS);
    }

    INTERACTIONS.forEach((name) => window.addEventListener(name, run, { passive: true, once: true }));
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return stop;
  }, []);

  return null;
}
