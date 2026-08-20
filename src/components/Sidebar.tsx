"use client";

import Link from "next/link";
import { useState } from "react";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeSidebar = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed left-4 top-4 z-50 rounded-lg bg-black px-4 py-2 text-sm font-semibold text-white shadow-md md:hidden"
      >
        Menu
      </button>

      {/* Mobile overlay */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 h-screen w-72 overflow-y-auto border-r border-gray-200 bg-white transition-transform duration-300 ease-in-out md:sticky md:top-0 md:z-0 md:block md:h-[calc(100vh-1px)] md:w-64 md:translate-x-0 md:shrink-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6">

          {/* Sidebar header */}
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-bold text-black">
                D-CHRIS
              </h2>

              <p className="text-sm font-semibold text-black">
                INTELLECTUAL ACADEMY
              </p>
            </div>

            {/* Mobile close button */}
            <button
              type="button"
              onClick={closeSidebar}
              className="text-xl font-bold text-black md:hidden"
              aria-label="Close sidebar"
            >
              ×
            </button>
          </div>

          {/* Learning */}
          <div className="mt-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
              Learning
            </p>

            <nav className="space-y-1">
              <Link
                href="/dashboard"
                onClick={closeSidebar}
                className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
              >
                Dashboard
              </Link>

              <Link
                href="/tutorials"
                onClick={closeSidebar}
                className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
              >
                JAMB Tutorials
              </Link>

              <Link
                href="/past-questions"
                onClick={closeSidebar}
                className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
              >
                Past Questions
              </Link>

              <Link
                href="/materials"
                onClick={closeSidebar}
                className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
              >
                Study Materials
              </Link>

              <Link
                href="/cbt"
                onClick={closeSidebar}
                className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
              >
                CBT Practice
              </Link>
            </nav>
          </div>

          {/* Information */}
          <div className="mt-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
              Information
            </p>

            <nav className="space-y-1">
              <Link
                href="/school-updates"
                onClick={closeSidebar}
                className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
              >
                School Updates
              </Link>

              <Link
                href="/notifications"
                onClick={closeSidebar}
                className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
              >
                Notifications
              </Link>
            </nav>
          </div>

          {/* Account */}
          <div className="mt-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
              Account
            </p>

            <nav className="space-y-1">
              <Link
                href="/purchases"
                onClick={closeSidebar}
                className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
              >
                My Purchases
              </Link>

              <Link
                href="/profile"
                onClick={closeSidebar}
                className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
              >
                Profile
              </Link>
            </nav>
          </div>

          {/* Support */}
          <div className="mt-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
              Support & Community
            </p>

            <nav className="space-y-1">
              <Link
                href="/contact"
                onClick={closeSidebar}
                className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
              >
                Contact Admin
              </Link>

              <Link
                href="/whatsapp"
                onClick={closeSidebar}
                className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
              >
                WhatsApp Community
              </Link>

              <Link
                href="/telegram"
                onClick={closeSidebar}
                className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
              >
                Telegram Community
              </Link>

              <Link
                href="/help"
                onClick={closeSidebar}
                className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
              >
                Help & FAQ
              </Link>
            </nav>
          </div>

        </div>
      </aside>
    </>
  );
}
