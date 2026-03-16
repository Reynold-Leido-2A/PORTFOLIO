function App() {
  const projects = [
    {
      title: 'TriGo System',
      description: 'GIS web-based ride sharing system for commuters and drivers.',
      image: 'https://images.unsplash.com/photo-1483058712412-4245e9b90334?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Pharmacy Sales System',
      description: 'Inventory and prescription sales management system.',
      image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Network Configuration',
      description: 'Network setup and configuration project with Cisco tools.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    },
  ];

  const skills = [
    { name: 'PHP', detail: 'Backend development' },
    { name: 'HTML', detail: 'Web structure' },
    { name: 'CSS', detail: 'Styling and layout' },
    { name: 'JavaScript', detail: 'Interactivity' },
  ];

  const reflections = [
    {
      q: 'What technologies did you use and why?',
      a: "I used HTML, CSS, and JavaScript for this portfolio to build a clean responsive frontend and show my skills.",
    },
    {
      q: 'Which parts were easiest?',
      a: 'Designing page sections and writing content were the easiest. I enjoyed structuring everything clearly.',
    },
    {
      q: 'Which parts were most challenging?',
      a: 'Making responsive designs and keeping consistent spacing across sections was challenging.',
    },
    {
      q: 'Technologies you want to learn?',
      a: 'I want to learn React, Node.js, databases, and eventually game dev and AI.'
    },
    {
      q: 'What apps do you want to build?',
      a: 'I want to build helpful web apps, games, and products that solve real problems.'
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-20 bg-slate-900/95 backdrop-blur border-b border-slate-700/60">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8">
          <div className="text-2xl font-bold text-sky-400">Leido</div>
          <div className="hidden gap-6 text-slate-300 md:flex">
            <a href="#home" className="hover:text-sky-300">Home</a>
            <a href="#about" className="hover:text-sky-300">About</a>
            <a href="#projects" className="hover:text-sky-300">Projects</a>
            <a href="#skills" className="hover:text-sky-300">Skills</a>
            <a href="#reflection" className="hover:text-sky-300">Reflection</a>
            <a href="#contact" className="hover:text-sky-300">Contact</a>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl p-4 md:p-8">
        <section id="home" className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] items-center bg-gradient-to-br from-slate-900 to-slate-800/80 rounded-3xl p-6 md:p-10 shadow-soft border border-slate-700/50">
          <div>
            <p className="text-sky-300 font-semibold uppercase tracking-[0.24em] text-xs">Student Developer</p>
            <h1 className="mt-3 text-4xl font-extrabold text-white md:text-5xl">I&apos;m Leido, A Student Developer</h1>
            <p className="mt-4 text-slate-200 leading-relaxed">I build web applications and learning projects while improving my skills in modern frontend and backend technologies.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-full bg-sky-500 px-5 py-2.5 font-semibold text-slate-900 hover:bg-sky-400 transition">Contact</a>
              <a href="#projects" className="rounded-full border border-slate-400 px-5 py-2.5 text-slate-200 hover:border-sky-300 hover:text-sky-300 transition">My Projects</a>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="h-64 w-64 rounded-full bg-gradient-to-br from-sky-500 to-indigo-700 p-2 shadow-xl">
              <div className="h-full w-full rounded-full bg-slate-800 flex items-center justify-center text-slate-200">Profile</div>
            </div>
          </div>
        </section>

        <section id="about" className="mt-10 rounded-3xl bg-slate-900/70 border border-slate-700 p-6 md:p-8">
          <h2 className="text-3xl font-bold text-sky-300">About Me</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-slate-800 p-5 border border-slate-700 shadow-md">
              <h3 className="text-sky-300 text-xl font-semibold">Who I Am</h3>
              <p className="mt-2 text-slate-200">I&apos;m a 3rd year IT student eager to learn web development and build practical projects that solve problems.</p>
            </div>
            <div className="rounded-2xl bg-slate-800 p-5 border border-slate-700 shadow-md">
              <h3 className="text-sky-300 text-xl font-semibold">My Goals</h3>
              <p className="mt-2 text-slate-200">I am working toward becoming a skilled developer and architect who can ship reliable, user-friendly apps.</p>
            </div>
          </div>
        </section>

        <section id="skills" className="mt-10 rounded-3xl bg-slate-900/70 border border-slate-700 p-6 md:p-8">
          <h2 className="text-3xl font-bold text-sky-300">My Skills</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((skill) => (
              <div key={skill.name} className="rounded-2xl bg-slate-800 p-4 text-center border border-slate-700 shadow-md">
                <div className="mx-auto mb-3 h-20 w-20 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center font-bold text-slate-900">{skill.name}</div>
                <p className="text-slate-200">{skill.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="mt-10">
          <h2 className="text-3xl font-bold text-sky-300">Projects</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {projects.map((project) => (
              <article key={project.title} className="rounded-2xl bg-slate-800 border border-slate-700 shadow-md overflow-hidden">
                <div className="h-40 w-full bg-cover bg-center" style={{ backgroundImage: `url(${project.image})` }}></div>
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-sky-300">{project.title}</h3>
                  <p className="mt-2 text-slate-200">{project.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="reflection" className="mt-10 rounded-3xl bg-slate-900/70 border border-slate-700 p-6 md:p-8">
          <h2 className="text-3xl font-bold text-sky-300">Reflection</h2>
          <div className="mt-6 space-y-3">
            {reflections.map((item) => (
              <div key={item.q} className="rounded-xl border border-slate-700 bg-slate-800 p-4">
                <h3 className="font-semibold text-sky-300">{item.q}</h3>
                <p className="mt-2 text-slate-200">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="mt-10 rounded-3xl bg-slate-900/70 border border-slate-700 p-6 md:p-8">
          <h2 className="text-3xl font-bold text-sky-300">Get In Touch</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl bg-slate-800 p-4 border border-slate-700">
              <p className="font-semibold text-sky-300">Email</p>
              <a href="mailto:reynoldleido23@gmail.com" className="block text-slate-200 hover:text-sky-300">reynoldleido23@gmail.com</a>
              <a href="mailto:reynoldborja@gmail.com" className="block text-slate-200 hover:text-sky-300">reynoldborja@gmail.com</a>
            </div>
            <div className="rounded-xl bg-slate-800 p-4 border border-slate-700">
              <p className="font-semibold text-sky-300">Phone</p>
              <a href="tel:09937036083" className="block text-slate-200 hover:text-sky-300">09937036083</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
