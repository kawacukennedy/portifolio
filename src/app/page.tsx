"use client";

import { motion } from "framer-motion";
 

export default function Home() {
  return (
    <div className="min-h-dvh">
      <main className="mx-auto max-w-6xl px-4">
        {/* Hero centered with subtle gradient */}
        <section className="py-40 sm:py-56 text-center hero-gradient rounded-2xl liquid overflow-hidden">
          {/* liquid blobs */}
          <div className="liquid-blob blob-a" style={{ width: '380px', height: '380px', top: '-40px', left: '10%' }} />
          <div className="liquid-blob blob-b" style={{ width: '320px', height: '320px', bottom: '0', right: '12%' }} />
          <div className="liquid-blob blob-c" style={{ width: '260px', height: '260px', top: '20%', right: '40%' }} />
          {/* glass panel */}
          <div className="glass-panel" />
          {/* content */}
          <div className="relative z-10">
            <motion.h1 initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-6xl sm:text-8xl font-semibold tracking-tight" style={{ fontFamily: "var(--font-heading)" }}>
              Kennedy — AI Engineer & Designer
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.05 }} className="mt-8 text-2xl sm:text-3xl text-foreground/70">
              Crafting intelligent, premium digital experiences.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }} className="mt-14 flex justify-center">
              <a href="#projects" className="rounded-full px-7 py-3.5 bg-foreground text-background hover:opacity-90 transition">
                Explore my work
              </a>
            </motion.div>
          </div>
        </section>

        {/* About (premium, two-column) */}
        <section id="about" className="py-24 sm:py-32 border-t border-foreground/10 rounded-2xl">
          <div className="grid gap-10 md:grid-cols-2 items-start">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-4xl sm:text-5xl font-semibold"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                The Fusion of Art & Algorithm
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.05 }}
                className="mt-6 text-lg leading-relaxed text-foreground/80 max-w-2xl"
              >
                I’m Kennedy, a 16-year-old AI Engineer and frontend developer. My work spans from
                cutting-edge computer vision systems to immersive web design. I aim to merge
                intelligence with beauty in every project.
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-2xl p-6 glass border border-foreground/10"
            >
              <h3 className="font-semibold">Core Disciplines</h3>
              <ul className="mt-4 space-y-2 text-sm text-foreground/80">
                <li>• 3D/Visual Design mindset for premium UI polish</li>
                <li>• AI/ML systems: TensorFlow, PyTorch, Computer Vision</li>
                <li>• Frontend craft: Next.js, React, Tailwind CSS</li>
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Projects (landing) */}
        <section id="projects" className="py-24 sm:py-32 border-t border-foreground/10 rounded-2xl">
          <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-4xl sm:text-5xl font-semibold" style={{ fontFamily: "var(--font-heading)" }}>
            Projects
          </motion.h2>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } }} className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Object Detection System", desc: "Real-time multi-object detection powered by deep learning.", tech: ["Python", "TensorFlow", "OpenCV"], link: "https://github.com/kawacukennedy" },
              { title: "Facial Recognition Platform", desc: "Fast, accurate recognition for security and authentication.", tech: ["Python", "dlib", "Flask"], link: "https://github.com/kawacukennedy" },
              { title: "Next-Gen Web UI", desc: "Smooth, responsive interfaces with Apple-inspired aesthetics.", tech: ["Next.js", "React", "Tailwind"], link: "https://github.com/kawacukennedy" },
            ].map((p, i) => (
              <motion.a
                key={p.title}
                href={p.link}
            target="_blank"
                rel="noreferrer noopener"
                onMouseMove={(e) => {
                  const target = e.currentTarget as HTMLElement;
                  const rect = target.getBoundingClientRect();
                  const mx = e.clientX - rect.left;
                  const my = e.clientY - rect.top;
                  target.style.setProperty('--mx', `${mx}px`);
                  target.style.setProperty('--my', `${my}px`);
                }}
                variants={{ hidden: { opacity: 0, y: 18, scale: 0.98 }, show: { opacity: 1, y: 0, scale: 1 } }}
                transition={{ type: "spring", stiffness: 220, damping: 24, delay: i * 0.02 }}
                className="group liquid-card p-5 transition-all duration-300"
              >
                <h3 className="font-semibold text-lg">{p.title}</h3>
                <p className="mt-2 text-foreground/80 text-sm">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 rounded-full border border-foreground/10 bg-foreground/5 group-hover:bg-foreground/10 transition">{t}</span>
                  ))}
                </div>
              </motion.a>
            ))}
          </motion.div>
        </section>

        {/* Skills (landing) */}
        <section id="skills" className="py-24 sm:py-32 border-t border-foreground/10 rounded-2xl">
          <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-4xl sm:text-5xl font-semibold" style={{ fontFamily: "var(--font-heading)" }}>
            Skills
          </motion.h2>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }} className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries({
              "AI/ML": ["TensorFlow", "PyTorch", "Computer Vision", "NLP"],
              Frontend: ["React", "Next.js", "Tailwind CSS"],
              Other: ["UI/UX Design", "Git", "REST APIs"],
            }).map(([cat, items]) => (
              <motion.div
                key={cat}
                variants={{ hidden: { opacity: 0, y: 18, scale: 0.98 }, show: { opacity: 1, y: 0, scale: 1 } }}
                transition={{ type: "spring", stiffness: 220, damping: 24 }}
                className="liquid-card p-5"
                onMouseMove={(e) => {
                  const target = e.currentTarget as HTMLElement;
                  const rect = target.getBoundingClientRect();
                  const mx = e.clientX - rect.left;
                  const my = e.clientY - rect.top;
                  target.style.setProperty('--mx', `${mx}px`);
                  target.style.setProperty('--my', `${my}px`);
                }}
              >
                <h3 className="font-semibold text-lg">{cat}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <li key={item} className="text-sm px-2 py-1 rounded-full border border-foreground/10 bg-foreground/5">{item}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Contact (landing) */}
        <section id="contact" className="py-24 sm:py-32 border-t border-foreground/10 rounded-2xl">
          <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-4xl sm:text-5xl font-semibold" style={{ fontFamily: "var(--font-heading)" }}>
            Let’s Build Something Beautiful
          </motion.h2>
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-10 grid gap-4 max-w-2xl liquid-card p-6"
            onMouseMove={(e) => {
              const target = e.currentTarget as HTMLElement;
              const rect = target.getBoundingClientRect();
              const mx = e.clientX - rect.left;
              const my = e.clientY - rect.top;
              target.style.setProperty('--mx', `${mx}px`);
              target.style.setProperty('--my', `${my}px`);
            }}
          >
            <input name="name" placeholder="Your name" className="rounded-2xl px-4 py-3 bg-background border border-foreground/10" />
            <input type="email" name="email" placeholder="Your email" className="rounded-2xl px-4 py-3 bg-background border border-foreground/10" />
            <textarea name="message" placeholder="Your message" className="rounded-2xl px-4 py-3 bg-background border border-foreground/10 min-h-40" />
            <button type="submit" className="glass rounded-2xl px-6 py-3.5 w-fit text-sm font-medium">Send Message</button>
          </motion.form>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="mt-12">
            <h3 className="font-semibold">Or find me here</h3>
            <ul className="mt-3 flex gap-4">
              {Object.entries({ Instagram: "https://www.instagram.com/kawacu_kennedy/", X: "https://x.com/Arnaud_Kennedy", GitHub: "https://github.com/kawacukennedy" }).map(([name, href]) => (
                <li key={name}><a className="hover:underline" href={href} target="_blank" rel="noreferrer noopener">{name}</a></li>
              ))}
            </ul>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
