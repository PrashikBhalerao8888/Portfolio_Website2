function Achievements() {
    const [ref, isVisible] = window.useScrollReveal();

    const items = [
        {
            title: "Represented NIT Surat",
            desc: "All NIT Powerlifting Tournament",
            icon: "icon-award"
        },
        {
            title: "Advisor",
            desc: "Sparsh Cultural Affairs Council",
            icon: "icon-users"
        },
        {
            title: "Head",
            desc: "MindBend Council",
            icon: "icon-star"
        }
    ];

    return (
        <div 
            ref={ref}
            className={`glass-panel p-8 rounded-3xl border border-white/5 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
            data-name="achievements" data-file="components/Achievements.js"
        >
            <div className="flex items-center gap-3 mb-8">
                <div className="icon-trophy text-2xl text-cyan-400"></div>
                <h3 className="text-2xl font-bold text-white">Achievements & Leadership</h3>
            </div>
            
            <div className="space-y-4">
                {items.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
                        <div className={`mt-1 text-xl text-cyan-400 ${item.icon}`}></div>
                        <div>
                            <h4 className="font-semibold text-white">{item.title}</h4>
                            <p className="text-sm text-slate-400">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}