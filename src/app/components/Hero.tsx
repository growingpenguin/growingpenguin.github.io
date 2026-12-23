import { motion } from "motion/react";
import { Download } from "lucide-react";
import cvPdf from "../../imports/Gyeongbin_Ryoo_cv_public.pdf";

export function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-32 left-[15%] text-6xl z-0 pointer-events-none"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        ✨
      </motion.div>

      <motion.div
        className="absolute bottom-32 right-[20%] text-5xl z-0 pointer-events-none"
        animate={{
          y: [0, 15, 0],
          rotate: [0, -5, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        🦭
      </motion.div>

      <motion.div
        className="absolute top-48 right-[12%] bg-accent/10 rounded-full w-20 h-20 flex items-center justify-center z-0 pointer-events-none"
        animate={{
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <span className="text-2xl">💭</span>
      </motion.div>

      <div className="max-w-6xl w-full relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Left: Text content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-6" style={{ fontFamily: 'var(--font-headline)' }}>
              Hi, I'm <span className="text-accent">Leah</span> 👋
            </h1>

            <p className="text-xl sm:text-2xl md:text-3xl mb-4 text-foreground/90">
              ML engineer & researcher. Synthetic data, computer vision, and models that ship.
            </p>

            <p className="text-base sm:text-lg text-muted-foreground mb-8">
              Dartmouth MS CS · 4 published papers · Previously MKS Instruments &amp; Hyundai · Occasionally cooking solo.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={scrollToProjects}
                className="px-8 py-4 bg-accent text-accent-foreground rounded-full hover:scale-105 transition-transform duration-200 shadow-lg hover:shadow-xl"
              >
                See my work
              </button>
              <a
                href={cvPdf}
                download="Gyeongbin_Ryoo_CV.pdf"
                className="inline-flex items-center gap-2 px-8 py-4 bg-card text-card-foreground rounded-full border-2 border-foreground/10 hover:border-accent hover:scale-105 transition-all duration-200 shadow-md"
              >
                <Download size={20} />
                <span>Download CV</span>
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
