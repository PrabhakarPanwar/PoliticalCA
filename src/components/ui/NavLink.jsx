"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ href, children }) {
    const pathname = usePathname()
    const isActive = pathname === href
    return (
        <Link
            href={href}
            className={` hover:text-blue-500 active:text-pink-500 p-1 transition-colors duration-300 rounded-b-md ${isActive ? "text-green-400" : ""}`}>
            {children}
        </Link>
    );
}