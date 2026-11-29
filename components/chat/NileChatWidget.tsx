"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import { BRAND } from "@/data/copydeck";

const DEFAULT_MESSAGE = "Hello Nile ICT Solutions, I’d like to talk about a project.";
const WHATSAPP_NUMBER = BRAND.phone.replace(/\D/g, "");

export default function NileChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState(DEFAULT_MESSAGE);
  const [showNudge, setShowNudge] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowNudge(true), 4000);
    return () => window.clearTimeout(timer);
  }, []);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message.trim() || DEFAULT_MESSAGE
  )}`;

  return (
    <>
      {isOpen && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label="Chat with Nile ICT on WhatsApp"
          className="fixed bottom-24 right-5 sm:bottom-28 sm:right-7 z-[80] w-[min(360px,calc(100vw-2.5rem))] overflow-hidden rounded-2xl border border-[#25D366]/20 bg-white shadow-[0_24px_64px_-16px_rgba(0,20,30,0.35)]"
        >
          <header className="flex items-center justify-between gap-3 bg-[#075E54] px-4 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                <MessageCircle aria-hidden="true" className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-semibold">Nile ICT Solutions</h2>
                <p className="mt-0.5 text-xs text-white/75">Chat with us on WhatsApp</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp chat panel"
              className="rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </header>

          <div className="space-y-4 bg-[#F4F7F5] p-4">
            <p className="max-w-[18rem] rounded-2xl rounded-tl-sm bg-white px-3.5 py-3 text-sm leading-relaxed text-[#17352F] shadow-sm">
              Habari! Tell us what you need help with and we’ll continue the conversation on WhatsApp.
            </p>
            <label htmlFor="whatsapp-message" className="sr-only">
              Your message
            </label>
            <textarea
              id="whatsapp-message"
              rows={3}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Write a message..."
              className="w-full resize-none rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20"
            />
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-[#063B2A] transition hover:bg-[#1FC75D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#075E54] focus-visible:ring-offset-2"
            >
              <Phone aria-hidden="true" className="h-4 w-4" />
              Continue in WhatsApp
            </a>
            <p className="text-center text-[11px] text-gray-500">
              WhatsApp opens in a new tab or in the app.
            </p>
          </div>
        </section>
      )}

      {showNudge && !isOpen && (
        <div className="fixed bottom-7 right-24 sm:bottom-9 sm:right-[6.5rem] z-[80] flex max-w-[calc(100vw-7rem)] items-center gap-2 rounded-xl border border-[#25D366]/20 bg-white px-3.5 py-2.5 shadow-[0_14px_34px_rgba(0,30,20,0.16)]">
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[#25D366]" />
          <button
            type="button"
            onClick={() => {
              setShowNudge(false);
              setIsOpen(true);
            }}
            className="truncate text-left text-xs font-semibold text-[#17352F] transition hover:text-[#075E54]"
          >
            Chat with us on WhatsApp
          </button>
          <button
            type="button"
            onClick={() => setShowNudge(false)}
            aria-label="Dismiss WhatsApp chat prompt"
            className="shrink-0 rounded-full p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
          >
            <X aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          setShowNudge(false);
          setIsOpen((open) => !open);
        }}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close WhatsApp chat" : "Open WhatsApp chat"}
        className="group fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-[81] flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_36px_rgba(37,211,102,0.35)] transition duration-300 hover:scale-105 hover:bg-[#1FC75D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#075E54] focus-visible:ring-offset-2"
      >
        {isOpen ? (
          <X aria-hidden="true" className="h-6 w-6" />
        ) : (
          <span aria-hidden="true" className="relative flex items-center justify-center">
            <MessageCircle className="h-9 w-9 fill-white stroke-white stroke-[1.5]" />
            <Phone className="absolute h-4 w-4 -rotate-[15deg] text-[#25D366]" />
          </span>
        )}
      </button>
    </>
  );
}
