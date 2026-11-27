import { useEffect } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useActiveSection } from "@/hooks/use-active-section";
import About from "./About";
import Projects from "./Projects";
import Achievements from "./Achievements";
import Contact from "./Contact";

function SubtleBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      <div style={{ position:"absolute", width:600, height:600, borderRadius:"50%", background:"radial-gradient(circle, hsl(220 80% 60% / 0.09) 0%, transparent 70%)", top:"-15%", left:"-10%" }} />
      <div style={{ position:"absolute", width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle, hsl(38 90% 55% / 0.08) 0%, transparent 70%)", bottom:"0%", right:"-5%" }} />
    </div>
  );
}

function Marquee() {
  const items = [
    "Full-Stack Developer","·","UI/UX Enthusiast","·","Python Developer","·",
    "Open to Opportunities","·","Full-Stack Developer","·","UI/UX Enthusiast","·",
    "Python Developer","·","Open to Opportunities","·",
  ];
  return (
    <div className="marquee-container py-3 border-y border-border/40 my-10 overflow-hidden" aria-hidden>
      <div className="marquee-track gap-8">
        {items.map((item, i) => (
          <span key={i} className={`text-xs font-semibold tracking-[0.18em] uppercase px-3 ${item === "·" ? "text-primary/40" : "text-muted-foreground/60"}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProfileImage() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-80, 80], [8, -8]);
  const rotateY = useTransform(x, [-80, 80], [-8, 8]);
  const springX = useSpring(rotateX, { stiffness: 120, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 120, damping: 20 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 700 }}
      className="relative inline-block group select-none"
    >
      <div className="absolute inset-0 rounded-3xl bg-primary/20 translate-x-2 sm:translate-x-3 translate-y-2 sm:translate-y-3 transition-transform duration-300 group-hover:translate-x-4 group-hover:translate-y-4" />
      <div className="relative w-48 h-64 sm:w-56 sm:h-76 md:w-64 md:h-[340px] rounded-3xl overflow-hidden border border-border/80 bg-secondary shadow-2xl">
        <img
          src="/myimg.png"
          alt="Hariharan B — Full-Stack Developer"
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          loading="eager"
        />
      </div>
    </motion.div>
  );
}

function WordReveal({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.22em]"
          initial={{ opacity: 0, y: "100%" }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + i * 0.07, duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ display: "inline-block", overflow: "hidden" }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

const Home = () => {
  const { scrollTo } = useActiveSection();

  const stats = [
    { value: "4+",  label: "Achievements" },
    { value: "6+",  label: "Projects"     },
    { value: "5+",  label: "Certificates" },
  ];

  useEffect(() => {
    // If arriving with a hash, smooth scroll to it
    if (window.location.hash) {
      const hashId = window.location.hash.replace("#", "");
      setTimeout(() => {
        const el = document.getElementById(hashId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 150);
    }
  }, []);

  return (
    <div className="w-full">
      {/* ── 1. Hero / Home Section ── */}
      <section id="home" className="scroll-mt-24 min-h-[90vh] relative overflow-hidden bg-transparent flex flex-col justify-between pt-20 sm:pt-24 pb-4">
        <SubtleBackground />

        <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-center py-6 sm:py-10">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-10 sm:gap-14 lg:gap-20 max-w-5xl mx-auto">

              {/* Left side: Intro & CTAs */}
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-4 sm:space-y-5 max-w-lg">

                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold"
                >
                  <span>👋 Welcome to my portfolio</span>
                </motion.div>

                <div className="headline text-4xl min-[420px]:text-5xl sm:text-6xl lg:text-7xl">
                  <WordReveal text="Hi, I'm" delay={0.3} className="block text-foreground dark:text-zinc-100" />
                  <motion.span
                    className="block text-gradient-hero animate-gradient drop-shadow-sm dark:drop-shadow-[0_2px_18px_rgba(147,197,253,0.35)]"
                    style={{ backgroundSize: "200% auto" }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    Hariharan B.
                  </motion.span>
                </div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="text-muted-foreground leading-relaxed text-sm sm:text-base px-2 sm:px-0"
                >
                  I build practical web applications with thoughtful interfaces and Python-powered backends.
                  Currently pursuing my{" "}
                  <span className="text-foreground font-semibold">M.Sc in Computer Science</span>{" "}
                  at PSG College of Arts &amp; Science, Coimbatore.
                </motion.p>

                {/* Stats row with glass cards on mobile */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.85 }}
                  className="grid grid-cols-3 gap-2.5 sm:gap-4 w-full max-w-sm sm:max-w-none pt-1"
                >
                  {stats.map((s) => (
                    <div key={s.label} className="p-2.5 sm:p-3 rounded-2xl bg-card border border-border/70 text-center shadow-sm">
                      <div className="text-lg sm:text-2xl font-black text-primary">{s.value}</div>
                      <div className="text-[11px] sm:text-xs text-muted-foreground font-semibold">{s.label}</div>
                    </div>
                  ))}
                </motion.div>

                {/* Action buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0 }}
                  className="flex flex-col sm:flex-row gap-2 sm:gap-2.5 w-full pt-2"
                >
                  <Button
                    onClick={() => scrollTo("projects")}
                    size="lg"
                    className="w-full sm:w-auto flex-1 h-9 sm:h-12 px-3.5 sm:px-6 text-xs sm:text-sm font-bold rounded-xl sm:rounded-2xl gradient-primary text-white border-0 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all group cursor-pointer"
                  >
                    <span>View Projects</span>
                    <ArrowRight className="ml-1.5 sm:ml-2 h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <a href="/HARIHARAN_CV.pdf" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto flex-1">
                    <Button size="lg" variant="outline" className="w-full h-9 sm:h-12 px-3.5 sm:px-6 text-xs sm:text-sm font-bold rounded-xl sm:rounded-2xl border-border hover:border-primary hover:bg-primary/5 active:scale-95 transition-all">
                      <Download className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      <span>Download Resume</span>
                    </Button>
                  </a>
                  <Button
                    onClick={() => scrollTo("contact")}
                    size="lg"
                    variant="secondary"
                    className="w-full sm:w-auto flex-1 h-9 sm:h-12 px-3.5 sm:px-6 text-xs sm:text-sm font-bold rounded-xl sm:rounded-2xl border border-border/60 hover:border-primary/50 active:scale-95 transition-all cursor-pointer"
                  >
                    <Mail className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    <span>Contact Me</span>
                  </Button>
                </motion.div>
              </div>

              {/* Right side: Profile image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative flex-shrink-0"
              >
                <ProfileImage />
              </motion.div>

            </div>
          </div>
        </div>

        <div className="w-full mt-4 sm:mt-8">
          <Marquee />
        </div>
      </section>

      {/* ── 2. About Section ── */}
      <section id="about" className="scroll-mt-20 border-t border-border/30">
        <About />
      </section>

      {/* ── 3. Projects Section ── */}
      <section id="projects" className="scroll-mt-20 border-t border-border/30">
        <Projects />
      </section>

      {/* ── 4. Achievements Section ── */}
      <section id="achievements" className="scroll-mt-20 border-t border-border/30">
        <Achievements />
      </section>

      {/* ── 5. Contact Section ── */}
      <section id="contact" className="scroll-mt-20 border-t border-border/30">
        <Contact />
      </section>
    </div>
  );
};

export default Home;
