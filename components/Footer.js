function Footer() {
    return (
        <footer className="border-t border-white/10 py-8 text-center text-slate-500 text-sm mt-auto" data-name="footer" data-file="components/Footer.js">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <p>&copy; 2026 Prashik Bhalerao. All rights reserved.</p>
                <div className="flex items-center gap-2">
                    <span>Built with</span>
                    <div className="icon-heart text-red-500 text-sm"></div>
                    <span>using React & Tailwind CSS</span>
                </div>
            </div>
        </footer>
    );
}