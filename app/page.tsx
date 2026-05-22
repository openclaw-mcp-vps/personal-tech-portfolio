export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-semibold bg-[#161b22] border border-[#30363d] text-[#58a6ff] uppercase tracking-widest">
          For Developers &amp; Engineers
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white leading-tight mb-6">
          Showcase Your Tech Projects{" "}
          <span className="text-[#58a6ff]">Professionally</span>
        </h1>
        <p className="text-lg sm:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          DevFolio is a portfolio builder built for technical depth. Write markdown project stories, pick premium themes, and impress recruiters or clients — all in one place.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="inline-block px-8 py-4 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-lg hover:bg-[#79b8ff] transition-colors"
          >
            Get Started — $15/mo
          </a>
          <a
            href="#faq"
            className="inline-block px-8 py-4 rounded-lg border border-[#30363d] text-[#c9d1d9] font-semibold text-lg hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: "✦", title: "Visual Project Editor", desc: "Drag-and-drop builder with live preview. No code needed to create stunning project pages." },
            { icon: "✦", title: "Markdown Writeups", desc: "Write deep technical stories with full markdown support, code blocks, and syntax highlighting." },
            { icon: "✦", title: "Premium Themes", desc: "Choose from curated developer-focused themes. Unlock more with a Pro subscription." }
          ].map((f) => (
            <div key={f.title} className="p-5 rounded-xl bg-[#161b22] border border-[#30363d]">
              <div className="text-[#58a6ff] text-xl mb-2">{f.icon}</div>
              <h3 className="font-bold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="rounded-2xl border-2 border-[#58a6ff] bg-[#161b22] p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-bold bg-[#58a6ff]/10 text-[#58a6ff] uppercase tracking-widest">Pro</span>
          <div className="text-5xl font-extrabold text-white mb-1">$15<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] mb-6">Everything you need to stand out</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited projects",
              "All premium themes",
              "Custom domain support",
              "Markdown + code highlighting",
              "Analytics dashboard",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full py-4 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-lg hover:bg-[#79b8ff] transition-colors"
          >
            Start Building Now
          </a>
          <p className="mt-3 text-xs text-[#8b949e]">Cancel anytime. No hidden fees.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "Who is DevFolio for?",
              a: "Developers, engineers, tech hobbyists, and job seekers who want to showcase personal projects with technical depth — not just a list of links."
            },
            {
              q: "Can I use my own domain?",
              a: "Yes. Pro subscribers can connect a custom domain to their portfolio with a simple DNS setup. We provide step-by-step instructions."
            },
            {
              q: "What happens if I cancel?",
              a: "Your portfolio stays live in read-only mode for 30 days after cancellation. You can export all your data at any time."
            }
          ].map((item) => (
            <div key={item.q} className="p-5 rounded-xl bg-[#161b22] border border-[#30363d]">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} DevFolio. Built for developers, by developers.
      </footer>
    </main>
  );
}
