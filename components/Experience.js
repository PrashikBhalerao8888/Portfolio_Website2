function Experience() {
    const [ref, isVisible] = window.useScrollReveal();

    return (
        <section 
            id="experience" 
            className="py-24 relative overflow-hidden"
            data-name="experience" data-file="components/Experience.js"
        >
            <div className="max-w-4xl mx-auto px-6">
                <div className="flex items-center gap-4 mb-16">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20">
                        <div className="icon-briefcase text-xl"></div>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold">Professional <span className="text-gradient">Experience</span></h2>
                </div>

                <div 
                    ref={ref}
                    className="relative pl-8 md:pl-0"
                >
                    {/* Timeline Line */}
                    <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-purple-500/50 to-transparent md:-translate-x-1/2"></div>

                    {/* Timeline Item */}
                    <div className={`relative flex flex-col md:flex-row justify-between items-center w-full mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        
                        {/* Left Side (Date on Desktop) */}
                        <div className="hidden md:block w-[45%] text-right pr-12">
                            <span className="text-cyan-400 font-mono text-sm tracking-wider bg-cyan-950/50 px-3 py-1 rounded-full border border-cyan-500/20">
                                April 2025 – April 2026
                            </span>
                        </div>

                        {/* Center Dot */}
                        <div className="absolute left-0 md:left-1/2 w-6 h-6 rounded-full bg-[#0a0f1c] border-4 border-cyan-500 md:-translate-x-1/2 z-10 shadow-[0_0_15px_rgba(6,182,212,0.5)]"></div>

                        {/* Right Side (Content) */}
                        <div className="w-full md:w-[45%] pl-8 md:pl-12">
                            <div className="glass-panel p-6 rounded-2xl hover:-translate-y-1 transition-transform border border-white/5 hover:border-cyan-500/30">
                                <h3 className="text-xl font-bold text-white mb-1">Data Engineer</h3>
                                <h4 className="text-lg text-purple-400 mb-4">Johnson & Johnson (Kenvue)</h4>
                                
                                <div className="md:hidden mb-4">
                                    <span className="text-cyan-400 font-mono text-xs tracking-wider bg-cyan-950/50 px-3 py-1 rounded-full border border-cyan-500/20">
                                        Apr 2025 – Apr 2026
                                    </span>
                                </div>

                                <ul className="space-y-3 text-slate-300 text-sm">
                                    <li className="flex items-start gap-3">
                                        <div className="icon-circle-check text-cyan-500 mt-1 shrink-0"></div>
                                        <span>Architected and implemented Bronze/Silver/Gold <strong>Medallion Architecture</strong> for robust data quality.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="icon-circle-check text-cyan-500 mt-1 shrink-0"></div>
                                        <span>Developed efficient <strong>CDC (Change Data Capture) pipelines</strong> for real-time synchronization.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="icon-circle-check text-cyan-500 mt-1 shrink-0"></div>
                                        <span>Built automated <strong>Databricks pipelines</strong> handling schema evolution and performance tuning.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="icon-circle-check text-cyan-500 mt-1 shrink-0"></div>
                                        <span>Engineered optimized data models powering enterprise <strong>Power BI dashboards</strong>.</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}