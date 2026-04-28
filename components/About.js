function About() {
    const [ref, isVisible] = window.useScrollReveal();

    return (
        <section 
            id="about" 
            className="relative py-24 overflow-hidden"
            data-name="about" data-file="components/About.js"
        >
            <div className="max-w-7xl mx-auto px-6">
                <div 
                    ref={ref}
                    className={`relative rounded-3xl overflow-hidden glass-panel border border-white/10 p-1 md:p-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
                >
                    {/* Background visual */}
                    <div className="absolute inset-0 z-0">
                        <img 
                            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80" 
                            alt="Abstract Data" 
                            className="w-full h-full object-cover opacity-10"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f1c] via-[#0a0f1c]/80 to-transparent"></div>
                    </div>

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center p-8 md:p-0">
                        <div>
                            <div className="inline-flex items-center gap-2 text-cyan-400 font-medium tracking-wider uppercase text-sm mb-4">
                                <div className="icon-user"></div>
                                About Me
                            </div>
                            <h2 className="text-3xl md:text-5xl font-bold mb-6">
                                Transforming Raw Data into <span className="text-gradient">Actionable Intelligence</span>
                            </h2>
                            <p className="text-slate-300 text-lg leading-relaxed mb-6">
                                Experienced Data Engineer skilled in building scalable ETL/ELT pipelines, Data Lakes, Lakehouses, Real-Time Streaming Systems, and Cloud Data Platforms.
                            </p>
                            <p className="text-slate-400 leading-relaxed">
                                I specialize in crafting robust data infrastructure using modern stacks including AWS, Azure, GCP, Databricks, PySpark, Spark SQL, and Airflow to drive data-informed decisions for enterprise-scale operations.
                            </p>
                            
                            <div className="mt-8 grid grid-cols-2 gap-6">
                                <div>
                                    <h4 className="text-4xl font-bold text-white mb-2">3+</h4>
                                    <p className="text-sm text-slate-400">Years Experience</p>
                                </div>
                                <div>
                                    <h4 className="text-4xl font-bold text-white mb-2">15+</h4>
                                    <p className="text-sm text-slate-400">Projects Delivered</p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="hidden lg:flex justify-end">
                            {/* Abstract code/data representation */}
                            <div className="relative w-80 h-96 glass-card rounded-2xl p-6 shadow-2xl overflow-hidden group">
                                <div className="absolute -right-20 -top-20 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl group-hover:bg-cyan-400/30 transition-colors"></div>
                                <div className="space-y-4 font-mono text-xs text-slate-400">
                                    <p><span className="text-purple-400">import</span> pyspark.sql.functions <span className="text-purple-400">as</span> F</p>
                                    <p><span className="text-blue-400">def</span> <span className="text-yellow-200">process_medallion</span>(df):</p>
                                    <p className="pl-4">silver_df = df.transform(cleanse)</p>
                                    <p className="pl-4">gold_df = silver_df.groupBy(<span className="text-green-300">'id'</span>)</p>
                                    <p className="pl-8">.agg(F.sum(<span className="text-green-300">'value'</span>))</p>
                                    <p className="pl-4"><span className="text-purple-400">return</span> gold_df</p>
                                    <br/>
                                    <p><span className="text-slate-500"># Orchestrating pipelines...</span></p>
                                    <div className="h-2 w-3/4 bg-white/10 rounded overflow-hidden mt-4">
                                        <div className="h-full bg-cyan-500 w-1/2 animate-pulse"></div>
                                    </div>
                                    <div className="h-2 w-1/2 bg-white/10 rounded overflow-hidden">
                                        <div className="h-full bg-purple-500 w-3/4 animate-pulse delay-75"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}