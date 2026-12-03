"use client";

import { useContext } from "react";
import { BookingContext } from "./BookingProvider";
import type { BookingPreset } from "./BookingModal";
import styles from "../../page.module.css";

export default function BookButton({ label, preset }: { label: string; preset?: BookingPreset }) {
  const booking = useContext(BookingContext);

  if (!booking) throw new Error("BookButton must be rendered inside BookingProvider.");

  return (
    <button
      className={styles.bookButton}
      type="button"
      aria-haspopup="dialog"
      data-book-button=""
      onClick={(event) => booking.openBooking(event.currentTarget, preset)}
    >
      {label}
    </button>
  );
}
