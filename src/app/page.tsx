export default function Home() {
  return (
    <div className="bg-forge min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-black/30 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="group flex items-center gap-3">
            <div className="grid h-16 w-32 place-items-center rounded-xl border border-white/10 bg-white/5 ring-red">
              <img
                src="/1000457468.png"
                alt="Cataclysm Games"
                className="h-14 w-28 rounded-lg object-cover"
              />
            </div>
            <div className="leading-tight">
              <div className="text-base font-semibold tracking-wide text-white md:text-sm">
                Cataclysm <span className="text-[color:var(--color-red-strong)]">Games</span>
              </div>
              <div className="text-sm tracking-[0.22em] text-white/60 md:text-xs">GAMES LAB</div>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-white/80 md:flex">
            <a className="hover:text-white" href="#sobre">
              Sobre
            </a>
            <a className="hover:text-white" href="#jogos">
              Jogos
            </a>
            <a className="hover:text-white" href="#servicos">
              Serviços
            </a>
            <a className="hover:text-white" href="#contato">
              Contato
            </a>
          </nav>

          <a
            href="#contato"
            className="rounded-full bg-[color:var(--color-red)] px-5 py-2 text-sm font-semibold text-white shadow-[0_16px_50px_rgba(211,23,42,0.35)] transition hover:bg-[color:var(--color-red-strong)]"
          >
            Fale com a gente
          </a>
        </div>
      </header>

      <main id="top" className="mx-auto w-full max-w-6xl px-6">
        <section className="relative grid gap-10 py-16 md:py-24">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm tracking-wide text-white/70 md:text-xs">
              <span className="size-1.5 rounded-full bg-[color:var(--color-red-strong)]" />
              Modernidade, respeito e refinamento
            </div>

            <h1 className="mt-6 text-balance text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
              Forjamos experiências de jogo com <span className="text-metal">precisão</span> e <span className="text-[color:var(--color-red-strong)]">impacto</span>.
            </h1>

            <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-white/70 md:text-lg">
              Um estúdio de games orientado a qualidade: direção de arte consistente, engenharia sólida e produção com responsabilidade.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#jogos"
                className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-black transition hover:bg-[color:var(--color-silver-strong)]"
              >
                Ver portfólio
              </a>
              <a
                href="#servicos"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
              >
                Nossos serviços
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="card-glass rounded-2xl p-4">
                <div className="text-sm tracking-[0.22em] text-white/55 md:text-xs">FOCO</div>
                <div className="mt-2 text-base font-semibold text-white md:text-sm">Gameplay & UX</div>
                <div className="mt-1 text-base text-white/65 md:text-sm">Engajamento sem fricção.</div>
              </div>
              <div className="card-glass rounded-2xl p-4">
                <div className="text-sm tracking-[0.22em] text-white/55 md:text-xs">TÉCNICA</div>
                <div className="mt-2 text-base font-semibold text-white md:text-sm">Performance</div>
                <div className="mt-1 text-base text-white/65 md:text-sm">Builds estáveis e rápidas.</div>
              </div>
              <div className="card-glass rounded-2xl p-4 sm:col-span-1">
                <div className="text-sm tracking-[0.22em] text-white/55 md:text-xs">ARTE</div>
                <div className="mt-2 text-base font-semibold text-white md:text-sm">Identidade</div>
                <div className="mt-1 text-base text-white/65 md:text-sm">Refinamento visual.</div>
              </div>
            </div>
          </div>
        </section>

        <section id="sobre" className="py-16 md:py-20">
          <div className="grid gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-5">
              <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
                Um estúdio com estética premium e execução responsável.
              </h2>
            </div>
            <div className="md:col-span-7">
              <div className="card-glass rounded-3xl p-6 md:p-8">
                <p className="text-base leading-7 text-white/70">
                  Construímos experiências que equilibram impacto visual, clareza e performance. Nosso padrão é entregar com respeito ao jogador e ao produto: decisões consistentes, comunicação transparente e acabamento refinado.
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="text-sm tracking-[0.22em] text-white/55 md:text-xs">VALORES</div>
                    <div className="mt-2 text-base font-semibold text-white md:text-sm">Respeito</div>
                    <div className="mt-1 text-base text-white/65 md:text-sm">Processo ético e humano.</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="text-sm tracking-[0.22em] text-white/55 md:text-xs">ENTREGA</div>
                    <div className="mt-2 text-base font-semibold text-white md:text-sm">Refinamento</div>
                    <div className="mt-1 text-base text-white/65 md:text-sm">Polimento e consistência.</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="text-sm tracking-[0.22em] text-white/55 md:text-xs">FUTURO</div>
                    <div className="mt-2 text-base font-semibold text-white md:text-sm">Modernidade</div>
                    <div className="mt-1 text-base text-white/65 md:text-sm">Tecnologia e design.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="servicos" className="py-16 md:py-20">
          <div className="grid gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-5">
              <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">Serviços</h2>
              <p className="mt-2 text-base leading-6 text-white/65 md:text-sm">
                Para estúdios, publishers e parcerias. Ajustamos conforme o seu escopo.
              </p>
            </div>
            <div className="md:col-span-7">
              <div className="grid gap-5">
                <div className="card-glass rounded-3xl p-6">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <div className="text-sm tracking-[0.22em] text-white/55 md:text-xs">DESENVOLVIMENTO</div>
                      <div className="mt-2 text-lg font-semibold text-white">Prototipagem e gameplay</div>
                      <p className="mt-2 text-base leading-6 text-white/65 md:text-sm">
                        Provas de conceito, sistemas centrais e iteração rápida com métricas.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/30 px-3 py-2 text-sm font-semibold text-white/75 md:text-xs">
                      Sprint
                    </div>
                  </div>
                </div>

                <div className="card-glass rounded-3xl p-6">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <div className="text-sm tracking-[0.22em] text-white/55 md:text-xs">ARTE</div>
                      <div className="mt-2 text-lg font-semibold text-white">Direção de arte e UI</div>
                      <p className="mt-2 text-base leading-6 text-white/65 md:text-sm">
                        Identidade visual, menus, HUD e consistência de estilo.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/30 px-3 py-2 text-sm font-semibold text-white/75 md:text-xs">
                      Premium
                    </div>
                  </div>
                </div>

                <div className="card-glass rounded-3xl p-6">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <div className="text-sm tracking-[0.22em] text-white/55 md:text-xs">ENGENHARIA</div>
                      <div className="mt-2 text-lg font-semibold text-white">Otimização e build</div>
                      <p className="mt-2 text-base leading-6 text-white/65 md:text-sm">
                        Performance, estabilidade e pipeline de release.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/30 px-3 py-2 text-sm font-semibold text-white/75 md:text-xs">
                      Tech
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contato" className="py-16 md:py-20">
          <div className="card-glass rounded-3xl p-7 md:p-10">
            <div className="grid gap-8 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-7">
                <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  Vamos construir algo memorável.
                </h2>
                <p className="mt-3 max-w-xl text-base leading-6 text-white/65 md:text-sm">
                  Conte sobre seu projeto, prazos e objetivos. Respondemos com clareza, respeito e direção.
                </p>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  <a
                    href="mailto:contato@cataclysmgames.com"
                    className="rounded-2xl border border-white/12 bg-black/30 px-5 py-4 text-sm font-semibold text-white transition hover:border-white/25"
                  >
                    contato@cataclysmgames.com
                  </a>
                  <a
                    href="#top"
                    className="rounded-2xl bg-[color:var(--color-red)] px-5 py-4 text-center text-sm font-semibold text-white transition hover:bg-[color:var(--color-red-strong)]"
                  >
                    Voltar ao topo
                  </a>
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="rounded-3xl border border-white/10 bg-black/30 p-6">
                  <div className="text-sm tracking-[0.22em] text-white/55 md:text-xs">DIFERENCIAIS</div>
                  <ul className="mt-4 grid gap-3 text-base text-white/70 md:text-sm">
                    <li className="flex items-start gap-3">
                      <span className="mt-1 size-2 rounded-full bg-[color:var(--color-red-strong)]" />
                      Roadmap realista e entregas consistentes.
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 size-2 rounded-full bg-[color:var(--color-silver-strong)]" />
                      Padrão premium de UI e acabamento.
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 size-2 rounded-full bg-white/70" />
                      Performance, acessibilidade e clareza.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black/20">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between">
          <div className="text-base text-white/60 md:text-sm">
            © Cataclysm Games Lab. Todos os direitos reservados.
          </div>
          
        </div>
      </footer>
    </div>
  );
}
