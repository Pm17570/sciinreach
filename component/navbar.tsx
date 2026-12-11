"use client";

import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import "../app/globals.css";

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
        <Image src="/notlogo.jpeg" alt="Logo" width={2000} height={4000} className="h-30 w-auto m-0 p-4"/>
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
      </header>
    );
}
