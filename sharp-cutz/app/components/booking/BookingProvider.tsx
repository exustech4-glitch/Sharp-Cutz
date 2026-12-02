"use client";

import { createContext, useCallback, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import BookingModal from "./BookingModal";
import type { BookingPreset } from "./BookingModal";

type BookingContextValue = {
  openBooking: (trigger: HTMLElement, preset?: BookingPreset) => void;
};

export const BookingContext = createContext<BookingContextValue | null>(null);

export default function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preset, setPreset] = useState<BookingPreset>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openBooking = useCallback((trigger: HTMLElement, nextPreset?: BookingPreset) => {
    triggerRef.current = trigger;
    setPreset(nextPreset ?? null);
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
    setPreset(null);
    window.requestAnimationFrame(() => {
      if (triggerRef.current?.isConnected) triggerRef.current.focus();
    });
  }, []);

  const contextValue = useMemo(() => ({ openBooking }), [openBooking]);

  return (
    <BookingContext.Provider value={contextValue}>
      {children}
      <BookingModal open={isOpen} onClose={closeBooking} preset={preset} />
    </BookingContext.Provider>
  );
}
