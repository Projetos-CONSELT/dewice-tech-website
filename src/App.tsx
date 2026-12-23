import { useEffect, useState, type ReactNode } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { BlueToWhiteDivider } from './components/BlueToWhiteDivider'
import { Contact } from './components/Contact'
import painelFuturistaImg from './assets/painel-futurista.jpg'

const whatsappUrl =
  'https://wa.me/553432295277?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20um%20especialista%20da%20Dewice%20Tech.'

const servicosData = [
  {
    titulo: 'Automação e Integração de Linhas de Produção',
    descricao:
      'Integração de máquinas e processos para tornar o fluxo produtivo mais eficiente, confiável e simples de acompanhar.',
    icon: 'gear',
    objetivo: 'Conectar etapas da produção e automatizar operações repetitivas.',
    beneficio: 'Mais padronização, visibilidade e eficiência no processo.',
  },
  {
    titulo: 'Projetos e Programação de PLC (CLP)',
    descricao:
      'Desenvolvimento e atualização de lógica de controle para equipamentos e processos industriais.',
    icon: 'chip',
    objetivo: 'Controlar máquinas com lógica documentada e adequada à operação.',
    beneficio: 'Operação mais previsível e manutenção facilitada.',
  },
  {
    titulo: 'Redes Industriais',
    descricao:
      'Implantação e diagnóstico de redes Profinet, Ethernet/IP e Modbus para comunicação industrial.',
    icon: 'network',
    objetivo: 'Estabelecer comunicação confiável entre controladores, sensores e sistemas.',
    beneficio: 'Diagnóstico mais ágil e melhor disponibilidade de dados.',
  },
  {
    titulo: 'Sistemas Supervisórios (ISA-101)',
    descricao:
      'Interfaces SCADA e IHM organizadas para facilitar a leitura de estados, alarmes e tendências.',
    icon: 'chart',
    objetivo: 'Apresentar informações de processo com clareza para os operadores.',
    beneficio: 'Tomada de decisão mais rápida e operação mais intuitiva.',
  },
  {
    titulo: 'IoT e Indústria 4.0',
    descricao:
      'Sensoriamento e telemetria para reunir dados de produção e apoiar indicadores em tempo real.',
    icon: 'sensor',
    objetivo: 'Coletar dados úteis de máquinas e processos industriais.',
    beneficio: 'Acompanhamento de indicadores e identificação de oportunidades de melhoria.',
  },
]

