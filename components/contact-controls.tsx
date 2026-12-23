"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icon";

type CopyEmailProps = {
  address: string;
  label: string;
  copied: string;
  copiedLabel: string;
  failed: string;
};

export function CopyEmail({ address, label, copied, copiedLabel, failed }: CopyEmailProps) {
  const [feedback, setFeedback] = useState<"idle" | "copied" | "failed">("idle");
  const fade = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(fade.current), []);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(address);
      window.clearTimeout(fade.current);
      setFeedback("copied");
      fade.current = window.setTimeout(() => setFeedback("idle"), 1800);
    } catch {
      window.clearTimeout(fade.current);
      setFeedback("failed");
    }
  }

  return (
    <div className="copy-email" data-copy-state={feedback}>
      <button type="button" className="text-link" aria-label={label} onClick={copyAddress}>
        <Icon name={feedback === "copied" ? "check" : "copy"} />
        {feedback === "copied" ? copiedLabel : label}
      </button>
      <p role="status">{feedback === "copied" ? copied : feedback === "failed" ? failed : ""}</p>
    </div>
  );
}

export function BackToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 640);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button className="button button-secondary back-to-top" type="button" hidden={!visible} aria-label={label} onClick={() => {
      document.getElementById("site-top")?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }}>
      <Icon name="up" />
    </button>
  );
}
