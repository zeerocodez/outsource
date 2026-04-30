import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Headphones, 
  Target, 
  Settings, 
  CheckCircle2, 
  ArrowRight, 
  Clock, 
  TrendingUp, 
  ShieldCheck, 
  Sparkles,
  Menu,
  X,
  MessageSquare,
  Bot
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-bg/80 backdrop-blur-md border-b border-brand-border h-20 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-center h-full">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black tracking-tighter text-brand-primary">EPHITON</span>
          </div>
          
          <div className="hidden md:flex items-center gap-10">
            <a href="#services" className="text-[11px] font-bold uppercase tracking-[0.1em] text-brand-text-muted hover:text-brand-primary transition-colors">Services</a>
            <a href="#how-it-works" className="text-[11px] font-bold uppercase tracking-[0.1em] text-brand-text-muted hover:text-brand-primary transition-colors">Process</a>
            <a href="#results" className="text-[11px] font-bold uppercase tracking-[0.1em] text-brand-text-muted hover:text-brand-primary transition-colors">Why Us</a>
            <button className="bg-brand-primary text-brand-bg px-6 py-2 rounded-lg text-[11px] font-extrabold uppercase tracking-[0.05em] hover:opacity-90 transition-all">
              Book Consultation
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-brand-text-muted">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-20 left-0 right-0 bg-brand-bg border-b border-brand-border px-4 py-8 shadow-2xl"
          >
            <div className="flex flex-col gap-6 items-center">
              <a href="#services" onClick={() => setIsOpen(false)} className="text-xs font-bold uppercase tracking-widest text-brand-text-muted">Services</a>
              <a href="#how-it-works" onClick={() => setIsOpen(false)} className="text-xs font-bold uppercase tracking-widest text-brand-text-muted">Process</a>
              <a href="#results" onClick={() => setIsOpen(false)} className="text-xs font-bold uppercase tracking-widest text-brand-text-muted">Why Us</a>
              <button className="bg-brand-primary text-brand-bg px-8 py-4 rounded-lg text-xs font-extrabold uppercase tracking-widest w-full max-w-xs">
                Book Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-40 pb-20 lg:pt-56 lg:pb-40 overflow-hidden flex items-center min-h-[90vh]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 -z-10">
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
          alt="Modern Architectural Office" 
          className="w-full h-full object-cover grayscale opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-bg via-brand-bg/80 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-brand-text-main mb-10 leading-[0.95]">
              Scale Your Business <br />
              <span className="text-brand-primary">Without Hiring Stress</span>
            </h1>
            <p className="text-xl text-brand-text-muted mb-12 leading-relaxed max-w-xl">
              We provide pre-trained remote talent to handle your daily operations—allowing you to focus entirely on high-impact growth.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button className="w-full sm:w-auto bg-brand-primary text-brand-bg px-10 py-5 rounded-lg text-lg font-bold hover:opacity-90 transition-all flex items-center justify-center gap-3 group">
                Get Started Today <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto bg-transparent text-white border border-white/20 px-10 py-5 rounded-lg text-lg font-bold hover:bg-white/5 transition-all">
                View Services
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Problem = () => {
  const problems = [
    { title: "Limited Time", desc: "Founders waste 40% of their week on repetitive admin tasks instead of core strategy." },
    { title: "Explaining Costs", desc: "Local hiring costs 2.5x more than a high-performance remote department." },
    { title: "Scaling Friction", desc: "Training new hires consumes the very growth you're trying to achieve." }
  ];

  return (
    <section className="py-32 bg-brand-bg border-y border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          {problems.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <h3 className="text-xs font-bold text-brand-primary mb-6 uppercase tracking-[0.2em]">{p.title}</h3>
              <p className="text-brand-text-muted leading-relaxed font-medium">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Virtual Assistants",
      desc: "Email management, calendar scheduling, and administrative excellence.",
      image: "https://images.unsplash.com/photo-1484417824417-c548646ad519?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Customer Support",
      desc: "24/7 professional response teams to maintain your brand reputation.",
      image: "https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Sales & Lead Gen",
      desc: "Outbound prospecting and lead qualification to fill your pipeline.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Back-Office",
      desc: "Reliable operations and AI-assisted data management.",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="services" className="py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-end mb-24">
          <h2 className="text-5xl font-bold text-brand-text-main leading-tight tracking-tighter">Growth systems for ambitious founders.</h2>
          <p className="text-brand-text-muted text-lg max-w-md pb-2 tracking-tight">We've built specialized remote departments that integrate directly into your existing workflow.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative h-80 rounded-2xl overflow-hidden border border-brand-border bg-brand-card transition-all"
            >
              <img 
                src={s.image} 
                alt={s.title} 
                className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/40 to-transparent" />
              <div className="relative h-full p-10 flex flex-col justify-end">
                <h4 className="text-2xl font-bold text-brand-primary mb-2">{s.title}</h4>
                <p className="text-brand-text-main text-base leading-relaxed opacity-90">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { title: "Needs Assessment", desc: "We analyze your workflow bottlenecks and identify automation/delegation gaps." },
    { title: "Talent Matching", desc: "We hand-pick the perfect remote expert for your unique stack and industry." },
    { title: "Scale Seamlessly", desc: "Reclaim your life while we manage your high-efficiency remote branch." }
  ];

  return (
    <section id="how-it-works" className="py-32 border-y border-brand-border relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-20">
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-text-muted mb-12">Our 3-Step Process</h3>
            <div className="flex flex-col gap-12">
              {steps.map((s, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="w-8 h-8 rounded-full bg-brand-primary text-brand-bg flex items-center justify-center font-black text-xs flex-shrink-0 mt-1 shadow-lg shadow-brand-primary/20">
                    {i + 1}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-text-main mb-2">{s.title}</h4>
                    <p className="text-sm text-brand-text-muted leading-relaxed">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-8 relative">
             <div className="absolute inset-0 -z-10 blur-2xl opacity-20 bg-brand-primary/10 rounded-full scale-150 translate-x-1/2 translate-y-1/2" />
             <div className="grid md:grid-cols-2 gap-12 h-full content-center bg-white/5 p-12 rounded-[2rem] border border-white/5 backdrop-blur-sm">
                <div className="border-l border-brand-border pl-10 group">
                   <div className="text-7xl font-bold text-brand-text-main tracking-tighter mb-2 group-hover:text-brand-primary transition-colors">60%</div>
                   <div className="text-xs font-bold uppercase tracking-widest text-brand-text-muted">Reduction in Costs</div>
                </div>
                <div className="border-l border-brand-border pl-10 group">
                   <div className="text-7xl font-bold text-brand-text-main tracking-tighter mb-2 group-hover:text-brand-primary transition-colors">20h+</div>
                   <div className="text-xs font-bold uppercase tracking-widest text-brand-text-muted">Saved Weekly per Founder</div>
                </div>
                <div className="border-l border-brand-border pl-10 group">
                   <div className="text-7xl font-bold text-brand-text-main tracking-tighter mb-2 group-hover:text-brand-primary transition-colors">24hr</div>
                   <div className="text-xs font-bold uppercase tracking-widest text-brand-text-muted">Average Onboarding Time</div>
                </div>
                <div className="border-l border-brand-border pl-10 group">
                   <div className="text-7xl font-bold text-brand-text-main tracking-tighter mb-2 group-hover:text-brand-primary transition-colors">2x</div>
                   <div className="text-xs font-bold uppercase tracking-widest text-brand-text-muted">Scaling Velocity</div>
                </div>
             </div>
          </div>
        </div>
      </div>
      <div className="absolute right-0 top-0 w-1/3 h-full -z-0 opacity-10 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1542744173-8e7e5381a369?auto=format&fit=crop&q=80&w=1200" 
          alt="Technical workflow" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-40 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 group overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=2000" 
          alt="Team meeting" 
          className="w-full h-full object-cover opacity-10 group-hover:scale-110 transition-transform duration-[10s] ease-linear"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-bg via-brand-bg/60 to-brand-bg" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          <h2 className="text-6xl md:text-8xl font-bold text-brand-text-main mb-12 tracking-tighter leading-[0.95]">
            Let Ephiton handle the work. <br /><span className="text-brand-primary">You handle the vision.</span>
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="w-full sm:w-auto bg-brand-primary text-brand-bg px-12 py-6 rounded-lg text-lg font-bold hover:opacity-90 transition-all uppercase tracking-widest shadow-xl shadow-brand-primary/20">
              Book Free Consultation
            </button>
            <button className="w-full sm:w-auto bg-transparent text-white border border-white/20 px-12 py-6 rounded-lg text-lg font-bold hover:bg-white/5 transition-all">
              Get Pricing Plan
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-24 border-t border-brand-border bg-black/20 text-brand-text-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-xs font-bold uppercase tracking-[0.1em]">
            © {new Date().getFullYear()} Ephiton — Your Remote Workforce Partner
          </div>
          <div className="flex gap-10 text-[11px] font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-brand-primary transition-colors">hello@ephiton.com</a>
            <a href="#" className="hover:text-brand-primary transition-colors">WhatsApp: +1 888 234 567</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-primary selection:text-brand-bg scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Services />
        <Process />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

