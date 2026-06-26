export default function SiteFooter() {
  return (
    <footer className="border-t border-[rgba(255,214,10,0.08)] px-4 py-12 sm:px-6 lg:px-8 xl:px-10" data-reveal>
      <div className="mx-auto flex max-w-[96rem] flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-4">
          <p className="font-display text-2xl uppercase tracking-[0.3em] text-white sm:text-3xl">
            ApexCode Solution
          </p>
          <p className="max-w-2xl text-sm leading-8 text-white/55 sm:text-base">
            Empresa de programacao focada em sites institucionais, sistemas sob medida e
            interfaces digitais com apresentacao premium, leitura clara e estrutura moderna.
          </p>
        </div>

        <div className="space-y-2 text-sm text-white/55 lg:text-right">
          <p>hello@apexcodesolution.dev</p>
          <p>React / Tailwind / GSAP / Sistemas sob medida</p>
          <p>2026 ApexCode Solution. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
