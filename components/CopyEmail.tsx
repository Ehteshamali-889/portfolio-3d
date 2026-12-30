"use client";
import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy email address");
  return (
    <button
      type="button"
      className="btn ghost"
      onClick={() =>
        navigator.clipboard.writeText(email).then(
          () => setLabel("Copied"),
          () => setLabel("Select it above to copy"),
        )
      }
    >
      {label}
    </button>
  );
}
