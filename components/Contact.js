function Contact() {
    const [ref, isVisible] = window.useScrollReveal();

    return (
        <section 
            id="contact" 
            className="py-24 relative"
            data-name="contact" data-file="components/Contact.js"
        >
            <div className="max-w-7xl mx-auto px-6">
                <div 
                    ref={ref}
                    className={`glass-panel rounded-3xl p-8 md:p-12 border border-white/10 relative overflow-hidden transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
                >
                    {/* Background glow */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
                        
                        {/* Contact Info */}
                        <div>
                            <h2 className="text-3xl md:text-5xl font-bold mb-6">Let's <span className="text-gradient">Connect</span></h2>
                            <p className="text-slate-400 mb-10 text-lg">
                                Interested in collaborating or want to discuss data architectures? I'm always open to talking about data engineering and new opportunities.
                            </p>
                            
                            <div className="space-y-6">
                                <a href="mailto:prashikbhalerao2070@gmail.com" className="flex items-center gap-4 text-slate-300 hover:text-cyan-400 transition-colors group">
                                    <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center group-hover:bg-cyan-500/10">
                                        <div className="icon-mail text-xl"></div>
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-500">Email</p>
                                        <p className="font-medium">prashikbhalerao2070@gmail.com</p>
                                    </div>
                                </a>
                                
                                <div className="flex items-center gap-4 text-slate-300 group">
                                    <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center">
                                        <div className="icon-phone text-xl text-slate-400"></div>
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-500">Phone</p>
                                        <p className="font-medium">+91 9309902070</p>
                                    </div>
                                </div>
                                
                                <div className="flex items-center gap-4 text-slate-300 group">
                                    <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center">
                                        <div className="icon-map-pin text-xl text-slate-400"></div>
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-500">Location</p>
                                        <p className="font-medium">Pune, Maharashtra</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-10 flex gap-4">
                                <a href="#" className="w-12 h-12 rounded-full bg-white/5 hover:bg-[#0077b5] flex items-center justify-center text-white transition-colors border border-white/10">
                                    <div className="icon-linkedin text-xl"></div>
                                </a>
                                <a href="#" className="w-12 h-12 rounded-full bg-white/5 hover:bg-[#333] flex items-center justify-center text-white transition-colors border border-white/10">
                                    <div className="icon-github text-xl"></div>
                                </a>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="glass-card p-8 rounded-2xl border border-white/5">
                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm text-slate-400 mb-2">Name</label>
                                        <input 
                                            type="text" 
                                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-slate-400 mb-2">Email</label>
                                        <input 
                                            type="email" 
                                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm text-slate-400 mb-2">Message</label>
                                    <textarea 
                                        rows="4"
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                                        placeholder="How can I help you?"
                                    ></textarea>
                                </div>
                                <button className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2">
                                    Send Message
                                    <div className="icon-send text-sm"></div>
                                </button>
                            </form>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}