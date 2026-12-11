"use client";

import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";

export default function Nav() {
  const router = useRouter();
  const pathname = usePathname();
  const navItems = [
    { href: "/", label: "หน้าหลัก" },
    { href: "/experiment", label: "คลังการทดลอง" },
    { href: "/report", label: "รายงานของฉัน" },
  ];
  return (
    <header className="flex items-center justify-between w-full bg-white shadow-md sticky top-0 left-0 z-50">
        <Image src="/notlogo.jpeg" alt="Logo" width={2000} height={4000} className="h-25 w-auto m-0 p-4"/>
        <nav className="flex items-start justify-flex w-full bg-white self-stretch ml-6">
          {navItems.map((item) => (
            <button
              key={item.href}
              className={`text-lg px-4 ml-4 font-weight-600 h-full flex items-center transition-all duration-200 ${
                pathname === item.href
                  ? "text-blue-600 border-b-3 border-blue-600"
                  : "text-black hover:text-blue-500 hover:border-blue-500 border-b-3 border-white"
              }`}
              onClick={() => router.push(item.href)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-3 mr-4">
        <button
          type="button"
          aria-label="Toggle theme"
          className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-gray-300 transition hover:bg-gray-100"
        >
          <Image
            src="/lightmode.svg"
            alt="Light mode theme"
            width={24}
            height={24}
            className="h-6 w-6 object-contain"
          />
        </button>

        <button
          type="button"
          className="flex h-11 items-center gap-2 rounded-xl border-2 border-gray-300 px-3 transition hover:bg-gray-100"
        >
          <Image
            src="/globe.svg"
            alt="Language"
            width={24}
            height={24}
            className="h-6 w-6 shrink-0 object-contain"
          />
          <span className="whitespace-nowrap text-base font-semibold text-gray-800">
            TH
          </span>
        </button>

        <button
          type="button"
          aria-label="Profile"
          className="flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-gray-100"
        >
          <Image
            src="/account-blank.svg"
            alt="Profile"
            width={36}
            height={36}
            className="h-9 w-9 rounded-full object-cover"
          />
        </button>
      </div>
      </header>
    );
}
