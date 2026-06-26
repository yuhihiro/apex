import { ceoProfiles } from '@/utils/content'

const leadershipCards = [
  {
    ...ceoProfiles[1],
    featured: false,
  },
  {
    ...ceoProfiles[0],
    featured: true,
  },
  {
    ...ceoProfiles[2],
    featured: false,
  },
]

export default function LeadershipSection() {
  return (
    <section className="px-4 py-8 sm:px-6 lg:px-10 lg:py-14">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="p-2 sm:p-3 lg:p-0" data-reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-4">
              <div
                id="lideranca"
                className="inline-flex items-center gap-3 rounded-full border border-[rgba(255,214,10,0.12)] bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-[var(--color-accent)]"
              >
                Lideranca ApexData
              </div>

              <h2 className="max-w-3xl font-display text-3xl leading-[0.96] text-white sm:text-4xl lg:text-[3.3rem]">
                Os 3 CEOs que conectam estrategia, experiencia e tecnologia.
              </h2>

              <p className="max-w-2xl text-sm leading-7 text-white/60 sm:text-base">
                Uma lideranca complementar, com foco em produto, interface e base tecnica para
                construir solucoes modernas com mais consistencia, clareza e performance.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {leadershipCards.map((profile) => (
              <article
                key={profile.name}
                className={`group relative overflow-hidden border-t border-[rgba(255,214,10,0.12)] pt-6 ${
                  profile.featured ? 'lg:-translate-y-3' : ''
                }`}
              >
                <div className="absolute -left-3 top-2 font-display text-[5.5rem] leading-none text-white/[0.04] sm:text-[7rem]">
                  {profile.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')
                    .slice(0, 2)}
                </div>

                <div className="relative space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <p className="text-[11px] uppercase tracking-[0.26em] text-[var(--color-accent-soft)]">
                        {profile.role}
                      </p>
                      <h3 className="font-display text-[2.1rem] leading-none text-white sm:text-[2.4rem]">
                        {profile.name}
                      </h3>
                    </div>

                    {profile.featured && (
                      <div className="rounded-full border border-[rgba(255,214,10,0.16)] bg-[rgba(255,214,10,0.06)] px-3 py-2 text-[11px] uppercase tracking-[0.22em] text-[var(--color-accent-soft)]">
                        Destaque
                      </div>
                    )}
                  </div>

                  <p className="max-w-sm border-l border-[rgba(255,214,10,0.18)] pl-4 text-sm leading-7 text-white/78">
                    {profile.highlight}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {profile.specialties.map((specialty) => (
                      <span
                        key={specialty}
                        className="rounded-full border border-[rgba(255,214,10,0.12)] px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent-soft)]"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>

                  <p className="max-w-md text-sm leading-8 text-white/58">{profile.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
