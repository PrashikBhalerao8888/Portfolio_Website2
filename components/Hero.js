function Hero() {
    return (
        <section 
            id="home" 
            className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
            data-name="hero" data-file="components/Hero.js"
        >
            {/* Background Image with parallax feel */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1c]/80 via-[#0a0f1c]/90 to-[#0a0f1c] z-10"></div>
                <img 
                    src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=2000&q=80" 
                    alt="Data Servers" 
                    className="w-full h-full object-cover opacity-30 object-center"
                />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-cyan-500/30 text-cyan-300 text-sm mb-8 animate-slide-up opacity-0-init">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                    </span>
                    Available for new opportunities
                </div>

                <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up opacity-0-init delay-100">
                    Hi, I'm <span className="text-white">Prashik Bhalerao</span>
                </h1>
                
                <h2 className="text-2xl md:text-4xl font-medium text-slate-300 mb-8 animate-slide-up opacity-0-init delay-200 h-12">
                    <span className="text-gradient font-bold">Data Engineer</span> | Analytics Engineer
                </h2>
                
                <p className="max-w-2xl text-slate-400 text-lg mb-10 animate-slide-up opacity-0-init delay-300 leading-relaxed">
                    Building scalable ELT pipelines, robust Data Lakes, and real-time streaming architectures on modern Cloud Platforms.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4 animate-slide-up opacity-0-init delay-400">
                    <a 
                        href="#projects" 
                        className="px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all flex items-center gap-2"
                    >
                        View Projects
                        <div className="icon-arrow-right"></div>
                    </a>
                    <a 
                        href="#" 
                        className="px-8 py-3 rounded-full glass-panel text-white font-medium hover:bg-white/10 transition-all flex items-center gap-2 border border-white/20"
                    >
                        <div className="icon-file-text"></div>
                        Download Resume
                    </a>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center gap-2 text-slate-400">
                <span className="text-xs tracking-widest uppercase">Scroll</span>
                <div className="icon-arrow-down"></div>
            </div>
        </section>
    );
}