function App() {
  const [selectedService, setSelectedService] = useState<
    (typeof servicosData)[number] | null
  >(null)

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            currentObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    revealItems.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!selectedService) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedService(null)
    }

    document.addEventListener('keydown', closeOnEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = ''
    }
  }, [selectedService])

  return (
    <div
      className="min-h-screen flex flex-col bg-white selection:bg-[#A00000] selection:text-white font-sans"
    >
      <Header />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 sm:pb-24">
        <section
          id="home"
          data-reveal
          className="grid grid-cols-1 items-center gap-9 pb-16 pt-6 sm:gap-12 sm:pb-20 lg:grid-cols-[1fr_1.12fr] lg:gap-16"
        >
          <div className="py-2 sm:py-8">
            <p className="mb-4 text-sm font-extrabold uppercase tracking-[0.16em] text-[#A00000]">
              Automação industrial · Uberlândia/MG
            </p>
            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight text-[#10234F] sm:text-5xl lg:text-[58px]">
              Tecnologia que move a indústria com{' '}
              <span className="text-[#A00000]">eficiência</span> e{' '}
              <span className="text-[#A00000]">confiança</span>.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Há 15 anos desenvolvendo soluções de automação e integração para
              processos industriais.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#A00000] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-900/15 transition hover:-translate-y-0.5 hover:bg-[#820000]"
              >
                Fale com um especialista
              </a>
              <a
                href="#servicos"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#001A5C]/30 px-6 py-3 text-sm font-bold text-[#001A5C] transition hover:-translate-y-0.5 hover:border-[#001A5C] hover:bg-[#001A5C]/5"
              >
                Conheça nossos serviços
              </a>
            </div>
          </div>
          <div className="h-72 overflow-hidden rounded-3xl shadow-2xl shadow-[#001A5C]/20 sm:h-[390px] lg:h-[460px]">
            <img
              src={painelFuturistaImg}
              alt="Painel tecnológico representando as soluções de automação industrial"
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
          </div>
        </section>

        <section
          aria-label="Dewice Tech em números"
          data-reveal
          className="mb-16 grid grid-cols-1 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6 py-2 shadow-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-3"
        >
          {[
            ['15 anos', 'de experiência industrial'],
            ['Profinet · Ethernet/IP · Modbus', 'redes e protocolos'],
            ['Uberlândia/MG', 'atendimento e engenharia'],
          ].map(([value, label]) => (
            <div key={label} className="px-3 py-5 text-center sm:px-5 sm:py-6">
              <p className="text-lg font-extrabold text-[#001A5C] sm:text-xl">
                {value}
              </p>
              <p className="mt-1 text-sm text-slate-600">{label}</p>
            </div>
          ))}
        </section>

        <BlueToWhiteDivider inverted />

        <section
          id="quem-somos"
          data-reveal
          className="relative left-1/2 w-screen -translate-x-1/2 bg-[#0C204F] py-16 text-white sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-2 text-sm font-extrabold uppercase tracking-wide text-[#F06A83]">
              Nosso legado
            </p>
            <h2 className="mb-8 text-3xl font-extrabold uppercase tracking-tight sm:mb-10 sm:text-4xl">
              Quem somos
            </h2>
            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[0.9fr_2.1fr]">
              <div className="relative min-h-64 overflow-hidden rounded-2xl shadow-xl sm:min-h-80 lg:min-h-full">
                <img
                  src={painelFuturistaImg}
                  alt="Painel industrial desenvolvido para automação de processos"
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001A5C]/90 via-[#001A5C]/15 to-transparent" />
                <p className="absolute bottom-5 left-5 right-5 text-lg font-bold text-white sm:text-xl">
                  Engenharia aplicada a processos que não podem parar.
                </p>
              </div>
              <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
              <article className="flex h-full flex-col rounded-2xl bg-white p-6 text-[#10234F] sm:p-7">
                <div className="mb-4 flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-100 text-sm font-extrabold text-[#B51F3B]">
                    01
                  </span>
                  <h3 className="text-xl font-extrabold uppercase">Missão</h3>
                </div>
                <p className="text-base leading-relaxed text-slate-600">
                  Prover nossos clientes com soluções inovadoras e tecnológicas,
                  que agregam valor aos seus processos e produtos.
                </p>
                <ul className="mt-3 space-y-2 text-base text-slate-600">
                  {[
                    'Qualidade',
                    'Produtividade',
                    'Eficiência',
                    'Competitividade',
                    'Meio Ambiente',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#B51F3B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="flex h-full flex-col rounded-2xl bg-white p-6 text-[#10234F] sm:p-7">
                <div className="mb-4 flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-100 text-sm font-extrabold text-[#B51F3B]">
                    02
                  </span>
                  <h3 className="text-xl font-extrabold uppercase">Visão</h3>
                </div>
                <p className="text-lg font-bold leading-relaxed">
                  Ser referência em automação industrial, construindo relações
                  duradouras e soluções que acompanham a evolução da indústria.
                </p>
                <p className="mt-auto pt-6 text-sm font-extrabold uppercase text-[#B51F3B]">
                  Foco na Indústria 4.0
                </p>
              </article>

              <article className="flex h-full flex-col rounded-2xl bg-white p-6 text-[#10234F] sm:p-7">
                <div className="mb-4 flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-100 text-sm font-extrabold text-[#B51F3B]">
                    03
                  </span>
                  <h3 className="text-xl font-extrabold uppercase">Valores</h3>
                </div>
                <ul className="space-y-2 text-base text-slate-600">
                  {[
                    'Inovação',
                    'Confiança e respeito',
                    'Ética',
                    'Qualidade e Pontualidade',
                    'Responsabilidade Social',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#B51F3B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
              </div>
            </div>
          </div>
        </section>

        <BlueToWhiteDivider />

        <section id="servicos" data-reveal className="py-16 sm:py-24">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
            <span className="inline-block text-sm font-extrabold tracking-wide text-[#A00000] uppercase">
              Áreas de Atuação
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#10234F] tracking-tight">
              NOSSOS SERVIÇOS
            </h2>
            <p className="text-base sm:text-lg text-slate-500 font-normal max-w-5xl mx-auto pt-2">
              Com especialidade em tecnologia industrial, automatizamos e
              integramos processos por meio de soluções projetadas para cada
              operação.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {servicosData.map((servico) => (
              <article
                key={servico.titulo}
                className="service-card flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#001A5C]/[0.07] text-[#001A5C]">
                  <ServiceIcon name={servico.icon} />
                </div>
                <h3 className="mb-3 text-lg font-extrabold leading-snug text-[#10234F]">
                  {servico.titulo}
                </h3>
                <p className="text-[15px] leading-relaxed text-slate-700 sm:text-base">
                  {servico.descricao}
                </p>
                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedService(servico)}
                    className="rounded-lg border border-[#001A5C]/25 px-4 py-2.5 text-sm font-bold text-[#001A5C] transition hover:border-[#001A5C] hover:bg-[#001A5C]/5"
                  >
                    Saiba Mais
                  </button>
                  <a
                    href={`${whatsappUrl}%20Tenho%20interesse%20em%20${encodeURIComponent(servico.titulo)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-[#A00000] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#820000]"
                  >
                    WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <BlueToWhiteDivider inverted />

        <section
          id="case-de-sucesso"
          data-reveal
          className="relative left-1/2 w-screen -translate-x-1/2 bg-[#0C204F] py-16 text-white sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 space-y-2">
              <p className="text-sm font-extrabold uppercase tracking-wide text-[#F06A83]">
                Portfólio & Resultados
              </p>
              <h2 className="text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
                Projetos em foco
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Cada projeto tem metas e indicadores próprios. Abaixo, exemplos
                de frentes de trabalho — resultados quantitativos dependem de
                dados validados de cada cliente.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  title: 'Integração de linhas',
                  issue: 'Equipamentos e etapas produtivas com comunicação fragmentada.',
                  solution: 'Integração de controladores e padronização da troca de dados.',
                  metric: 'Indicador: disponibilidade da linha',
                },
                {
                  title: 'Redes industriais',
                  issue: 'Necessidade de diagnóstico e maior confiabilidade na comunicação.',
                  solution: 'Análise e estruturação de redes industriais adequadas ao processo.',
                  metric: 'Indicador: falhas de comunicação',
                },
                {
                  title: 'Supervisão de processos',
                  issue: 'Dificuldade para visualizar estados, alarmes e tendências.',
                  solution: 'Supervisório com informações organizadas para a operação.',
                  metric: 'Indicador: tempo de resposta operacional',
                },
              ].map((item) => (
                <article key={item.title} className="overflow-hidden rounded-2xl bg-white text-[#10234F] shadow-xl">
                  <img
                    src={painelFuturistaImg}
                    alt={`Painel industrial relacionado a ${item.title.toLowerCase()}`}
                    className="h-44 w-full object-cover"
                    loading="lazy"
                  />
                  <div className="p-6">
                    <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-[#A00000]">
                      Exemplo de aplicação
                    </p>
                    <h3 className="mb-4 text-xl font-extrabold">{item.title}</h3>
                    <dl className="space-y-3 text-sm leading-relaxed text-slate-700">
                      <div><dt className="font-bold text-[#10234F]">Desafio</dt><dd>{item.issue}</dd></div>
                      <div><dt className="font-bold text-[#10234F]">Solução</dt><dd>{item.solution}</dd></div>
                    </dl>
                    <p className="mt-5 border-t border-slate-200 pt-4 text-sm font-bold text-[#001A5C]">
                      {item.metric}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <BlueToWhiteDivider />

        <Contact />
      </main>

      <BlueToWhiteDivider inverted blueColor="#001A5C" />
      <Footer />
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale com a Dewice Tech pelo WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:-translate-y-1 hover:shadow-2xl sm:bottom-7 sm:right-7"
      >
        <WhatsAppIcon />
      </a>
      {selectedService && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#06132f]/75 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedService(null)
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-dialog-title"
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="service-dialog-title" className="text-2xl font-extrabold text-[#10234F]">
                {selectedService.titulo}
              </h2>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Fechar detalhes do serviço"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-[#10234F]"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <p className="mt-6 text-sm font-extrabold uppercase tracking-wider text-[#A00000]">Objetivo</p>
            <p className="mt-2 leading-relaxed text-slate-700">{selectedService.objetivo}</p>
            <p className="mt-5 text-sm font-extrabold uppercase tracking-wider text-[#A00000]">Benefícios</p>
            <p className="mt-2 leading-relaxed text-slate-700">{selectedService.beneficio}</p>
            <a
              href={`${whatsappUrl}%20Tenho%20interesse%20em%20${encodeURIComponent(selectedService.titulo)}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex rounded-lg bg-[#A00000] px-5 py-3 text-sm font-bold text-white hover:bg-[#820000]"
            >
              Conversar sobre este serviço
            </a>
          </section>
        </div>
      )}
    </div>
  )
}

function ServiceIcon({ name }: { name: string }) {
  const commonProps = {
    className: 'h-7 w-7',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    viewBox: '0 0 24 24',
    'aria-hidden': true as const,
  }

  const paths: Record<string, ReactNode> = {
    gear: <><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" /><path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 0 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V2a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2 2.9Z" /></>,
    chip: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4M10 10h4v4h-4z" /></>,
    network: <><circle cx="12" cy="5" r="2.5" /><circle cx="5" cy="18" r="2.5" /><circle cx="19" cy="18" r="2.5" /><path d="m10.7 7.2-4.4 8.5m7-8.5 4.4 8.5M7.5 18h9" /></>,
    chart: <><path d="M4 19V5m0 14h17" /><path d="m7 15 4-4 3 2 5-6" /><path d="M16 7h3v3" /></>,
    sensor: <><rect x="8" y="8" width="8" height="8" rx="2" /><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5.5 5.5l2 2m9 9 2 2m0-13-2 2m-9 9-2 2" /></>,
  }

  return <svg {...commonProps}>{paths[name] ?? paths.gear}</svg>
}

function WhatsAppIcon() {
  return (
    <svg className="h-7 w-7 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.463 3.49 11.815 11.815 0 0 0 12.05 0Z" />
    </svg>
  )
}

export default App
