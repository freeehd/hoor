/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Brain, 
  Clock, 
  Mail, 
  BookOpen, 
  Lightbulb, 
  Home as HomeIcon,
  Linkedin,
  MoveRight
} from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function Navbar() {
  const navItems = [
    { name: 'Home', href: '#', active: true },
    { name: 'About', href: '#' },
    { name: 'Research', href: '#' },
    { name: 'Insights', href: '#' },
    { name: 'Contact', href: '#' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 hidden md:block bg-surface-container/80 backdrop-blur-md border-b border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
          <div className="text-2xl font-serif font-bold text-primary tracking-tighter">
            Hooria Nauman
          </div>
          <nav className="flex gap-8 items-center font-serif italic text-lg tracking-tight">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`${
                  item.active 
                    ? 'text-secondary border-b-2 border-secondary pb-1 font-bold' 
                    : 'text-primary/70 hover:text-secondary transition-colors'
                }`}
              >
                {item.name}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Mobile Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-surface-container/95 backdrop-blur-lg border-t border-outline-variant/30 px-4 py-3 rounded-t-3xl shadow-lg">
        <div className="flex justify-around items-center">
          <a href="#" className="flex flex-col items-center gap-1 text-secondary bg-secondary/10 px-4 py-2 rounded-xl font-serif text-[10px] uppercase tracking-widest font-bold">
            <HomeIcon size={20} />
            <span>Home</span>
          </a>
          <a href="#" className="flex flex-col items-center gap-1 text-primary/60 font-serif text-[10px] uppercase tracking-widest">
            <BookOpen size={20} />
            <span>Research</span>
          </a>
          <a href="#" className="flex flex-col items-center gap-1 text-primary/60 font-serif text-[10px] uppercase tracking-widest">
            <Lightbulb size={20} />
            <span>Insights</span>
          </a>
          <a href="#" className="flex flex-col items-center gap-1 text-primary/60 font-serif text-[10px] uppercase tracking-widest">
            <Mail size={20} />
            <span>Contact</span>
          </a>
        </div>
      </nav>
    </>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 md:pt-0 overflow-hidden">
      {/* Decorative Doodles */}
      <div className="absolute top-40 left-10 opacity-20 pointer-events-none hidden lg:block">
        <svg width="120" height="120" viewBox="0 0 100 100" className="text-outline">
          <path d="M20 80 Q40 30 80 20 M80 20 Q70 40 90 60 M80 20 Q90 10 95 30" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="container max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="space-y-8"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-3">
            <div className="w-8 h-[1px] bg-secondary" />
            <span className="font-sans font-semibold text-xs text-secondary uppercase tracking-[0.2em]">The Garden</span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="font-serif text-5xl md:text-7xl text-primary leading-[1.1] tracking-tight max-w-xl">
            Cultivating ideas, grounded in human nature.
          </motion.h1>
          
          <motion.p variants={itemVariants} className="font-sans text-lg md:text-xl text-on-surface-variant leading-relaxed max-w-md">
            Welcome to my digital sketchbook. A space where research meets reflection, exploring the tactile connections between design, society, and our natural environment.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
            <button className="bg-primary text-on-primary px-8 py-4 rounded-sm font-sans font-semibold text-sm hover:bg-primary-container transition-colors shadow-xl shadow-primary/10">
              Explore Research
            </button>
            <button className="bg-surface text-secondary border border-secondary/30 px-8 py-4 rounded-sm font-sans font-semibold text-sm hover:bg-secondary/5 transition-colors">
              Read Insights
            </button>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, rotate: -5, x: 20 }}
          animate={{ opacity: 1, rotate: -2, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative max-w-md mx-auto md:ml-auto"
        >
          {/* Polaroid Container */}
          <div className="relative bg-surface-container-lowest p-4 pb-12 shadow-2xl rounded-xs">
            {/* Tape Effect */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-10 bg-surface-container-highest/60 backdrop-blur-sm rotate-2 z-10 border border-white/20 shadow-sm" />
            
            <div className="aspect-[4/5] bg-surface-container overflow-hidden rounded-xs grayscale-[10%] sepia-[10%]">
              <img 
                src="/hoor.png" 
                alt="Hooria Nauman"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-6 text-center font-serif italic text-sm text-on-surface-variant opacity-70">
              Spring notes, 2024
            </p>
          </div>

          {/* Background Doodle */}
          <div className="absolute -bottom-10 -right-10 opacity-10 pointer-events-none">
            <svg width="200" height="200" viewBox="0 0 100 100" className="text-secondary">
              <path d="M10 90 C 30 70, 70 30, 90 10 M50 90 C 60 70, 80 50, 90 50 M10 50 C 30 50, 50 30, 50 10" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FieldNotes() {
  const notes = [
    {
      title: "The Architecture of Calm Spaces",
      tag: "Cognitive Ergonomics",
      icon: <Brain size={16} />,
      desc: "An observational study on how organic forms and natural light integration in workspace design significantly reduce cognitive load and stress markers.",
      link: "Read study",
      featured: true,
      color: "bg-surface-container"
    },
    {
      title: "Tactile Feedback in Digital Interfaces",
      desc: "Bridging the gap between the physical and digital through micro-interactions.",
      link: "Read note",
      color: "bg-surface-container-low"
    },
    {
      title: "Urban Flora Mapping",
      desc: "Documenting resilience in city ecosystems through a participatory app.",
      link: "Read note",
      color: "bg-surface-container-low"
    }
  ];

  return (
    <section className="py-24 bg-surface">
      <div className="container max-w-7xl mx-auto px-8">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="font-serif text-4xl text-primary mb-3">Latest Field Notes</h2>
            <p className="font-sans text-on-surface-variant">Recent explorations and research projects.</p>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 font-sans font-semibold text-xs text-secondary uppercase tracking-widest border-b border-secondary/30 pb-1">
            View all notes <ArrowRight size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Featured Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-2 p-8 md:p-12 rounded-3xl bg-surface-container border border-outline-variant/30 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10 flex flex-col h-full justify-between gap-12">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-md px-4 py-2 rounded-full font-sans font-semibold text-[10px] text-primary uppercase tracking-widest border border-white">
                  <Brain size={14} /> Cognitive Ergonomics
                </div>
                <h3 className="font-serif text-3xl md:text-4xl text-primary group-hover:text-secondary transition-colors">
                  {notes[0].title}
                </h3>
                <p className="font-sans text-lg text-on-surface-variant max-w-lg leading-relaxed">
                  {notes[0].desc}
                </p>
              </div>
              <a href="#" className="inline-flex items-center gap-2 font-sans font-bold text-sm text-primary group-hover:gap-4 transition-all">
                {notes[0].link} <MoveRight size={18} />
              </a>
            </div>
          </motion.div>

          {/* Small Cards */}
          <div className="space-y-8">
            {notes.slice(1).map((note, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-8 rounded-2xl bg-surface-container-low border border-outline-variant/20 hover:bg-surface-container transition-colors group"
              >
                <h3 className="font-serif text-2xl text-primary mb-4 group-hover:text-secondary transition-colors">{note.title}</h3>
                <p className="font-sans text-on-surface-variant mb-8 leading-relaxed">{note.desc}</p>
                <a href="#" className="inline-flex items-center gap-2 font-sans font-bold text-sm text-secondary">
                  {note.link} <MoveRight size={16} />
                </a>
              </motion.div>
            ))}
          </div>

          {/* Large Visual Card */}
          <motion.div className="md:col-span-3 h-[400px] rounded-3xl overflow-hidden relative group">
            <img 
              src="https://images.unsplash.com/photo-1455849318743-b2233052fcff?auto=format&fit=crop&q=80&w=1200" 
              className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
              alt="Visual Exploration"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent flex items-end p-8 md:p-12">
              <h3 className="font-serif text-3xl md:text-5xl text-on-primary max-w-2xl leading-tight">
                Visualizing the unseen connections.
              </h3>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Wildflowers() {
  const posts = [
    {
      date: "October 12, 2024",
      title: "The beauty of imperfect grids.",
      desc: "In a digital world obsessed with pixel-perfect alignment, introducing deliberate irregularities can make interfaces feel profoundly more human. It mimics the slight slant of handwriting or the uneven edge of a torn page."
    },
    {
      date: "September 28, 2024",
      title: "Designing for slow consumption.",
      desc: "How do we build tools that encourage pausing rather than endless scrolling? By adopting friction as a feature, not a bug, we can create sanctuaries of focus amidst the noise."
    },
    {
      date: "August 15, 2024",
      title: "Color palettes collected from morning walks.",
      desc: "Translating the dew on pine needles and the specific terracotta of old brick pathways into usable digital tokens. A methodology for grounding UI in physical reality."
    }
  ];

  return (
    <section className="py-24 bg-surface-container-low border-y border-outline-variant/20 relative">
      <div className="container max-w-7xl mx-auto px-8">
        <div className="text-center mb-20 relative">
          <div className="absolute left-1/2 -top-12 -translate-x-1/2 opacity-30">
            <svg width="60" height="60" viewBox="0 0 100 100" className="text-secondary">
              <path d="M50 80 Q50 50 20 40 M50 80 Q50 50 80 40 M50 80 L50 20 M50 20 Q40 10 50 0 Q60 10 50 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <h2 className="font-serif text-4xl text-primary mb-4">Wildflowers</h2>
          <p className="font-sans text-on-surface-variant max-w-md mx-auto">Scattered thoughts, personal reflections, and small insights blooming along the way.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-20">
          {posts.map((post, idx) => (
            <motion.article 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-4">
                <Clock size={14} className="text-tertiary/60" />
                <time className="font-sans font-semibold text-[10px] text-tertiary uppercase tracking-widest">{post.date}</time>
              </div>
              <h3 className="font-serif text-2xl md:text-3xl text-primary mb-4 group-hover:text-secondary transition-colors underline-offset-8 decoration-secondary/0 group-hover:decoration-secondary/30 group-hover:underline">
                {post.title}
              </h3>
              <p className="font-sans text-on-surface-variant leading-loose line-clamp-3">
                {post.desc}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-surface pt-24 pb-32 md:pb-12 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="sketched-divider mb-16" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 font-serif italic text-primary/70">
          <div className="text-xl font-bold not-italic">Hooria Nauman</div>
          <div className="text-sm text-center">
            &copy; 2024 Hooria Nauman. Planting seeds of curiosity, one insight at a time.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-secondary transition-colors flex items-center gap-2">
              <Linkedin size={16} /> LinkedIn
            </a>
            <a href="#" className="hover:text-secondary transition-colors flex items-center gap-2">
              <Mail size={16} /> Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        
        {/* Simple Section Divider */}
        <div className="max-w-7xl mx-auto px-8 pb-12">
          <div className="sketched-divider" />
        </div>

        <FieldNotes />
        <Wildflowers />
      </main>
      <Footer />
    </div>
  );
}
