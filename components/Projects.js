function Projects() {
    const [ref, isVisible] = window.useScrollReveal();

    const projects = [
        {
            title: "FinTrack Risk Analytics Platform",
            category: "Data Engineering & Analytics",
            image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80",
            desc: "Scalable data platform analyzing financial risks in real-time."
        },
        {
            title: "Real-Time Logistics Intelligence",
            category: "Streaming Data Architecture",
            image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
            desc: "Kafka and Spark Streaming pipeline for supply chain tracking."
        },
        {
            title: "Cloud ERP Data Integration Hub",
            category: "ETL / Cloud Infrastructure",
            image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
            desc: "Centralized data hub integrating multiple ERP systems via AWS."
        },
        {
            title: "Smart Medallion Lakehouse",
            category: "Databricks / Data Lake",
            image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
            desc: "Multi-hop architecture ensuring data reliability and quality."
        },
        {
            title: "AI-Powered DataOps Engine",
            category: "Automation / Orchestration",
            image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
            desc: "Airflow orchestrated pipelines with automated data quality checks."
        }
    ];

    return (
        <section 
            id="projects" 
            className="py-24 relative"
            data-name="projects" data-file="components/Projects.js"
        >
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured <span className="text-gradient">Projects</span></h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">A selection of enterprise-grade architectures and data solutions I've built.</p>
                </div>

                <div 
                    ref={ref}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {projects.map((project, index) => (
                        <div 
                            key={index}
                            className={`group relative h-80 rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
                            style={{ transitionDelay: `${index * 150}ms` }}
                        >
                            {/* Background Image */}
                            <img 
                                src={project.image} 
                                alt={project.title}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c] via-[#0a0f1c]/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>

                            {/* Content */}
                            <div className="absolute inset-0 p-6 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <span className="text-cyan-400 text-xs font-semibold tracking-wider uppercase mb-2">
                                    {project.category}
                                </span>
                                <h3 className="text-xl font-bold text-white mb-2 leading-tight">
                                    {project.title}
                                </h3>
                                <p className="text-sm text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                    {project.desc}
                                </p>
                                
                                <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-2 text-sm font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                                    View Architecture <div className="icon-arrow-right text-cyan-400"></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}