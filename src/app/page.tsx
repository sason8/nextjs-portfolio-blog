import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 selection:bg-cyan-500/30">
      {/* Background gradients */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-24">
        {/* Hero Section */}
        <header className="flex flex-col items-start gap-6 mb-32 pt-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50 backdrop-blur-md">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-sm font-medium text-slate-300">Available for work</span>
          </div>
          
          <h1 className="text-6xl sm:text-8xl font-bold tracking-tight text-white mb-4">
            Creative <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
              Developer
            </span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-slate-400 max-w-2xl leading-relaxed">
            I build exceptional and accessible digital experiences for the web. Specialized in modern frontend architecture and full-stack development.
          </p>
        </header>

        {/* Featured Projects */}
        <section className="mb-32">
          <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-4">
            <span className="h-px w-12 bg-slate-700"></span>
            Featured Projects
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Project Card 1 */}
            <div className="group relative rounded-3xl bg-slate-900/50 border border-slate-800 p-8 transition-all hover:bg-slate-800/50 hover:border-slate-700 backdrop-blur-sm">
              <div className="absolute top-8 right-8 text-slate-500 group-hover:text-cyan-400 transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17l9.2-9.2M17 17V7H7"/></svg>
              </div>
              <h3 className="text-2xl font-semibold text-white mb-3">AI Dashboard</h3>
              <p className="text-slate-400 mb-6 line-clamp-3">A modern analytics dashboard using Next.js 14 Server Actions, Tailwind CSS, and Recharts for visualizing complex AI model datasets.</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 text-xs font-medium text-cyan-400 bg-cyan-400/10 rounded-full">Next.js</span>
                <span className="px-3 py-1 text-xs font-medium text-purple-400 bg-purple-400/10 rounded-full">Tailwind</span>
              </div>
            </div>

            {/* Project Card 2 */}
            <div className="group relative rounded-3xl bg-slate-900/50 border border-slate-800 p-8 transition-all hover:bg-slate-800/50 hover:border-slate-700 backdrop-blur-sm">
              <div className="absolute top-8 right-8 text-slate-500 group-hover:text-pink-400 transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17l9.2-9.2M17 17V7H7"/></svg>
              </div>
              <h3 className="text-2xl font-semibold text-white mb-3">FinTech Platform</h3>
              <p className="text-slate-400 mb-6 line-clamp-3">Enterprise banking application featuring real-time transactions, secure auth, and complex state management using React & TypeScript.</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 text-xs font-medium text-pink-400 bg-pink-400/10 rounded-full">TypeScript</span>
                <span className="px-3 py-1 text-xs font-medium text-emerald-400 bg-emerald-400/10 rounded-full">React</span>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-slate-500 py-12 border-t border-slate-800/50">
          <p>© {new Date().getFullYear()} Designed & Built with Next.js 14 and Tailwind CSS.</p>
        </footer>
      </div>
    </main>
  );
}
