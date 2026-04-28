function Skills() {
    const [ref, isVisible] = window.useScrollReveal();

    const skills = [
        { name: 'Python', icon: 'icon-code' },
        { name: 'SQL', icon: 'icon-database' },
        { name: 'PySpark', icon: 'icon-zap' },
        { name: 'Apache Spark', icon: 'icon-flame' },
        { name: 'AWS', icon: 'icon-cloud' },
        { name: 'Azure', icon: 'icon-cloud' },
        { name: 'GCP', icon: 'icon-cloud' },
        { name: 'Databricks', icon: 'icon-box' },
        { name: 'Kafka', icon: 'icon-activity' },
        { name: 'Airflow', icon: 'icon-wind' },
        { name: 'Power BI', icon: 'icon-chart-bar' },
        { name: 'Tableau', icon: 'icon-chart-pie' },
        { name: 'Docker', icon: 'icon-box' },
        { name: 'Terraform', icon: 'icon-layers' },
        { name: 'Redshift', icon: 'icon-server' },
        { name: 'Snowflake', icon: 'icon-snowflake' },
    ];

    return (
        <section 
            id="skills" 
            className="py-24 relative"
            data-name="skills" data-file="components/Skills.js"
        >
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Technical <span className="text-gradient">Arsenal</span></h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">Mastery in modern data engineering tools and cloud platforms.</p>
                </div>

                <div 
                    ref={ref}
                    className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4"
                >
                    {skills.map((skill, index) => (
                        <div 
                            key={skill.name}
                            className={`glass-card p-4 rounded-xl flex flex-col items-center justify-center gap-3 group cursor-default transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            style={{ transitionDelay: `${index * 50}ms` }}
                        >
                            <div className={`text-2xl text-slate-400 group-hover:text-cyan-400 transition-colors ${skill.icon}`}></div>
                            <span className="text-xs font-medium text-slate-300 text-center">{skill.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}