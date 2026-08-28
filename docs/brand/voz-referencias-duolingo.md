# Identidade verbal — referências colhidas do Duolingo

Insumo para a voz da Studdo. **Não é modelo a copiar**: é um inventário de mecanismos, com
julgamento explícito do que transfere e do que não transfere. A copy final da Studdo é original.

**Observado em 27/08/2026, direto da fonte:**

- `pt.duolingo.com` — home pt-BR, voz de consumo (criança / responsável)
- `schools.duolingo.com` — voz institucional (professor / escola), em inglês

> Nota de contexto: a página de escolas anuncia encerramento do programa em 31/07/2027. Como
> referência de **voz** continua válida; como referência de **estratégia de canal escolar**, não
> — fica para o item 5 (posicionamento), adiado.

---

## 1. A divergência que governa tudo o resto

Antes de qualquer mecanismo, a diferença de premissa — porque ela decide o que é importável:

| | Duolingo | Studdo |
|---|---|---|
| O que vende | Hábito e diversão | Autonomia de raciocínio |
| Adjetivo central | *divertido* | *entender sozinho* |
| Papel do mascote | Puxa de volta (lembrete, streak) | Devolve a pergunta |
| Prova de sucesso | Você voltou hoje | A criança chegou lá sem receber a resposta |

**Consequência prática:** os mecanismos **estruturais** do Duolingo (ritmo, pessoa, tamanho de
frase, ordem título-corpo) transferem quase todos. O registro **temático** — *divertido, jogo,
desafio, recompensa* — não transfere. Se a Studdo disser "divertido", ela vira um Duolingo pior:
está competindo no terreno onde o outro é referência mundial, e abandonando o próprio.

Isso não é preciosismo. É o que separa "identidade verbal" de "copy inspirada em".

---

## 2. Mecanismos observados

Cada um com o exemplo em copy **original da Studdo**, para não arrastar a copy alheia junto.

### A. Título em caixa baixa — e isso vale para todo público

Todos os títulos de seção estão em minúscula, tanto na home de consumo quanto na página de
professores. O registro não sobe quando o público fica institucional: só o vocabulário fica mais
técnico. Em caixa baixa o título soa como alguém falando, não como um cartaz.

**Decisão que isso força na Studdo:** hoje o sistema faz o oposto — kicker em CAIXA ALTA com
`tracking 0.16em` e título em `font-black`. São duas gramáticas opostas. Não dá para importar a
minúscula sem mexer no `.section-kicker`. Fica como decisão aberta (§5).

### B. Ritmo staccato de três

Três palavras, ponto final entre elas em vez de vírgula. O ponto força a pausa e cada palavra
vira uma afirmação isolada em vez de item de lista.

> Studdo: `pergunta. pista. sozinho.`

Usar com parcimônia — uma vez por página, no ponto mais alto. Repetido, vira tique.

### C. Título é o benefício; corpo é o mecanismo

Sem exceção nas duas páginas: o título nomeia o que a pessoa ganha, o corpo explica como
funciona, em uma ou duas frases. Nunca título = nome da funcionalidade.

> **Título:** ele chega na resposta sozinho
> **Corpo:** o tutor devolve uma pergunta menor a cada travada, até a criança conseguir dar o
> próximo passo sem ajuda.

Isso é o oposto do que a landing da Studdo faz hoje em alguns blocos, onde o título é o nome da
coisa ("Perguntas que guiam") e o corpo repete o título com outras palavras.

### D. Verbo primeiro, segunda pessoa

O leitor é o sujeito do verbo, no imperativo. Não "nossa metodologia permite que" — mas "faça".

> Studdo: `acompanhe sem sentar do lado`

### E. A prova mora dentro da frase

A alegação de eficácia aparece embutida na frase corrida, não estacionada num selo ou badge
separado. Custa menos crédito ao leitor do que um carimbo.

⚠️ A Studdo **não tem** essa prova hoje. Enquanto não houver dado próprio, esta técnica fica
proibida: usar a forma sem ter o fato é exatamente onde copy vira mentira. Marcar como
`[DADO PENDENTE]` em qualquer rascunho.

### F. Vocabulário próprio vira substantivo próprio

