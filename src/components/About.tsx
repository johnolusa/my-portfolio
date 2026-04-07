import { motion } from "motion/react";
import { Download } from "lucide-react";

const skills = [
  "UI/UX Design",
  "Product Strategy",
  "Design Systems",
  "Prototyping",
  "User Research",
  "Interaction Design",
  "Framer",
  "Figma",
  "HTML/CSS"
];

export function About() {
  return (
    <section id="about" className="py-8 md:py-12 lg:py-16 px-6 md:px-12 lg:px-24 bg-transparent">
      <div className="max-w-7xl mx-auto">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-6 md:mb-12 w-full"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">About</h2>
          <div className="w-full h-[2px] bg-white/20 relative">
            <div className="absolute top-1/2 -translate-y-1/2 left-0 md:left-[50%] w-3 h-3 bg-white rounded-full" />
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-10 md:gap-16 lg:gap-32">
          <div className="w-full lg:w-1/2">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-2xl md:text-4xl font-medium tracking-tight leading-tight mb-6 md:mb-8"
            >
              I'm Olusa John, a product designer and Framer developer <span className="text-white/40">focusing on user experience, visual design, and scalable systems.</span>
            </motion.p>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-white/60 font-light leading-relaxed mb-8 md:mb-12"
          >
            With a background in both design and development, I bridge the gap between aesthetics and functionality. I believe that great design is not just about how it looks, but how it works and feels.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3 className="text-sm font-mono tracking-widest text-white/40 uppercase mb-6">Core Competencies</h3>
            <div className="flex flex-wrap gap-3 max-w-[380px]">
              {skills.map((skill, index) => (
                <motion.span 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.05 }}
                  className="px-4 py-2 rounded-full border border-white/10 text-sm font-medium text-white/80 hover:bg-white hover:text-black transition-colors cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>

            <motion.a
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.8 }}
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 mt-8 md:mt-12 px-6 py-3 bg-white/10 text-white border border-white/20 rounded-full font-medium hover:bg-white/20 transition-colors"
            >
              Download Resume
              <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </motion.a>
          </motion.div>
        </div>
        
        <div className="w-full lg:w-1/2 relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="aspect-[3/4] rounded-2xl overflow-hidden relative"
          >
            <img 
              src="/BLAC9905.jpg" 
              alt="Olusa John - Product Designer and Framer Developer Portrait" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </motion.div>
        </div>
        
      </div>
      </div>
    </section>
  );
}
