const faqs = [
  ["O tutor dá a resposta?", "Não. Ele oferece pistas e faz a pergunta certa."],
  ["Para quais idades?", "As trilhas se adaptam do Fundamental ao Ensino Médio."],
  ["Precisa instalar?", "Não. Funciona direto no navegador."],
  ["Os dados ficam seguros?", "Privacidade e controle familiar vêm desde o início."],
];

export function StuddoFaq() {
  return (
    <section className="border-y-[3px] border-ink bg-[#f1edff] px-5 py-20 sm:px-8" id="faq">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <span className="section-kicker">Dúvidas rápidas</span>
          <h2 className="font-display mt-4 text-4xl sm:text-5xl">pergunte à vontade.</h2>
        </div>
        <div className="mt-10 space-y-4">
          {faqs.map(([question, answer]) => (
            <details className="group rounded-2xl border-[3px] border-ink bg-white shadow-[4px_4px_0_#4a3220]" key={question}>
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-lg font-black focus-visible:outline-none">
                {question}<span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-solar text-xl transition group-open:rotate-45">+</span>
              </summary>
              <p className="border-t-2 border-ink px-5 py-4 leading-7 text-muted-ink">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