O mascote, o plano pago e o produto de certificação são nomes próprios, e por isso viram
vocabulário compartilhado entre a empresa e o usuário.

A Studdo já tem candidatos espalhados no código sem status de nome: *missão*, *trilha*, *sessão*,
*XP*, *nível*. Precisam de decisão — quais são nomes próprios da marca e quais são só palavras.

### G. FAQ: a resposta literal antes da explicação

A resposta abre com a palavra que responde — sim, não, o número — e só então explica. O leitor
que só queria saber já pode ir embora na primeira palavra.

> **O tutor dá a resposta pronta?**
> Não. Ele devolve uma pergunta menor, e mais uma, até a criança fechar o raciocínio.

O accordion da Studdo já faz isso em um item. Vale virar regra.

### H. Frase curta, uma oração

Quase toda frase tem uma ou duas orações. Nenhuma subordinada empilhada. É o que sustenta a
leitura de quem tem 9 anos e a de um responsável lendo no celular na fila.

### I. O registro não muda com o público

Confirmado nas duas páginas: a de professor mantém título minúsculo e frase curta; muda o
vocabulário, não a voz. Para a Studdo — que fala com criança, responsável e escola na mesma
landing — isso é a regra mais importante da lista: **uma voz, três vocabulários.**

---

## 3. Primeiro corte das regras de voz da Studdo

A matéria-prima já existe: as quatro posturas da turminha no `design.md` §11 são, na prática, um
sistema de tom que nunca foi escrito como tal. Cada postura é uma situação de fala:

| Situação | O que o Tud faz | Regra de voz que sai daí |
|---|---|---|
| A criança pergunta "por quê" | Devolve a pergunta | Nunca fechar o assunto que ela abriu |
| Responde rápido demais | Segura o passo | Pedir para reler — sem corrigir ainda |
| Sabe mas duvida de si | Confirma o raciocínio | Elogiar o **caminho**, nunca a resposta |
| Só entende explicando | Vira aluno | Perguntar como se não soubesse |

Daí saem as três regras duras que já dá para fixar:

1. **O Tud nunca dá a resposta.** Vale para a interface inteira, não só para o chat: nenhum
   botão, título ou tooltip entrega o resultado que a criança está perseguindo.
2. **Elogio é sobre o raciocínio, nunca sobre a pessoa.** "Boa, você testou os dois casos" —
   não "você é inteligente". Elogio a atributo ensina a criança a evitar o que é difícil.
3. **Uma voz, três vocabulários.** Criança, responsável e escola ouvem a mesma pessoa falando;
   muda o que ela cita, não como ela fala.

---

## 4. O que **não** importar

- **O tema "divertido".** Ver §1. É o adjetivo do outro.
- **A pressão de sequência** (streak, lembrete de não perder o dia). Colide de frente com a
  premissa da Studdo: culpa por falta não é autonomia, é hábito por medo. E o público é infantil.
- **Exclamação como default.** Funciona no registro de jogo; na Studdo, torna o Tud eufórico —
  e um tutor eufórico não consegue fazer a pergunta seca que a boa dúvida exige.
- **Alegação de eficácia sem dado.** Ver §2-E.

---

## 5. Decisões abertas que este documento levanta

1. ~~**Caixa baixa ou o kicker atual?**~~ **Decidido em 27/08/2026: caixa baixa.** (§2-A) Falta
   executar: muda o `.section-kicker` (hoje `text-transform: uppercase` + `tracking 0.12em`), os
   títulos de display nos componentes, o `design.md` §3 e §7, e os cinco artboards do canvas.
2. **Quais palavras da Studdo são nomes próprios?** (§2-F) — missão, trilha, sessão, XP, nível.
3. **Tratamento do responsável:** "você" ou "vocês"? A landing hoje oscila.
4. **Como o Tud fala do erro.** Nenhuma das duas fontes ajuda aqui: o Duolingo trata erro como
   perda de vida. A Studdo precisa de uma gramática própria de erro, e ela é o coração do produto.

---

## Origem

Copy citada apenas em fragmento mínimo, para identificar o padrão; todos os exemplos de copy
neste documento são originais da Studdo. Referência complementar em
`docs/design-references/duolingo-com-d2b79b45/` (capturas) e `docs/research/duolingo-com-d2b79b45/`
(specs de layout).
