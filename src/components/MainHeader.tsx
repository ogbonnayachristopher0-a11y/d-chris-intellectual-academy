"use client";

import { useState } from "react";
import Link from "next/link";
import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs/components";

export default function MainHeader() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);
  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-gray-200 bg-white px-5 py-4 md:px-10">
        <div className="flex items-center gap-3">
          {/* Brand Name */}
          <div>
            <p className="text-base font-extrabold leading-none text-black">
              D-CHRIS
            </p>
            <p className="text-[10px] font-semibold tracking-wider text-gray-500">
              INTELLECTUAL ACADEMY
            </p>
          </div>

          {/* Hamburger Icon (Positioned right at the green mark) */}
          <button
            type="button"
            onClick={toggleSidebar}
            className="p-1 text-2xl font-bold text-black focus:outline-none"
            aria-label="Toggle Navigation"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Log Out Button */}
        <LogoutLink className="rounded-lg bg-black px-4 py-2 text-xs font-bold text-white transition hover:bg-gray-800">
          Log out
        </LogoutLink>
      </header>

      {/* Dimmed Overlay */}
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
        />
      )}

      {/* Sliding Sidebar Drawer */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-72 transform bg-white p-6 shadow-2xl transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div>
            <p className="text-base font-extrabold leading-none text-black">
              D-CHRIS
            </p>
            <p className="text-[10px] font-semibold tracking-wider text-gray-500">
              INTELLECTUAL ACADEMY
            </p>
          </div>
          <button
            type="button"
            onClick={closeSidebar}
            className="text-xl font-bold text-black hover:text-gray-600"
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <nav className="mt-6 space-y-6 overflow-y-auto max-h-[calc(100vh-100px)]">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
              Learning
            </p>
            <div className="space-y-1">
              <Link href="/dashboard" onClick={closeSidebar} className="block rounded-lg px-3 py-2 text-sm font-medium text-black hover:bg-gray-100">
                Dashboard
              </Link>
              <Link href="/tutorials" onClick={closeSidebar} className="block rounded-lg px-3 py-2 text-sm font-medium text-black hover:bg-gray-100">
                JAMB Tutorials
              </Link>
              <Link href="/past-questions" onClick={closeSidebar} className="block rounded-lg px-3 py-2 text-sm font-medium text-black hover:bg-gray-100">
                Past Questions
              </Link>
              <Link href="/materials" onClick={closeSidebar} className="block rounded-lg px-3 py-2 text-sm font-medium text-black hover:bg-gray-100">
                Study Materials
              </Link>
              <Link href="/cbt" onClick={closeSidebar} className="block rounded-lg px-3 py-2 text-sm font-medium text-black hover:bg-gray-100">
                CBT Practice
              </Link>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
              Information
            </p>
            <div className="space-y-1">
              <Link href="/school-updates" onClick={closeSidebar} className="block rounded-lg px-3 py-2 text-sm font-medium text-black hover:bg-gray-100">
                School Updates
              </Link>
              <Link href="/notifications" onClick={closeSidebar} className="block rounded-lg px-3 py-2 text-sm font-medium text-black hover:bg-gray-100">
                Notifications
              </Link>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
              Account
            </p>
            <div className="space-y-1">
              <Link href="/purchases" onClick={closeSidebar} className="block rounded-lg px-3 py-2 text-sm font-medium text-black hover:bg-gray-100">
                My Purchases
              </Link>
              <Link href="/profile" onClick={closeSidebar} className="block rounded-lg px-3 py-2 text-sm font-medium text-black hover:bg-gray-100">
                Profile
              </Link>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
              Support & Community
            </p>
            <div className="space-y-1">
              <Link href="/contact" onClick={closeSidebar} className="block rounded-lg px-3 py-2 text-sm font-medium text-black hover:bg-gray-100">
                Contact Admin
              </Link>
              <Link href="/whatsapp" onClick={closeSidebar} className="block rounded-lg px-3 py-2 text-sm font-medium text-black hover:bg-gray-100">
                WhatsApp Community
              </Link>
              <Link href="/telegram" onClick={closeSidebar} className="block rounded-lg px-3 py-2 text-sm font-medium text-black hover:bg-gray-100">
                Telegram Community
              </Link>
              <Link href="/help" onClick={closeSidebar} className="block rounded-lg px-3 py-2 text-sm font-medium text-black hover:bg-gray-100">
                Help & FAQ
              </Link>
            </div>
          </div>
        </nav>
      </aside>
    </>
  );
}
