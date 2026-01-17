import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500/30">
      {/* Navigation Simple */}
      <nav className="fixed top-0 w-full border-b border-white/5 bg-slate-950/80 backdrop-blur-md z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold text-xl tracking-tighter text-white">Mamedynska</span>
          <div className="flex gap-8 text-sm font-medium">
            <a href="#projets" className="hover:text-indigo-400 transition-colors">Projects</a>
            <a href="#cv" className="hover:text-indigo-400 transition-colors">My CV</a>
            <a href="#contact" className="hover:text-indigo-400 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pt-32 pb-20">
        {/* Section Hero */}
        <section className="py-20 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
            Developer <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Backend</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed mb-10">
            Passionate about creating performant and scalable web applications. 
            I transform complex ideas into simple and elegant digital solutions.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#projets" className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-semibold transition-all shadow-lg shadow-indigo-500/20">
              See my projects
            </a>
            <a href="/cv.pdf" download className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-full font-semibold transition-all">
              Download my CV
            </a>
          </div>
        </section>

        {/* Section Projets */}
        <section id="projets" className="py-20">
          <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-4">
            <span className="h-px flex-1 bg-white/10"></span>
            My Projects
            <span className="h-px flex-1 bg-white/10"></span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Project card template */}
            
              <div key={0} className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300">
                <div className="h-48 bg-slate-800 relative overflow-hidden">
                   {/* Replace with a real screenshot */}
                   <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-transparent group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">Netflix Extension</h3>
                  <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                    Brief project description: technologies used (React, Next.js), 
                    challenges faced, and impact of the solution.
                  </p>
                  <div className="flex gap-3">
                    <span className="px-2 py-1 text-xs bg-indigo-500/10 text-indigo-400 rounded border border-indigo-500/20">Next.js</span>
                    <span className="px-2 py-1 text-xs bg-cyan-500/10 text-cyan-400 rounded border border-cyan-500/20">Tailwind</span>
                  </div>
                </div>
              </div>
          </div>
        </section>

        {/* Section CV / Parcours */}
        <section id="cv" className="py-20 bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-white mb-6">My Journey</h2>
            <div className="space-y-8">
              <div className="border-l-2 border-indigo-500 pl-6 relative">
                <div className="absolute w-3 h-3 bg-indigo-500 rounded-full -left-[7px] top-2 shadow-[0_0_10px_indigo]" />
                <h4 className="font-bold text-white uppercase tracking-wider text-sm">2023 - Present</h4>
                <p className="text-lg font-semibold">Freelance Developer</p>
                <p className="text-slate-400">Supporting startups in developing their MVPs.</p>
              </div>
              <div className="border-l-2 border-white/10 pl-6 relative text-slate-500">
                <h4 className="uppercase tracking-wider text-sm font-bold">2021 - 2023</h4>
                <p className="text-lg font-semibold text-slate-300">Master's in Computer Science</p>
                <p>Specialization in Web & Cloud Development.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="border-t border-white/5 py-12 bg-slate-950">
        <div className="max-w-5xl mx-auto px-6 text-center text-slate-500 text-sm">
          <p className="mb-4 text-white">Ready to collaborate on your next project?</p>
          <div className="flex justify-center gap-6 mb-8 text-white">
            {/* <a href="#" className="hover:text-indigo-400">GitHub</a> */}
            <a href="https://www.linkedin.com/in/maxime-medynska-80645b174/" className="hover:text-indigo-400">LinkedIn</a>
            <a href="mailto:m.medynska+6te@outlook.fr" className="hover:text-indigo-400">Email</a>
          </div>
          <p>© {new Date().getFullYear()} - Created with Next.js 15 & Tailwind 4</p>
        </div>
      </footer>
    </div>
  );
}