import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";

function ProjectCard({ project, index }: { project: typeof projects[0], index: number, key?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.2 1"]
  });
  
  const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.5, 1]);

  return (
    <motion.div
      ref={ref}
      style={{
        scale: scaleProgress,
        opacity: opacityProgress,
      }}
      className="group relative flex flex-col md:flex-row gap-6 md:gap-16 items-center w-full max-w-6xl mx-auto py-8 md:py-16 border-b-[2px] border-white/20 last:border-0"
    >
      <Link 
        to={`/case-study/${project.slug}`} 
        className="absolute inset-0 z-40 md:hidden"
        aria-label={`View ${project.title} Case Study`}
      />
      
      <div className="w-full md:w-1/2 aspect-[4/3] rounded-2xl overflow-hidden relative bg-[#0a0a0a]">
        <img 
          src={project.image} 
          alt={`${project.title} - ${project.category} Project Preview`} 
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover opacity-95 md:group-hover:opacity-100 md:group-hover:scale-105 transition-all duration-700 ease-out"
          referrerPolicy="no-referrer"
        />
        <div className={`absolute inset-0 bg-gradient-to-br ${project.color} mix-blend-overlay opacity-30 md:group-hover:opacity-0 transition-opacity duration-500`} />
        <div className="absolute inset-0 bg-black/10 md:group-hover:bg-transparent transition-colors duration-500" />
      </div>
      
      <div className="w-full md:w-1/2 flex flex-col justify-center relative z-30">
        <span className="text-sm font-mono tracking-widest text-white/40 uppercase mb-3 md:mb-4">0{index + 1} // {project.category}</span>
        <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 md:mb-6 md:group-hover:text-white/90 transition-colors">
          {project.title}
        </h3>
        <p className="text-lg text-white/60 mb-5 md:mb-8 max-w-md leading-relaxed font-light">
          {project.description}
        </p>
        
        <Link 
          to={`/case-study/${project.slug}`}
          className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-white md:hover:text-white/70 transition-colors w-fit group/btn"
          tabIndex={-1}
        >
          View Case Study
          <ArrowUpRight className="w-4 h-4 md:group-hover/btn:translate-x-1 md:group-hover/btn:-translate-y-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="work" className="py-6 md:py-8 lg:py-12 px-6 md:px-12 lg:px-24 bg-transparent">
      <h2 className="sr-only">Featured Projects</h2>
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
