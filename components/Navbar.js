function Navbar() {
    const [isScrolled, setIsScrolled] = React.useState(false);
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <header 
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${
                isScrolled ? 'py-4 glass-panel border-b border-white/10' : 'py-6 bg-transparent'
            }`}
            data-name="navbar" data-file="components/Navbar.js"
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <a href="#" className="text-xl font-bold tracking-tighter text-white flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white">
                        <div className="icon-database text-sm"></div>
                    </span>
                    PB.
                </a>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a 
                            key={link.name} 
                            href={link.href}
                            className="text-sm text-slate-300 hover:text-cyan-400 transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                    <a 
                        href="#contact" 
                        className="px-5 py-2 rounded-full border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 transition-colors text-sm font-medium"
                    >
                        Hire Me
                    </a>
                </nav>

                {/* Mobile Menu Toggle */}
                <button 
                    className="md:hidden text-slate-300 hover:text-white"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <div className={`text-2xl ${isMenuOpen ? 'icon-x' : 'icon-menu'}`}></div>
                </button>
            </div>

            {/* Mobile Nav */}
            {isMenuOpen && (
                <div className="absolute top-full left-0 w-full glass-panel border-b border-white/10 py-4 px-6 flex flex-col gap-4 md:hidden animate-fade-in">
                    {navLinks.map((link) => (
                        <a 
                            key={link.name} 
                            href={link.href}
                            className="text-slate-300 hover:text-cyan-400 transition-colors py-2"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            )}
        </header>
    );
}