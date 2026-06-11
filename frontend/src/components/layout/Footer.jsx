export default function Footer() {
    return (
        <footer className="border-t border-white/10 py-10">
            <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/30">
                <span className="font-black text-white text-base">
                    PolticalCA<span className="text-[#F59E0B]">Reach</span>
                </span>
                <p>© 2025 VoltReach. All rights reserved.</p>
                <div className="flex gap-6">
                    <a href="#" className="hover:text-white transition-colors">
                        Privacy
                    </a>
                    <a href="#" className="hover:text-white transition-colors">
                        Terms
                    </a>
                    <a
                        href="mailto:hello@voltreach.in"
                        className="hover:text-white transition-colors"
                    >
                        Contact
                    </a>
                </div>
            </div>
        </footer>
    );
}