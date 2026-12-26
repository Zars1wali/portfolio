"use client";

import { Printer } from "lucide-react";

export default function PrintButton() {
  return (
    <button type="button" className="btn btn--quiet" onClick={() => window.print()}>
      Print this page
      <Printer aria-hidden="true" />
    </button>
  );
}
