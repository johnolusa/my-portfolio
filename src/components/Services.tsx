import { motion } from "motion/react";

const services = [
  {
    title: "Framer Development",
    description: "I build scalable, high-performance sites with advanced interactivity and smooth animations",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2c0 5.523-4.477 10-10 10 5.523 0 10 4.477 10 10 0-5.523 4.477-10 10-10-5.523 0-10-4.477-10-10z" />
      </svg>
    )
  },
  {
    title: "UI & Visual Design",
    description: "I focus on clean aesthetics, consistent design systems, and pixel-perfect layouts",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="8" height="8" />
        <circle cx="16" cy="16" r="5" />
      </svg>
    )
  },
  {
    title: "User Experience (UX)",
    description: "I conduct research and build wireframes to simplify complex processes and increase user engagement.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="1" />
      </svg>
    )
  },
  {
    title: "Prototyping",
    description: "I design micro-interactions and transitions that validate ideas and delight users before development begins.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12c3-9 6-9 9 0s6 9 9 0" />
      </svg>
    )
  }
];

export function Services() {
  return (
    <section id="services" className="py-12 lg:py-16 px-6 md:px-12 lg:px-24 bg-transparent text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-8 md:mb-12 w-full"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Services</h2>
          <div className="w-full h-[2px] bg-white/20 relative">
            <div className="absolute top-1/2 -translate-y-1/2 left-0 md:left-[50%] w-3 h-3 bg-white rounded-full" />
          </div>
        </motion.div>

        {/* Content */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Column: Intro Text */}
          <div className="w-full lg:w-5/12">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-xl md:text-2xl font-medium leading-relaxed tracking-tight"
            >
              I am a results-driven professional with over three years of experience in user-centered design. I specialize in designing and developing scalable digital solutions across platforms, with expertise in Healthcare Tech, E-commerce, and mobile interface design
            </motion.p>
          </div>

          {/* Right Column: Services Grid */}
          <div className="w-full lg:w-7/12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
              {services.map((service, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.2 + (index * 0.1) }}
                  className="flex flex-col"
                >
                  <div className="mb-6 text-white">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-medium mb-3">{service.title}</h3>
                  <p className="text-white/70 leading-relaxed font-light">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
