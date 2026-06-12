import { pic } from "@/assets/image";
import NavLink from "../ui/NavLink";
import { NAV_LINKS } from "@/assets/label.js";


export default function Navbar() {
    return (
        <header className="fixed top-0 inset-x-0 z-50 border-b border-white/10 backdrop-blur-md bg-[#0A0F1E]/80">
            <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                <NavLink href="/">
                    <span className="text-xl font-black tracking-tight text-white">
                        Political<span className="text-[#F59E0B]">CA</span>
                    </span>
                </NavLink>
                <nav className="flex hidden md:flex items-center gap-3">
                    {NAV_LINKS.map((i) => (
                        <NavLink
                            key={i.href}
                            href={i.href}
                            className="text-sm text-white/60 hover:text-white transition-colors"
                        >
                            {i.label}
                        </NavLink>
                    ))}
                    </nav>
                <a
                    href="/contact"
                    className="text-sm font-semibold bg-[#2563EB] hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition-colors"
                    >
                    Get Started
                </a>
            </div>
        </header>
    );
}