export default function Footer() {
  return (
    <footer className="mt-24 border-t border-foreground/10">
      <div className="mx-auto max-w-6xl px-4 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-foreground/60 opacity-0 translate-y-2 animate-[fadeInMove_.6s_ease-out_.2s_forwards]">
        <p>&copy; {new Date().getFullYear()} Kennedy. All rights reserved.</p>
        <nav className="flex items-center gap-4">
          <a className="hover:opacity-80 transition" href="#projects">Projects</a>
          <a className="hover:opacity-80 transition" href="#skills">Skills</a>
          <a className="hover:opacity-80 transition" href="#contact">Contact</a>
        </nav>
      </div>
    </footer>
  );
}


