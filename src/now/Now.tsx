import { now, updated } from '../data/now'

const updatedText = new Date(`${updated}T00:00:00Z`).toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

const linkClass =
  'text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white transition-colors'

const Now = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <main className="mx-auto max-w-3xl px-6 md:px-8 pt-12 md:pt-20 pb-20">
        <a href="/" className={`text-sm ${linkClass}`}>
          Priyanshu Kumar Sinha
        </a>

        <h1 className="mt-12 md:mt-16 text-3xl md:text-5xl font-bold text-white tracking-tight">Now</h1>
        <p className="mt-4 text-base md:text-lg text-white/70">
          What I am doing these days. Last updated on <time dateTime={updated}>{updatedText}</time>.
        </p>

        <div className="mt-12 md:mt-16">
          {now.map(({ label, title, text, link, progress }) => (
            <section
              key={label}
              className="grid gap-2 md:grid-cols-[8rem_1fr] md:gap-8 border-t border-white/10 py-8 md:py-10"
            >
              <p className="text-sm md:text-base md:leading-7 text-white/60">{label}</p>
              <div>
                <h2 className="text-lg md:text-xl font-semibold text-white">{title}</h2>
                <p className="mt-2 text-base leading-relaxed text-white/70">{text}</p>
                {progress && (
                  <div className="mt-5">
                    <div aria-hidden="true" className="h-1 rounded-full bg-white/10">
                      <div
                        className="h-1 rounded-full bg-white/80"
                        style={{ width: `${(progress.done / progress.total) * 100}%` }}
                      />
                    </div>
                    <p className="mt-2 text-sm text-white/60">
                      {progress.done} of {progress.total} done
                    </p>
                  </div>
                )}
                {link && (
                  <a href={link.href} className={`mt-4 inline-block text-sm ${linkClass}`}>
                    {link.label}
                  </a>
                )}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  )
}

export default Now
