"use client";

import Link from "next/link";
import { useState } from "react";
import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs/components";

export default function MainHeader() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
        {/* Top information bar */}
        <div className="bg-green-900 px-4 py-2 text-xs text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <div className="flex gap-4">
              <Link href="/school-updates">School Updates</Link>
              <Link href="/notifications">Notifications</Link>
            </div>

            <Link href="/contact">Contact Us</Link>
          </div>
        </div>

        {/* Main header */}
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4">

          {/* THREE-LINE SIDEBAR BUTTON */}
          <button
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-100 md:hidden"
          >
            <span className="block h-0.5 w-5 bg-black"></span>
            <span className="block h-0.5 w-5 bg-black"></span>
            <span className="block h-0.5 w-5 bg-black"></span>
          </button>

          {/* Logo */}
          <Link href="/dashboard" className="leading-tight">
            <div className="text-xl font-extrabold text-black">
              D-CHRIS
            </div>

            <div className="text-xs font-semibold tracking-wide text-gray-700">
              INTELLECTUAL ACADEMY
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav className="ml-auto hidden items-center gap-6 text-sm font-semibold text-black md:flex">
            <Link href="/dashboard">Home</Link>
            <Link href="/tutorials">JAMB Tutorials</Link>
            <Link href="/past-questions">Past Questions</Link>
            <Link href="/materials">Study Materials</Link>
            <Link href="/school-updates">Updates</Link>

            <LogoutLink className="rounded-md bg-black px-4 py-2 text-white">
              Log out
            </LogoutLink>
          </nav>

          {/* Mobile logout */}
          <div className="ml-auto md:hidden">
            <LogoutLink className="rounded-md bg-black px-3 py-2 text-xs font-semibold text-white">
              Log out
            </LogoutLink>
          </div>
        </div>
      </header>

      {/* Mobile sidebar */}
      <aside
        className={`fixed left-0 top-0 z-[60] h-screen w-72 bg-white shadow-2xl transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b border-gray-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-black">D-CHRIS</p>
              <p className="text-xs font-semibold text-gray-600">
                INTELLECTUAL ACADEMY
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="text-2xl font-bold text-black"
            >
              ×
            </button>
          </div>
        </div>

        <nav className="space-y-1 p-5">

          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
            Learning
          </p>

          <Link
            href="/dashboard"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
          >
            Dashboard
          </Link>

          <Link
            href="/tutorials"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
          >
            JAMB Tutorials
          </Link>

          <Link
            href="/past-questions"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
          >
            Past Questions
          </Link>

          <Link
            href="/materials"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
          >
            Study Materials
          </Link>

          <Link
            href="/cbt"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
          >
            CBT Practice
          </Link>

          <p className="mb-3 mt-8 text-xs font-bold uppercase tracking-wider text-gray-500">
            Information
          </p>

          <Link
            href="/school-updates"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
          >
            School Updates
          </Link>

          <Link
            href="/notifications"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
          >
            Notifications
          </Link>

          <p className="mb-3 mt-8 text-xs font-bold uppercase tracking-wider text-gray-500">
            Support
          </p>

          <Link
            href="/contact"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
          >
            Contact Admin
          </Link>

          <Link
            href="/whatsapp"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
          >
            WhatsApp Community
          </Link>

          <Link
            href="/telegram"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
          >
            Telegram Community
          </Link>

        </nav>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-[55] bg-black/40 md:hidden"
        />
      )}
    </>
  );
}
