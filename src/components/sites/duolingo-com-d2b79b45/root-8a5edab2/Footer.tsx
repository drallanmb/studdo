const groups = [
  { title: "Sobre", links: ["Nossa ideia", "Método", "Pesquisa", "Carreiras"] },
  { title: "Produtos", links: ["Solar", "Solar Escola", "Prova Solar", "Modo Raio"] },
  { title: "Aplicativos", links: ["Para iOS", "Para Android", "Para tablets", "Versão web"] },
  { title: "Ajuda", links: ["Central de ajuda", "Status", "Acessibilidade", "Privacidade"] },
  { title: "Comunidade", links: ["Blog", "Criadores", "Eventos", "Contato"] },
];

export function Footer() {
  return (
    <footer className="border-t-[3px] border-ink bg-solar px-6 py-20 text-ink" id="entrar">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 min-[520px]:grid-cols-2 lg:grid-cols-5">
          {groups.map((group) => (
            <nav aria-label={group.title} key={group.title}>
              <h2 className="font-display text-xl">{group.title}</h2>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <a
                      className="font-bold underline-offset-4 hover:underline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-purple-pop"
                      href={`#${link.toLowerCase().replaceAll(" ", "-")}`}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-16 border-t-[3px] border-ink pt-8">
          <p className="max-w-3xl text-sm font-bold leading-relaxed">
            Solar é um conceito independente criado para esta demonstração. Não
            possui vínculo com Duolingo, Inc. Imagens indicadas são espaços
            editáveis para ativos futuros.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3 text-xs font-black uppercase tracking-[0.1em]">
            {["Português", "English", "Español"].map((language) => (
              <a
                className="border-2 border-ink bg-white px-3 py-2 underline-offset-4 hover:bg-solar-soft hover:underline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-purple-pop"
                href="#idioma"
                key={language}
              >
                {language}
              </a>
            ))}
            <span className="ml-auto">© 2026 Solar</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
