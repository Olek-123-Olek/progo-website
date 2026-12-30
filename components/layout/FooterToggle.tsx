"use client";

import { useState } from "react";
import styles from "./Footer.module.css";

export function FooterToggle({ label, panel }: { label: string; panel: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button type="button" className={styles.toggle} aria-controls={panel}
      aria-expanded={open} onClick={() => setOpen(!open)}>
      {label}
      <span aria-hidden="true">{open ? "−" : "+"}</span>
    </button>
  );
}
