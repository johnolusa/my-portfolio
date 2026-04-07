import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";

export function CaseStudy() {
  const { slug } = useParams();
  const navigate = useNavigate();
  
  const projectIndex = projects.findIndex(p => p.slug === slug);
  const project = projects[projectIndex];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#050505] text-white">
        <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
        <button onClick={() => navigate("/")} className="text-white/60 hover:text-white underline">
          Return Home
        </button>
      </div>
    );
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": project.title,
    "description": project.description,
    "author": {
      "@type": "Person",
      "name": "Olusa John"
    },
    "image": `https://olusajohn.com${project.image}`
  };

  return (
    <main className="bg-transparent min-h-screen pt-24 pb-12 md:pt-32 md:pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-8 md:mb-12">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-white/60 hover:text-white transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Work
        </Link>
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-12 md:mb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-8 md:mb-12"
        >
          <div>
            <span className="text-sm font-mono tracking-widest text-white/40 uppercase mb-6 block">
              {project.category}
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter">
              {project.title}
            </h1>
          </div>
          
          {project.liveUrl && (
            <a 
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-white/90 transition-colors shrink-0"
            >
              Visit Live Site
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          )}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden relative bg-[#0a0a0a] mb-12 md:mb-24"
        >
          <img 
            src={project.image} 
            alt={project.title} 
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover opacity-95"
            referrerPolicy="no-referrer"
          />
          <div className={`absolute inset-0 bg-gradient-to-br ${project.color} mix-blend-overlay opacity-20`} />
        </motion.div>

        {/* Project Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 border-t border-white/10 pt-8 md:pt-12 mb-16 md:mb-32">
          <div>
            <h3 className="text-sm font-mono tracking-widest text-white/40 uppercase mb-4">Client</h3>
            <p className="text-lg font-medium">{project.client}</p>
          </div>
          <div>
            <h3 className="text-sm font-mono tracking-widest text-white/40 uppercase mb-4">Role</h3>
            <p className="text-lg font-medium">{project.role}</p>
          </div>
          <div>
            <h3 className="text-sm font-mono tracking-widest text-white/40 uppercase mb-4">Year</h3>
            <p className="text-lg font-medium">{project.year}</p>
          </div>
          <div>
            <h3 className="text-sm font-mono tracking-widest text-white/40 uppercase mb-4">Services</h3>
            <ul className="space-y-2">
              {project.services.map((service, i) => (
                <li key={i} className="text-lg font-medium">{service}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Overview */}
        <div className="max-w-4xl mb-16 md:mb-24">
          <h2 className="text-3xl font-bold tracking-tight mb-6 md:mb-8">Overview</h2>
          <div className="text-xl text-white/60 leading-relaxed font-light space-y-6">
            {project.overview.split('\n\n').map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Design Process (Conditional) */}
        {project.process && (
          <div className="max-w-4xl mb-16 md:mb-32">
            <h2 className="text-3xl font-bold tracking-tight mb-8 md:mb-12">Design Process</h2>
            <div className="space-y-8 md:space-y-12">
              {project.process.map((step, i) => (
                <div key={i} className="flex flex-col md:flex-row gap-2 md:gap-12">
                  <div className="md:w-1/3 shrink-0">
                    <h3 className="text-xl font-medium text-white">{step.title}</h3>
                  </div>
                  <div className="md:w-2/3">
                    <p className="text-lg text-white/60 font-light leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Gallery */}
        <div className="space-y-6 md:space-y-8 mb-16 md:mb-32">
          {project.gallery.map((img, i) => (
            <div key={i} className="w-full aspect-[16/9] rounded-2xl overflow-hidden bg-white/5">
              <img 
                src={img} 
                alt={`${project.title} project detail view ${i + 1}`} 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>

        {/* Results */}
        <div className="mb-16 md:mb-32">
          <h2 className="text-sm font-mono tracking-widest text-white/40 uppercase mb-8 md:mb-12 text-center">Impact & Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {project.results.map((result, i) => (
              <div key={i} className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 text-center flex flex-col items-center justify-center aspect-square">
                <span className="text-6xl md:text-7xl font-bold tracking-tighter mb-4 text-white">
                  {result.value}
                </span>
                <span className="text-lg text-white/60 font-medium">
                  {result.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Next Project */}
        <div className="border-t border-white/10 pt-16 md:pt-24 text-center">
          <span className="text-sm font-mono tracking-widest text-white/40 uppercase mb-6 md:mb-8 block">Next Project</span>
          <Link 
            to={`/case-study/${nextProject.slug}`}
            className="group inline-flex flex-col items-center"
          >
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 group-hover:text-white/80 transition-colors">
              {nextProject.title}
            </h2>
            <div className="flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-white/60 group-hover:text-white transition-colors">
              View Case Study
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
}
