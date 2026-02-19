
export default function Home() {
  return (
    <main className="min-h-screen">
      {/* HERO */}
      <section className="px-6 py-16 md:py-24 max-w-5xl mx-auto">
        <p className="text-sm uppercase tracking-wider opacity-70">
          Keynote Speaker • Leadership Under Extreme Uncertainty
        </p>
        <h1 className="mt-4 text-4xl md:text-6xl font-semibold leading-tight">
          Leading When Everything Is On The Line.
        </h1>
        <p className="mt-6 text-lg md:text-xl max-w-2xl opacity-90">
          23-year U.S. Air Force Special Operations leader and Rescue Chief.
          I help executive teams make decisive choices, build trust, and execute
          under pressure—when clarity is absent and stakes are high.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <a
            href="#reel"
            className="inline-flex items-center justify-center rounded-xl px-5 py-3 font-medium border"
          >
            Watch Keynote Clip
          </a>
          <a
            href="#book"
            className="inline-flex items-center justify-center rounded-xl px-5 py-3 font-medium bg-black text-white"
          >
            Book Derek
          </a>
        </div>
      </section>

      {/* REEL */}
      <section id="reel" className="px-6 pb-16 max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold">Speaker Reel</h2>
        <p className="mt-3 opacity-80 max-w-2xl">
          A 90-second overview of Derek’s stage style and message.
        </p>

        <div className="mt-6 aspect-video w-full overflow-hidden rounded-2xl border">
          {/* Replace the src with your YouTube/Vimeo embed */}
          <iframe
            className="h-full w-full"
            src="https://www.youtube.com/embed/VIDEO_ID_HERE"
            title="Keynote Speaker Reel"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>

      {/* TOPICS */}
      <section className="px-6 pb-16 max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold">Keynote Topics</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Leading Under Extreme Uncertainty",
              desc: "Decision-making frameworks for high-stakes moments when information is incomplete and timelines compress.",
            },
            {
              title: "The Rescue Mindset",
              desc: "How elite teams build trust, accountability, and execution standards that hold under pressure.",
            },
            {
              title: "Calm in the Chaos",
              desc: "Mental performance tools for leaders who must stay composed and effective in volatile conditions.",
            },
          ].map((t) => (
            <div key={t.title} className="rounded-2xl border p-6">
              <h3 className="font-semibold text-lg">{t.title}</h3>
              <p className="mt-3 opacity-80">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="px-6 pb-16 max-w-5xl mx-auto">
        <div className="rounded-2xl border p-8">
          <h2 className="text-2xl md:text-3xl font-semibold">About Derek</h2>
          <p className="mt-4 opacity-90 max-w-3xl">
            Derek Anderson served 23 years in U.S. Air Force Special Operations,
            culminating as a Chief Master Sergeant and Rescue Chief. His work in
            complex, high-risk environments shaped a leadership philosophy built
            on clarity, disciplined execution, and trust—especially when the
            situation is uncertain.
          </p>
        </div>
      </section>

      {/* BOOKING */}
      <section id="book" className="px-6 pb-24 max-w-5xl mx-auto">
        <div className="rounded-2xl border p-8">
          <h2 className="text-2xl md:text-3xl font-semibold">
            Booking & Inquiries
          </h2>
          <p className="mt-4 opacity-80 max-w-2xl">
            For keynote availability, fees, and event details, send a message below.
          </p>

          {/* NETLIFY FORM */}
          <form
            name="booking"
            method="POST"
            data-netlify="true"
            className="mt-8 grid gap-4 max-w-xl"
          >
            <input type="hidden" name="form-name" value="booking" />
            <input
              name="name"
              placeholder="Your name"
              className="rounded-xl border px-4 py-3"
              required
            />
            <input
              name="email"
              type="email"
              placeholder="Email"
              className="rounded-xl border px-4 py-3"
              required
            />
            <input
              name="company"
              placeholder="Company / Organization"
              className="rounded-xl border px-4 py-3"
            />
            <textarea
              name="message"
              placeholder="Tell me about your event (date, location, audience size, goals)"
              className="rounded-xl border px-4 py-3 min-h-[140px]"
              required
            />
            <button
              type="submit"
              className="rounded-xl px-5 py-3 font-medium bg-black text-white"
            >
              Send Inquiry
            </button>
          </form>

          <p className="mt-4 text-sm opacity-60">
            Note: Netlify will capture submissions automatically under the Forms tab.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-10 border-t">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <p className="opacity-70">© {new Date().getFullYear()} Derek Anderson</p>
          <p className="opacity-70">Leadership • Uncertainty • Execution</p>
        </div>
      </footer>
    </main>
  );
}
