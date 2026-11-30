const countries = ["Tanzania", "Japan", "Brazil", "Canada", "Kenya", "India"];

export default function Home() {
  return (
    <main className="min-h-screen px-5 py-8 sm:px-10">
      <nav className="mx-auto flex max-w-6xl items-center justify-between">
        <a href="/" className="text-xl font-bold tracking-tight">🌍 WorldAlbum</a>
        <a href="#join" className="rounded-full border border-white/20 px-4 py-2 text-sm hover:bg-white/10">Join the album</a>
      </nav>

      <section className="mx-auto grid max-w-6xl gap-12 py-20 md:grid-cols-2 md:items-center">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">One World. Millions of Stories.</p>
          <h1 className="text-5xl font-black leading-tight sm:text-6xl">The world, in <span className="text-cyan-300">one album.</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            A shared place for people everywhere to add a photo, celebrate where they come from,
            and become part of a living portrait of our world.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#join" className="rounded-full bg-cyan-300 px-6 py-3 font-bold text-slate-950">Add your photo · $1</a>
            <a href="#explore" className="rounded-full border border-white/20 px-6 py-3 font-semibold">Explore the world</a>
          </div>
          <p className="mt-4 text-xs text-slate-400">A project in its early build stage. Payments and uploads are not active yet.</p>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-400/20 via-blue-500/10 to-fuchsia-500/20 p-5 shadow-2xl">
          <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-6">
            <div className="mb-5 flex items-center justify-between">
              <span className="font-semibold">The global album</span>
              <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">Growing together</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["from-orange-400 to-rose-500","from-cyan-400 to-blue-600","from-violet-400 to-fuchsia-600","from-emerald-400 to-teal-600","from-amber-300 to-orange-500","from-pink-400 to-red-500","from-blue-400 to-indigo-600","from-lime-300 to-green-600","from-sky-300 to-cyan-600"].map((gradient, i) =>
                <div key={i} className={`aspect-square rounded-xl bg-gradient-to-br ${gradient} opacity-90`} />
              )}
            </div>
            <p className="mt-5 text-center text-sm text-slate-400">Every face has a place. Every story belongs.</p>
          </div>
        </div>
      </section>

      <section id="explore" className="mx-auto max-w-6xl border-t border-white/10 py-12">
        <h2 className="text-2xl font-bold">Explore country albums</h2>
        <p className="mt-2 text-slate-400">A few doors into one shared world.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {countries.map(country => <span key={country} className="rounded-full border border-white/15 px-4 py-2 text-sm">{country}</span>)}
        </div>
      </section>

      <section id="join" className="mx-auto max-w-6xl py-12">
        <div className="rounded-3xl border border-cyan-300/20 bg-cyan-300/5 p-8">
          <h2 className="text-2xl font-bold">Your place in the album starts here.</h2>
          <p className="mt-3 max-w-2xl text-slate-300">Photo uploads, accounts, moderation and secure $1 payments will be added in the next build steps.</p>
        </div>
      </section>
      <footer className="mx-auto max-w-6xl border-t border-white/10 py-8 text-sm text-slate-500">© {new Date().getFullYear()} WorldAlbum. One World. Millions of Stories.</footer>
    </main>
  );
}
