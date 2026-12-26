"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * The email row in a contact list. Clicking copies the address, which is what
 * most people want on a desktop with no mail client set up. The address is
 * also a mailto link for everyone else.
 */
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button type="button" onClick={copy}>
      <span className="label">Email</span>
      <b>{email}</b>
      <span className="label" aria-live="polite" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
        {copied ? (
          <>
            <Check size={14} aria-hidden="true" /> Copied
          </>
        ) : (
          <>
            <Copy size={14} aria-hidden="true" /> Copy
          </>
        )}
      </span>
    </button>
  );
}
