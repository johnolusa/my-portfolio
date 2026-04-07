import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex flex-col px-6 md:px-12 lg:px-24 overflow-x-hidden bg-[#050505] pt-24 pb-6 md:pt-28 md:pb-8">
      {/* Background vertical lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_2px,transparent_2px)] bg-[size:128px_100%] bg-[position:center_top]" />
      
      {/* Main centered content */}
      <div className="max-w-7xl mx-auto w-full z-10 flex flex-col lg:flex-row items-center justify-center gap-4 md:gap-6 lg:gap-8 relative flex-1 py-6 md:py-12">
        
        {/* Left Col */}
        <div className="w-full lg:w-1/2 flex flex-col items-start pr-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-2 md:mb-4 lg:mb-6"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs lg:text-sm font-medium tracking-wider uppercase text-white/60">Available for new opportunities</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.5rem] font-bold leading-[0.95] tracking-tighter mb-2 md:mb-4 lg:mb-6"
          >
            Designing <br className="hidden lg:block"/> products <br className="hidden lg:block"/> that scale
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4 mt-2"
          >
            <a 
              href="#work" 
              onClick={(e) => {
                e.preventDefault();
                // @ts-ignore
                if (window.lenis) {
                  // @ts-ignore
                  window.lenis.scrollTo('#work', { duration: 1.2 });
                } else {
                  document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="group flex items-center gap-2 bg-white text-black px-5 py-2.5 md:px-6 md:py-3 rounded-full text-base md:text-sm font-medium hover:bg-white/90 transition-colors"
            >
              View Work <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="/resume.pdf" 
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 bg-white/10 text-white border border-white/20 px-5 py-2.5 md:px-6 md:py-3 rounded-full text-base md:text-sm font-medium hover:bg-white/20 transition-colors"
            >
              Download Resume <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* Right Col Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-1/2"
        >
          <img 
            src="/Aether - main.jpg" 
            alt="Aether AI Product Design - Featured Work by Olusa John" 
            className="w-full h-auto max-h-[45vh] lg:max-h-[500px] object-cover rounded-3xl"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
      </div>

      {/* Selected Work Header at bottom */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="w-full z-10 mt-auto"
      >
        <div className="max-w-7xl mx-auto flex flex-col">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-0 mt-0">Selected Work</h2>
            <span className="text-sm font-medium text-white/80 tracking-widest">Scroll ↓</span>
          </div>
          <div className="w-full h-[2px] bg-white/20 relative">
            <div className="absolute top-1/2 -translate-y-1/2 left-0 md:left-[50%] w-3 h-3 bg-white rounded-full" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
