import { ArrowRight, MessageSquareQuote } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { processSteps, testimonials } from '@/utils/content'

export default function JourneySection() {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-20 xl:px-10">
      <div className="mx-auto max-w-[96rem] space-y-8">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <div className="space-y-5" data-reveal>
            <p
              id="processo"
              className="text-xs uppercase tracking-[0.28em] text-[var(--color-accent)]"
            >
              Processo Apex
            </p>
            <h2 className="max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl lg:text-[4.1rem]">
              Um fluxo claro para transformar demanda em entrega forte.
            </h2>
          </div>

          <p className="max-w-3xl text-sm leading-8 text-white/72 sm:text-base" data-reveal>
            Organizamos cada projeto em etapas simples de entender e objetivas de executar. Isso
            reduz retrabalho, melhora alinhamento e sustenta uma experiencia mais consistente do
            inicio ate a publicacao.
          </p>
        </div>

        <Accordion type="single" collapsible defaultValue={processSteps[0].index} data-reveal>
          <div className="grid gap-4 lg:grid-cols-3">
            {processSteps.map((step) => (
              <AccordionItem key={step.index} value={step.index}>
                <AccordionTrigger className="items-start">
                  <div>
                    <p className="text-5xl font-semibold tracking-[-0.05em] text-[var(--color-accent-soft)]">
                      {step.index}
                    </p>
                    <h3 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-white">{step.title}</h3>
                  </div>
                </AccordionTrigger>
                <AccordionContent>{step.description}</AccordionContent>
              </AccordionItem>
            ))}
          </div>
        </Accordion>

        <div className="grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
          <Card className="panel-card" data-reveal>
            <CardContent className="p-6 sm:p-8">
              <div className="flex items-center gap-3 text-[var(--color-accent)]">
                <MessageSquareQuote size={18} />
                <p className="text-xs uppercase tracking-[0.28em]">Percepcao sobre a entrega</p>
              </div>

              <div className="mt-6 space-y-4">
                {testimonials.map((testimonial) => (
                  <Card key={testimonial.name} className="rounded-[28px] border-white/12 bg-white/[0.05] shadow-none">
                    <CardContent className="p-5">
                      <p className="text-sm leading-7 text-white/78">"{testimonial.quote}"</p>
                      <div className="mt-5">
                        <p className="text-2xl font-semibold tracking-[-0.03em] text-white">{testimonial.name}</p>
                        <p className="text-xs uppercase tracking-[0.24em] text-white/52">
                          {testimonial.role}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card
            id="contato"
            className="rounded-[38px] border-[rgba(255,214,10,0.18)] bg-[linear-gradient(160deg,rgba(255,214,10,0.2),rgba(21,29,44,0.96)_36%,rgba(17,26,39,0.92))] shadow-[0_24px_80px_rgba(0,0,0,0.28)]"
            data-reveal
          >
            <CardContent className="p-6 sm:p-8 lg:p-10">
              <Badge variant="glow" className="w-fit">
                Vamos construir o seu proximo projeto
              </Badge>
              <h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl lg:text-[4rem]">
                Sua empresa pode parecer mais forte, mais moderna e mais confiavel online.
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-8 text-white/82 sm:text-base">
                Se voce precisa de um site institucional, sistema interno ou uma pagina com mais
                presenca visual, a ApexCode Solution pode desenhar e implementar uma entrega com
                qualidade de apresentacao e estrutura tecnica de verdade.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button asChild>
                  <a href="mailto:hello@apexcodesolution.dev">
                    Solicitar proposta
                    <ArrowRight size={16} />
                  </a>
                </Button>
                <Button asChild variant="secondary">
                  <a href="#inicio">Voltar ao topo</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
