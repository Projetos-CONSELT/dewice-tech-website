import { useEffect, useState, type ReactNode } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { BlueToWhiteDivider } from './components/BlueToWhiteDivider'
import { Contact } from './components/Contact'
import painelFuturistaImg from './assets/painel-futurista.jpg'
import { DEFAULT_WHATSAPP_URL, getWhatsAppUrl } from './config'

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

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <section
          id="home"
          data-reveal
          className="site-hero relative left-1/2 w-screen -translate-x-1/2 py-14 pt-28 text-[#10234F] sm:py-20 sm:pt-32"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-9 px-4 sm:gap-12 sm:px-6 lg:grid-cols-[1fr_1.12fr] lg:gap-16 lg:px-8">
            <div className="py-2 sm:py-8">
              <p className="mb-4 text-sm font-extrabold uppercase tracking-[0.16em] text-[#A00000]">
                Automação industrial · Uberlândia/MG
              </p>
              <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight text-[#001A5C] sm:text-5xl lg:text-[58px]">
                Tecnologia que move a indústria com{' '}
                <span className="text-[#A00000]">eficiência</span> e{' '}
                <span className="text-[#A00000]">confiança</span>.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
                Há 15 anos desenvolvendo soluções de automação e integração para
                processos industriais.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={DEFAULT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#A00000] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-900/15 transition hover:-translate-y-0.5 hover:bg-[#820000] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Fale com um especialista
                </a>
                <a
                  href="#servicos"
                  className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#001A5C]/40 px-6 py-3 text-sm font-bold text-[#001A5C] transition hover:-translate-y-0.5 hover:bg-[#001A5C]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#001A5C]"
                >
                  Conheça nossos serviços
                </a>
              </div>
            </div>
            <div className="h-72 overflow-hidden rounded-3xl shadow-2xl shadow-black/30 sm:h-[390px] lg:h-[460px]">
              <img
                src={painelFuturistaImg}
                alt="Painel tecnológico representando as soluções de automação industrial"
                className="h-full w-full object-cover"
                fetchPriority="high"
              />
            </div>
          </div>
        </section>

        <section
          aria-label="Dewice Tech em números"
          data-reveal
          className="relative z-10 mx-auto -mt-12 mb-9 grid max-w-7xl grid-cols-1 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6 py-2 shadow-xl sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-3"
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

        <BlueToWhiteDivider inverted blueColor="#001A5C" />

        <section
          id="quem-somos"
          data-reveal
          className="relative left-1/2 w-screen -translate-x-1/2 bg-[#001A5C] py-16 text-white sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-2 text-sm font-extrabold uppercase tracking-wide text-[#FF5A5A]">
              NOSSO LEGADO
            </p>
            <h2 className="mb-8 text-3xl font-extrabold uppercase tracking-tight text-white sm:mb-10 sm:text-4xl">
              QUEM SOMOS
            </h2>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="space-y-5">
                <p className="text-base leading-relaxed text-slate-100 sm:text-lg">
                  A Dewice Tech Automação representa a essência natural da tecnologia e é sinônimo de resiliência. São 15 anos de paixão em desenvolver soluções eficientes para o setor industrial.
                </p>
                <p className="text-base leading-relaxed text-slate-100 sm:text-lg">
                  Nossa excelência vem da constante inovação tecnológica, da metodologia rigorosa dos projetos e do alto nível técnico dos nossos profissionais.
                </p>
                <a
                  href="#contato"
                  className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#A00000] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#820000] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#001A5C]"
                >
                  Fale conosco
                </a>
              </div>
              <div className="team-photo-frame">
                <img
                  src="/img/equipe-placeholder.svg"
                  alt="Foto da equipe (placeholder para substituir por fotografia real)"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="mt-12 rounded-2xl bg-[#EEF2FA] p-5 sm:mt-16 sm:p-8">
              <div className="mb-8 text-center">
                <p className="mb-2 text-sm font-extrabold uppercase tracking-wide text-[#A00000]">
                  NOSSOS PILARES
                </p>
                <h3 className="text-2xl font-extrabold text-[#10234F] sm:text-3xl">
                  Missão, Visão e Valores
                </h3>
              </div>
              <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
                <article className="pillar-card flex h-full flex-col rounded-xl border border-slate-200 border-t-[3px] border-t-[#A00000] bg-white p-6 text-[#10234F] shadow-sm sm:p-7">
                  <div className="mb-4 flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rose-100 text-[#A00000]">
                      <PillarIcon name="mission" />
                    </span>
                    <h4 className="text-lg font-extrabold uppercase">Missão</h4>
                  </div>
                  <p className="text-base leading-relaxed text-slate-600">
                    Prover nossos clientes com soluções inovadoras e tecnológicas,
                    que agregam valor aos seus processos e produtos.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {[
                      'Qualidade',
                      'Produtividade',
                      'Eficiência',
                      'Competitividade',
                      'Meio Ambiente',
                    ].map((item) => (
                      <span key={item} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-700">
                        {item}
                      </span>
                    ))}
                  </div>
                </article>

                <article className="pillar-card flex h-full flex-col rounded-xl border border-slate-200 border-t-[3px] border-t-[#A00000] bg-white p-6 text-[#10234F] shadow-sm sm:p-7">
                  <div className="mb-4 flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rose-100 text-[#A00000]">
                      <PillarIcon name="vision" />
                    </span>
                    <h4 className="text-lg font-extrabold uppercase">Visão</h4>
                  </div>
                  <p className="text-base leading-relaxed font-normal text-slate-600">
                    Ser referência na indústria em soluções tecnológicas em Automação Industrial.
                  </p>
                  <span className="mt-auto self-start rounded-full bg-rose-50 px-3 py-1 text-sm font-semibold text-[#A00000]">
                    Foco na Indústria 4.0
                  </span>
                </article>

                <article className="pillar-card flex h-full flex-col rounded-xl border border-slate-200 border-t-[3px] border-t-[#A00000] bg-white p-6 text-[#10234F] shadow-sm sm:p-7">
                  <div className="mb-4 flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rose-100 text-[#A00000]">
                      <PillarIcon name="values" />
                    </span>
                    <h4 className="text-lg font-extrabold uppercase">Valores</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Inovação',
                      'Confiança e respeito',
                      'Ética',
                      'Qualidade e Pontualidade',
                      'Responsabilidade Social',
                    ].map((item) => (
                      <span key={item} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-700">
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <BlueToWhiteDivider blueColor="#001A5C" />

        <section id="servicos" data-reveal className="site-services relative left-1/2 w-screen -translate-x-1/2 py-16 text-[#10234F] sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
            <span className="inline-block text-sm font-extrabold tracking-wide text-[#A00000] uppercase">
              Áreas de Atuação
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#001A5C] tracking-tight">
              NOSSOS SERVIÇOS
            </h2>
            <p className="text-base sm:text-lg text-slate-600 font-normal max-w-5xl mx-auto pt-2">
              Com especialidade em tecnologia industrial, automatizamos e
              integramos processos por meio de soluções projetadas para cada
              operação.
            </p>
          </div>

          <div className="services-grid">
            {servicosData.map((servico) => (
              <article
                key={servico.titulo}
                className="service-card flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 text-[#10234F] shadow-sm sm:p-7"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#001A5C] text-[#FF5A5A]">
                  <ServiceIcon name={servico.icon} />
                </div>
                <h3 className="mb-3 text-lg font-extrabold leading-snug text-[#10234F]">
                  {servico.titulo}
                </h3>
                <p className="text-[15px] leading-relaxed text-slate-700">
                  {servico.descricao}
                </p>
                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedService(servico)}
                    className="rounded-lg border border-[#001A5C]/25 px-4 py-2.5 text-sm font-bold text-[#001A5C] transition hover:border-[#001A5C] hover:bg-[#001A5C]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#001A5C]"
                  >
                    Saiba Mais
                  </button>
                  <a
                    href={getWhatsAppUrl(`Olá, tenho interesse em ${servico.titulo}.`)}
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
          </div>
        </section>

        <BlueToWhiteDivider inverted blueColor="#001A5C" />

        <section
          id="case-de-sucesso"
          data-reveal
          className="relative left-1/2 w-screen -translate-x-1/2 bg-[#001A5C] py-16 text-white sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 space-y-2">
              <p className="text-sm font-extrabold uppercase tracking-wide text-[#FF5A5A]">
                Portfólio & Resultados
              </p>
              <h2 className="text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
                Projetos em foco
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
                Cada projeto tem metas e indicadores próprios. Abaixo, exemplos
                de frentes de trabalho — resultados quantitativos dependem de
                dados validados de cada cliente.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  title: 'Integração de linhas',
                  image: '/img/clp-placeholder.svg',
                },
                {
                  title: 'Redes industriais',
                  image: '/img/rede-industrial-placeholder.svg',
                },
                {
                  title: 'Supervisão de processos',
                  image: '/img/scada-placeholder.svg',
                },
              ].map((item) => (
                <article key={item.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-[#10234F] shadow-md">
                  <img
                    src={item.image}
                    alt={`Placeholder de imagem para ${item.title.toLowerCase()}`}
                    className="h-44 w-full object-cover"
                    loading="lazy"
                  />
                  <div className="p-6">
                    <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-[#A00000]">
                      Exemplo de aplicação
                    </p>
                    <h3 className="mb-4 text-xl font-extrabold">{item.title}</h3>
                    <dl className="space-y-3 text-sm leading-relaxed text-slate-700">
                      <div><dt className="font-bold text-[#10234F]">Cliente</dt><dd>A definir</dd></div>
                      <div><dt className="font-bold text-[#10234F]">Problema</dt><dd>A definir</dd></div>
                      <div><dt className="font-bold text-[#10234F]">Solução</dt><dd>A definir</dd></div>
                      <div><dt className="font-bold text-[#10234F]">Resultado</dt><dd>A definir</dd></div>
                    </dl>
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
        href={DEFAULT_WHATSAPP_URL}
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
              href={getWhatsAppUrl(`Olá, tenho interesse em ${selectedService.titulo}.`)}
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

function PillarIcon({ name }: { name: 'mission' | 'vision' | 'values' }) {
  const commonProps = {
    className: 'h-6 w-6',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    viewBox: '0 0 24 24',
    'aria-hidden': true as const,
  }

  if (name === 'mission') {
    return (
      <svg {...commonProps}>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </svg>
    )
  }

  if (name === 'vision') {
    return (
      <svg {...commonProps}>
        <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    )
  }

  return (
    <svg {...commonProps}>
      <path d="m12 3 9 6-9 12L3 9l9-6Z" />
      <path d="m3 9 18 0M8 9l4 12 4-12" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg className="h-7 w-7 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.463 3.49 11.815 11.815 0 0 0 12.05 0Z" />
    </svg>
  )
}

export default App
