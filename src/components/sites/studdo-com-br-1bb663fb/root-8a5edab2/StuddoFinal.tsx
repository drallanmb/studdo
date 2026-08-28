import Image from "next/image";

import { Wordmark } from "../shared/Wordmark";

/* Props que flutuam em volta da baía. São os objetos do elenco (public/mascote/objetos),
   recortados e reduzidos para web — nada de ícone de moeda ou de ofensiva: a Studdo não
   vende hábito, vende raciocínio, e o prop tem que dizer isso. */
const objetos = [
  { nome: "lupa", largura: 76, classe: "left-[1%] top-[28%] w-12 sm:w-[72px]", atraso: "0s" },
  { nome: "estrela", largura: 62, classe: "left-[17%] top-[4%] w-10 sm:w-[58px]", atraso: "2.2s" },
  { nome: "livro", largura: 92, classe: "left-[7%] top-[62%] w-14 sm:w-[86px]", atraso: "1.1s" },
  { nome: "balao", largura: 70, classe: "right-[17%] top-[1%] w-11 sm:w-[64px]", atraso: "0.6s" },
  { nome: "lapis", largura: 66, classe: "right-[2%] top-[26%] w-11 sm:w-[62px]", atraso: "1.7s" },
  { nome: "mochila", largura: 84, classe: "right-[8%] top-[60%] w-14 sm:w-[80px]", atraso: "2.8s" },
];

export function StuddoFinal() {
  return (
    <>
      <section className="checker px-5 pb-16 pt-24 text-center sm:px-8">
        <div className="tactile mx-auto max-w-4xl rounded-[2rem] bg-solar p-8 sm:p-14">
          <span className="section-eyebrow">comece em minutos</span>
          <h2 className="font-display mx-auto mt-4 max-w-2xl text-4xl leading-none sm:text-6xl">aprender pode clicar.</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg">Uma pergunta certa muda o jeito de estudar.</p>
          <a className="tactile mt-8 inline-flex rounded-xl bg-ink px-7 py-4 font-black text-white" href="#demo">Testar grátis →</a>
        </div>
      </section>

      {/* A baía: o creme desce no meio e a tinta sobe pelas beiradas. O Tud fica no fundo
          da curva, e os objetos flutuam em volta dele. */}
      <div className="relative h-[330px] bg-solar-cream sm:h-[430px]" aria-hidden="true">
        {/* A onda vem primeiro: os props e o Tud pintam por cima dela. */}
        <svg
          className="absolute bottom-0 left-0 h-[190px] w-full sm:h-[250px]"
          preserveAspectRatio="none"
          viewBox="0 0 1440 240"
        >
          <path
            d="M0,96 C120,52 250,26 392,46 C500,61 548,120 604,152 C668,188 792,196 872,168 C946,142 986,86 1090,58 C1210,26 1338,44 1440,84 L1440,240 L0,240 Z"
            fill="var(--sd-ink)"
          />
        </svg>

        {/* Palco de largura fixa: os objetos ficam em volta do Tud em vez de
            fugirem para as beiradas da tela quando o monitor é largo. */}
        <div className="relative mx-auto h-full max-w-[880px]">
          {objetos.map((o) => (
            <Image
              alt=""
              className={`absolute ${o.classe} h-auto drop-shadow-[3px_3px_0_rgba(74,50,32,0.22)] motion-safe:animate-[sd-float_5s_ease-in-out_infinite]`}
              height={o.largura}
              key={o.nome}
              src={`/mascote/objetos/web/${o.nome}.webp`}
              style={{ animationDelay: o.atraso }}
              width={o.largura}
            />
          ))}

          {/* O Tud sobe no celular, ruge e some. Roda como folha de sprite
              (.tud-loop, em globals.css) em vez de vídeo: o loop tem quadros de
              542 ms e de 42 ms na mesma volta, e nenhum formato de imagem
              animada deixa marcar essas paradas. Fundo transparente — a caixa
              cruza o creme e a onda de tinta, e as duas precisam aparecer. */}
          <div className="tud-loop absolute bottom-[72px] left-1/2 aspect-[288/382] w-[190px] -translate-x-1/2 sm:bottom-[92px] sm:w-[248px]" />
        </div>
      </div>

      <footer className="-mt-px bg-ink px-5 pb-10 pt-2 text-white sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <a className="inline-flex rounded-md" href="#top" aria-label="Studdo, voltar ao topo"><Wordmark className="text-3xl" tone="light" /></a>
          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold" aria-label="Rodapé">
            <a href="#metodo">Método</a><a href="#demo">Produto</a><a href="#familias">Famílias</a><a href="#escolas">Escolas</a>
          </nav>
          <p className="text-sm text-white/70">Feito para pensar. © 2026.</p>
        </div>
      </footer>
    </>
  );
}
