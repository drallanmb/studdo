const familyMetrics = ["Tempo real", "Alertas úteis", "Sem cobrança"];
const schoolMetrics = ["Turmas", "Relatórios", "Planos de aula"];

function MiniDashboard({ school = false }: { school?: boolean }) {
  return (
    <div className="rounded-2xl border-[3px] border-ink bg-white p-4 shadow-[5px_5px_0_#4a3220]" data-image-slot={school ? "school-dashboard" : "family-dashboard"}>
      <div className="flex items-center justify-between border-b-2 border-ink pb-3">
        <strong>{school ? "Turma 8B" : "Resumo da semana"}</strong>
        <span className="rounded-full bg-solar px-3 py-1 text-xs font-black">AO VIVO</span>
      </div>
      <div className="mt-4 grid grid-cols-4 items-end gap-2" aria-hidden="true">
        {[38, 64, 48, 86].map((height, index) => (
          <span className="rounded-t-md border-2 border-b-0 border-ink bg-purple-pop" key={index} style={{ height }} />
        ))}
      </div>
      <p className="mt-4 rounded-lg bg-solar-soft p-3 text-sm font-bold">{school ? "12 alunos avançaram hoje." : "Matemática ficou mais leve."}</p>
    </div>
  );
}

export function FamilySchool() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8" id="familias">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="section-kicker">Todo mundo junto</span>
          <h2 className="font-display mt-4 text-4xl leading-none sm:text-5xl">quem ensina também acompanha.</h2>
        </div>
        <div className="mt-10 grid gap-7 lg:grid-cols-2">
          <article className="tactile rounded-3xl bg-sky-pop p-6 sm:p-8">
            <p className="font-black tracking-[0.02em]">para famílias</p>
            <h3 className="font-display mt-3 text-4xl">progresso sem pressão.</h3>
            <p className="mt-3 text-lg">Veja conquistas, dúvidas e próximos passos.</p>
            <ul className="my-6 flex flex-wrap gap-2">
              {familyMetrics.map((item) => <li className="rounded-full border-2 border-ink bg-white px-3 py-1 text-sm font-bold" key={item}>{item}</li>)}
            </ul>
            <MiniDashboard />
            <a className="mt-7 inline-flex font-black underline decoration-[3px] underline-offset-4" href="#faq">Como funciona →</a>
          </article>
          <article className="tactile rounded-3xl bg-[#c9b9ff] p-6 sm:p-8" id="escolas">
            <p className="font-black tracking-[0.02em]">para escolas</p>
            <h3 className="font-display mt-3 text-4xl">apoio que escala.</h3>
            <p className="mt-3 text-lg">Mais contexto para quem está em sala.</p>
            <ul className="my-6 flex flex-wrap gap-2">
              {schoolMetrics.map((item) => <li className="rounded-full border-2 border-ink bg-white px-3 py-1 text-sm font-bold" key={item}>{item}</li>)}
            </ul>
            <MiniDashboard school />
            <a className="mt-7 inline-flex font-black underline decoration-[3px] underline-offset-4" href="mailto:escolas@studdo.com.br">Falar com a equipe →</a>
          </article>
        </div>
      </div>
    </section>
  );
}
