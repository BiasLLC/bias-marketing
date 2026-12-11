export function WriterCompatibility() {
  return <section id="compatibility" className="scroll-mt-8 rounded-2xl border border-gray-200 bg-[#f7f9fc] p-6 sm:p-9">
    <p className="text-xs uppercase tracking-widest text-slate-500 mb-3">BIAS Writer 2.0 compatibility</p>
    <h2 className="text-3xl font-semibold tracking-tight">Designed and supported for iPhone and iPad.</h2>
    <div className="mt-7 space-y-7 leading-relaxed">
      <div><h3 className="text-xl font-semibold mb-3">Using BIAS Writer on Mac</h3><p className="text-[var(--bias-gray)]">BIAS Writer runs on Apple silicon Macs as a Designed for iPad app, not a native macOS app. On Mac, the editor doesn’t provide spell check, autocorrect, or automatic capitalization. The Sort menu also closes after each choice. To change both the sort mode and direction, reopen the menu after your first selection. We’re working on it!</p></div>
      <div><h3 className="text-xl font-semibold mb-3">iPhone and iPad</h3><p className="text-[var(--bias-gray)]">Writer uses Apple’s built-in typing assistance and follows your system keyboard settings.</p><p className="mt-3 text-[var(--bias-gray)]">On iPhone, the on-screen keyboard may not automatically capitalize the first letter after a single Return. Tap Shift to capitalize manually.</p></div>
    </div>
  </section>;
}
