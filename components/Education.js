function Education() {
    const [ref, isVisible] = window.useScrollReveal();

    return (
        <div 
            ref={ref}
            className={`glass-panel p-8 rounded-3xl border border-white/5 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
            data-name="education" data-file="components/Education.js"
        >
            <div className="flex items-center gap-3 mb-8">
                <div className="icon-graduation-cap text-2xl text-purple-400"></div>
                <h3 className="text-2xl font-bold text-white">Education</h3>
            </div>
            
            <div className="space-y-8">
                <div className="relative pl-6 border-l border-purple-500/30">
                    <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-purple-500"></div>
                    <h4 className="text-lg font-bold text-white">Post Graduation</h4>
                    <p className="text-purple-400 text-sm mb-2">NIT Surat • 2025</p>
                    <p className="text-slate-400 text-sm">Advanced focus on Data Systems and Cloud Computing Architectures.</p>
                </div>
                
                <div className="relative pl-6 border-l border-purple-500/30">
                    <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-purple-500"></div>
                    <h4 className="text-lg font-bold text-white">Graduation</h4>
                    <p className="text-purple-400 text-sm mb-2">NIT Surat • 2023</p>
                    <p className="text-slate-400 text-sm">Foundation in Engineering, Algorithms, and Software Development.</p>
                </div>
            </div>
        </div>
    );
}