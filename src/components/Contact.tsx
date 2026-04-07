import { motion } from "motion/react";
import { ArrowUpRight, Github, Linkedin, Twitter } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    // Use the environment variable if available, otherwise fallback to a placeholder
    const endpoint = import.meta.env.VITE_FORMSPREE_URL;
    
    if (!endpoint) {
      console.warn("VITE_FORMSPREE_URL is not set. Form submission will be simulated.");
      setTimeout(() => {
        setStatus('success');
        form.reset();
      }, 1500);
      return;
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-8 md:py-12 lg:py-16 px-6 md:px-12 lg:px-24 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-6 md:mb-12 w-full"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">Contact</h2>
          <div className="w-full h-[2px] bg-white/20 relative">
            <div className="absolute top-1/2 -translate-y-1/2 left-0 md:left-[50%] w-3 h-3 bg-white rounded-full" />
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-10 md:gap-16 lg:gap-24 items-start">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="w-full lg:w-5/12 lg:sticky lg:top-32"
          >
            <p className="text-3xl md:text-4xl font-medium tracking-tight mb-6 md:mb-8">
              Prefer not to fill out forms? Email me directly
            </p>
          <a 
            href="mailto:johnolusa8@gmail.com" 
            className="group inline-flex items-center gap-2 text-xl font-medium hover:text-white/80 transition-colors"
          >
            johnolusa8@gmail.com
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </motion.div>
        
        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full lg:w-7/12 space-y-6 bg-white/[0.03] backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-3xl"
          onSubmit={handleSubmit}
        >
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm text-white/60">Name</label>
            <input 
              type="text" 
              id="name"
              name="name"
              required
              placeholder="Olusa John"
              className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-white/30 transition-shadow"
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm text-white/60">Email</label>
            <input 
              type="email" 
              id="email"
              name="email"
              required
              placeholder="johnolusa8@gmail.com"
              className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-white/30 transition-shadow"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-sm text-white/60">What do you need help with?</label>
            <textarea 
              id="message"
              name="message"
              required
              rows={4}
              placeholder="Description of your project"
              className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-white/30 transition-shadow resize-none"
            />
          </div>

          <button 
            type="submit"
            disabled={status === 'submitting'}
            className="w-full bg-white text-black hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed font-medium py-4 rounded-xl transition-colors mt-4"
          >
            {status === 'submitting' ? 'Sending...' : 'Submit'}
          </button>

          {status === 'success' && (
            <p className="text-green-400 text-sm text-center mt-4">
              Thanks! Your message has been sent successfully.
            </p>
          )}
          {status === 'error' && (
            <p className="text-red-400 text-sm text-center mt-4">
              Oops! There was a problem sending your message. Please try again.
            </p>
          )}
        </motion.form>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 md:pt-12 border-t border-white/10 gap-6 md:gap-8 mt-16 md:mt-24 text-sm font-mono text-white/40">
          <div className="flex items-center gap-4">
            &copy; {new Date().getFullYear()} John Olusa
          </div>
          
          <div className="flex items-center gap-6">
            <a href="https://www.linkedin.com/in/olusajohn1/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://x.com/jay_puiux" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="X (Twitter)">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="https://github.com/johnolusa" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="GitHub">
              <Github className="w-5 h-5" />
            </a>
          </div>
          
          <div className="flex justify-end">
            <button 
              onClick={() => {
                // @ts-ignore
                if (window.lenis) {
                  // @ts-ignore
                  window.lenis.scrollTo(0, { duration: 1.2 });
                } else {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="relative group text-sm font-semibold text-white/60 hover:text-white transition-colors py-1 flex items-center gap-2"
            >
              <span className="relative z-10">&uarr; Back to top</span>
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
