import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { BlueToWhiteDivider } from './components/BlueToWhiteDivider'
import { Contact } from './components/Contact'
import painelFuturistaImg from './assets/painel-futurista.jpg'

const servicosData = [
  {
    titulo: 'Automação e Integração de Linhas de Produção',
    descricao:
      'Soluções completas e personalizadas para otimização contínua do fluxo produtivo.',
  },
  {
    titulo: 'Projetos e Programação de PLC (CLP)',
    descricao:
      'Lógica de controle para os principais padrões de mercado, com alta confiabilidade.',
  },
  {
    titulo: 'Redes Industriais',
    descricao:
      'Estruturação, diagnóstico e certificação de redes Profinet, Ethernet/IP e Modbus.',
  },
  {
    titulo: 'Sistemas Supervisórios (ISA-101)',
    descricao:
      'Interfaces SCADA / IHM de alta performance, com usabilidade ergonômica.',
  },
  {
    titulo: 'IoT e Indústria 4.0',
    descricao:
      'Sensoriamento e telemetria para coleta de dados e indicadores (OEE) em tempo real.',
  },
]

function App() {
  return (
    <div
      id="home"
      className="min-h-screen flex flex-col bg-white selection:bg-[#A00000] selection:text-white font-sans"
    >
      {/* 1. Cabeçalho Fixo Oficial (#001A5C e #A00000) */}
      <Header />

      {/* 2. Conteúdo principal */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 sm:pb-24">
        <section
          id="quem-somos"
          className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 lg:gap-12 pb-12 sm:pb-16"
        >
          <div className="py-4 sm:py-8">
            <p className="mb-3 text-sm font-extrabold uppercase tracking-wide text-[#A00000]">
              Quem somos
            </p>
            <h1 className="max-w-2xl text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight tracking-tight text-[#10234F]">
              A Dewice Tech é{' '}
              <span className="text-[#A00000]">SINÔNIMO</span> de{' '}
              <span className="text-[#A00000]">RESILIÊNCIA</span> e representa a
              essência natural da{' '}
              <span className="text-[#A00000]">TECNOLOGIA</span>!
            </h1>
            <p className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-slate-600">
              Uma História de 15 ANOS DE PAIXÃO EM DESENVOLVER SOLUÇÕES EFICIENTES
              PARA A INDÚSTRIA!
            </p>
          </div>
          <div className="h-64 sm:h-80 md:h-[350px] overflow-hidden">
            <img
              src={painelFuturistaImg}
              alt="Painel tecnológico representando as soluções de automação industrial"
              className="h-full w-full object-cover"
            />
          </div>
        </section>

        <BlueToWhiteDivider inverted />

        <section
          id="missao-visao-valores"
          className="relative left-1/2 w-screen -translate-x-1/2 bg-[#0C204F] py-10 text-white sm:py-12"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-2 text-sm font-extrabold uppercase tracking-wide text-[#F06A83]">
              Nosso legado
            </p>
            <h2 className="mb-6 text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
              Missão, visão e valores
            </h2>
            <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
              <article className="rounded-2xl bg-white p-6 text-[#10234F] sm:p-7">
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

              <article className="flex flex-col rounded-2xl bg-white p-6 text-[#10234F] sm:p-7">
                <div className="mb-4 flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-100 text-sm font-extrabold text-[#B51F3B]">
                    02
                  </span>
                  <h3 className="text-xl font-extrabold uppercase">Visão</h3>
                </div>
                <p className="text-lg font-bold leading-relaxed">
                  Ser referência na indústria em soluções tecnológicas em
                  Automação Industrial.
                </p>
                <p className="mt-auto pt-6 text-sm font-extrabold uppercase text-[#B51F3B]">
                  Foco na Indústria 4.0
                </p>
              </article>

              <article className="rounded-2xl bg-white p-6 text-[#10234F] sm:p-7">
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
        </section>

        <BlueToWhiteDivider />

        <section id="servicos" className="py-12 sm:py-16">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
            <span className="inline-block text-sm font-extrabold tracking-wide text-[#A00000] uppercase">
              Áreas de Atuação
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#10234F] tracking-tight">
              NOSSOS SERVIÇOS
            </h2>
            <p className="text-base sm:text-lg text-slate-500 font-normal max-w-5xl mx-auto pt-2">
              Com especialidade voltada à tecnologia industrial, a Dewice Tech automatiza e integra toda a linha de produção por meio de soluções de alta performance.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
            {servicosData.map((servico, idx) => (
              <div
                key={idx}
                className={`rounded-2xl bg-[#F2F3F8] p-6 sm:p-7 ${
                  idx < 3
                    ? 'md:col-span-3 lg:col-span-2'
                    : idx === 3
                      ? 'md:col-span-3 lg:col-span-2 lg:col-start-2'
                      : 'md:col-span-3 md:col-start-2 lg:col-span-2 lg:col-start-4'
                }`}
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100">
                  <span className="h-4 w-4 rounded-[3px] bg-[#C4193A]" aria-hidden="true" />
                </div>
                <h3 className="mb-3 text-lg font-extrabold leading-snug text-[#10234F]">
                  {servico.titulo}
                </h3>
                <p className="text-sm leading-relaxed text-slate-500">
                  {servico.descricao}
                </p>
              </div>
            ))}
          </div>
        </section>

        <BlueToWhiteDivider inverted />

        <section
          id="case-de-sucesso"
          className="relative left-1/2 w-screen -translate-x-1/2 bg-[#0C204F] py-10 text-white sm:py-12"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 space-y-2">
              <p className="text-sm font-extrabold uppercase tracking-wide text-[#F06A83]">
                Portfólio & Resultados
              </p>
              <h2 className="text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
                Case de sucesso
              </h2>
            </div>

            <div className="flex min-h-[220px] w-full flex-col items-center justify-center space-y-3 rounded-2xl bg-white p-12 text-center text-slate-500">
              <svg className="h-10 w-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <span className="text-base font-semibold text-slate-600">
                [Espaço reservado para os Cases de Sucesso da Dewice Tech]
              </span>
            </div>
          </div>
        </section>

        <BlueToWhiteDivider />

        {/* Seção 5: CONTATO */}
        <Contact />

      </main>

      {/* 3. Rodapé Oficial (#001A5C e #A00000) */}
      <BlueToWhiteDivider inverted blueColor="#001A5C" />
      <Footer />
    </div>
  )
}

export default App
