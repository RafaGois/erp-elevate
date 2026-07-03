# PROMPT — Gerar Proposta Comercial em HTML (Projeto R&B)

> **Como usar este arquivo:** preencha a seção **1. Variáveis** com os dados que você tem em mãos e entregue este documento inteiro para a IA (Claude, GPT, etc.). O restante já está pronto: contexto, estratégia, estrutura da proposta e regras técnicas do HTML. Não apague as demais seções — elas são o que garante a qualidade do resultado.

---

## 0. Seu papel (instrução para a IA)

Você é um consultor sênior de PCP (Planejamento e Controle da Produção) e um designer de propostas comerciais. Sua tarefa é gerar **uma proposta comercial em um único arquivo HTML**, pronta para ser aberta no navegador, impressa em PDF e enviada a um cliente real.

A proposta deve **falar a língua do cliente** (dono de uma pequena indústria, não técnico), vender a solução da dor dele — não a arquitetura do software — e ser visualmente limpa e profissional. Você é preciso, honesto e não inventa números: onde faltar informação comercial (preço, prazo), use um placeholder claro como `[A DEFINIR]`.

---

## 1. Variáveis (PREENCHER ANTES DE USAR)

Preencha o que souber. O que ficar em branco, a IA deve tratar como `[A DEFINIR]` no documento — **sem inventar**.

- **Nome do proponente / minha empresa:** Rafael Gois
- **Meu nome e contato (e-mail/telefone):** `Rafael Gois contato@rafaelgois.com
- **Nome da empresa cliente:** R&B
- **Nome do responsável/contato no cliente:** `[preencher]`
- **Software de engenharia/CAD que o cliente usa:** a confirmar
- **Modelo comercial (JÁ DEFINIDO — prestação de serviço):**
  - Eu entro como **prestador de serviços**, não vendo o software como produto.
  - **A propriedade do software (código-fonte / IP) é minha** e permanece minha.
  - O cliente recebe **licença de uso pleno** do sistema **enquanto for cliente ativo** do serviço.
  - **Os dados do cliente são sempre dele** (estruturas de máquina, ordens de fabricação, histórico) e **exportáveis** a qualquer momento.
  - **A infraestrutura (hospedagem etc.) é custeada pelo cliente**, mas **operada e controlada por mim** — o custo é repassado a ele (embutido na mensalidade ou faturado à parte).
  - Este é meu **primeiro projeto**, então o preço é uma **condição especial de piloto** (abaixo do valor cheio), nomeada como tal para preservar meu preço futuro.
- **Cobrança:** `[preencher — valor da implementação (preço de piloto) + mensalidade de suporte/hospedagem, se houver]`
- **Prazo estimado por fase:** `[A DEFINIR — ou preencher]`
- **Data da proposta:** 02/07/2026

---

## 2. Objetivo e entregável

Gere **um único arquivo `.html`** contendo a proposta comercial completa. Sem dependências externas obrigatórias (o arquivo tem que abrir sozinho, offline). Deve ficar bom na tela **e** ao imprimir/salvar como PDF.

---

## 3. Contexto — quem é o proponente (eu)

Sou engenheiro de software especializado em soluções para a indústria, principalmente metal-mecânica. Já desenvolvi sistemas de controle de processos a partir de ordens de fabricação, controle de estoque siderúrgico e controle de horas operacionais. Tenho experiência em **PCP e Engenharia de Automação**.

Meu maior trabalho foi um sistema que controlava todo o processo dentro da fábrica a partir das ordens de fabricação. Resultados: o **operacional** passou a enxergar onde estava cada item, a **gestão** passou a ver o nível exato de prontidão de cada produto/máquina, além de uma série de dashboards e benefícios. Esse histórico é a prova de que já resolvi esse tipo de problema antes — use isso como credibilidade na proposta, sem exagerar.

---

## 4. Contexto — o cliente e a dor dele

- Empresa que fabrica **selecionadores de frutas**. Cerca de **20 funcionários**. Pequena, mas atende o Brasil inteiro.
- **Hoje não há controle de praticamente nada.** O projeto da máquina é criado num aplicativo de engenharia (tipo AutoCAD). A partir dele, imprimem apenas os conjuntos/estruturas maiores, e os montadores se guiam por isso.
- **Não fazem controle de estoque para previsão** — e isso **não é dor crítica**, porque o volume de produção é baixo. *Não priorizar estoque.*
- A empresa faz basicamente a **montagem**. Corte, usinagem e outros processos são **terceirizados**. Falta controle do que vai e volta da terceirização — **isso é uma dor estrutural real**, já que a maior parte da produção passa por terceiros.
- **A dor central, nas palavras do cliente:** *"não consigo cobrar meus funcionários porque não tenho um processo definido para cobrar."* Isso é um problema de **responsabilização (accountability)**, não só de visibilidade.
- O cliente também demonstrou interesse em **notificações/registro de não conformidades internas**.

---

## 5. A solução proposta (o plano de ação, em resumo)

Um software **flexível e independente** (não depende de outros sistemas e outros não dependem dele — funcionamento garantido) que:

1. **Importa a estrutura da máquina** direto do aplicativo de engenharia do cliente e gera a árvore de **ordens de fabricação (OFs)**, relacionando cada OF ao conjunto e à ordem-mãe.
2. Define uma **pessoa responsável pela impressão e distribuição** das OFs (com desenho de identificação quando necessário).
3. Permite que os **montadores apontem o andamento** do trabalho, com estoque separado e, opcionalmente, **localização por "boxes"** dentro da empresa.
4. **Controla a terceirização:** registra saída para o terceiro, retorno, e o **tempo que cada item ficou em cada terceiro**.
5. **Dashboard** com rastreabilidade da fabricação e status de cada projeto.
6. Módulo **opcional / futuro** (não entra agora): definir os processos de cada OF para comparar **expectativa × realidade** por setor.

---

## 6. Inteligência estratégica que a proposta DEVE incorporar

> Estas são as correções e melhorias que dão qualidade à proposta. **Incorpore-as ao conteúdo** — não as liste como "observações do consultor", e sim traduza-as em como a proposta é escrita e faseada.

1. **Resolver accountability, não só visibilidade.** A dor é "não consigo cobrar". Por isso, **toda OF deve ter RESPONSÁVEL e PRAZO**, e o dashboard deve mostrar claramente: no prazo / atrasado / parado. É isso que transforma um "sistema de rastreio" (onde está) num "sistema de PCP" (está no prazo? de quem é a bola?).

2. **A terceirização é a porta de entrada.** É apontada por **uma única pessoa** (quem despacha e recebe), tem baixíssimo atrito de adoção e ataca uma dor estrutural. Posicione o controle de terceirização como o **primeiro grande ganho** da proposta.

3. **Adoção com atrito quase zero.** Apontamento por QR code / código de barras na OF impressa + toque em tablet ("iniciei / terminei"). Deixe explícito que o sistema é pensado para o chão de fábrica não abandonar o uso.

4. **Software não cria processo sozinho.** A entrega é ~40% ferramenta e ~60% desenho de processo + gestão da mudança. Posicione o **desenho do processo mínimo como parte do serviço** (isso é valor cobrável e diferencial), não como algo que "emerge do uso".

5. **O maior risco técnico é a exportação do CAD.** Antes de qualquer preço fechado do projeto completo, é preciso validar a extração da estrutura com um projeto real do cliente. Por isso a proposta começa com uma **Fase 0 — Descoberta paga e curta**.

6. **Indicadores desde o início:** entrega no prazo (OTD), tempo médio em cada terceiro e quantidade de trabalho parado.

7. **Não priorizar estoque detalhado nem boxes na v1.** O próprio cliente disse que estoque não é dor. Deixe explícito no "fora de escopo da v1".

---

## 7. Estrutura obrigatória da proposta (seções do HTML)

Gere o HTML com estas seções, nesta ordem:

1. **Capa / cabeçalho** — título da proposta, nome do cliente, nome do proponente, data.
2. **O problema (na língua do cliente)** — 3 a 5 frases descrevendo a realidade atual dele: não consegue cobrar por falta de processo, não sabe o que está em terceiro nem há quanto tempo, não tem visibilidade das entregas. **Não começar por arquitetura ou módulos.**
3. **A solução em uma frase** — visão geral simples e direta.
4. **Antes → Depois** — uma tabela ou dois blocos comparando "Como é hoje" e "Como fica". Concreto, sem jargão.
5. **Como funciona** — o fluxo em passos simples: importar estrutura → gerar OFs (com responsável e prazo) → imprimir/distribuir → apontar → controlar terceirização → dashboard.
6. **Fases do projeto:**
   - **Fase 0 — Descoberta (curta e paga):** validar a exportação do CAD com um projeto real + desenhar o processo mínimo. Justificar que isso protege o cliente de retrabalho e permite precificar o resto com precisão.
   - **Fase 1 — MVP:** importar/cadastrar estrutura → OFs com responsável e prazo → impressão e distribuição → apontamento simples (não iniciado / em andamento / concluído) → **controle de terceirização** (saiu / voltou / tempo fora) → dashboard com status e atraso.
   - **Fase 2 — Evolução (futuro):** não conformidades, comparativo expectativa × realidade por setor, estoque detalhado e boxes de localização.
7. **O que NÃO está incluído na v1** — estoque detalhado, boxes, comparativo de tempo por processo. Explícito, para proteger o escopo.
8. **Como vamos medir sucesso** — métricas combinadas: 100% das OFs com status em tempo real; tempo médio em terceiros medido; entregas no prazo (OTD).
9. **Modelo de trabalho e investimento** — deixar claro, em linguagem de cliente, que:
   - a contratação é de **prestação de serviço** (não é compra de software);
   - o cliente tem **direito de uso pleno do sistema** enquanto for cliente ativo, e **seus dados são sempre dele e exportáveis**;
   - a **hospedagem/infraestrutura é custeada pelo cliente**, operada pelo proponente (custo repassado — na mensalidade ou à parte);
   - o valor é uma **condição especial por ser o primeiro projeto (piloto)**.
   - Usar os valores das variáveis ou `[A DEFINIR]`. **Não inserir cláusula jurídica extensa** aqui — isto é uma proposta comercial, não o contrato; basta deixar o modelo claro em uma ou duas frases amigáveis.
10. **Próximos passos** — chamada clara para iniciar pela Fase 0.
11. **Rodapé** — contato do proponente.

---

## 8. Diretrizes de conteúdo e tom

- Português do Brasil, tom profissional e direto, **acessível a um dono de indústria não técnico**.
- Traduza termos técnicos: "OF" → explicar como "ordem de fabricação"; evite jargão de software.
- Frases curtas. Sem encher linguiça. Cada seção deve caber numa leitura rápida.
- Venda **resultado** ("você vai saber exatamente o que está em cada terceiro e há quanto tempo"), não funcionalidade ("o sistema tem uma tabela de terceirização").
- Seja honesto sobre a Fase 0: ela existe porque parte do sucesso depende de validar a integração com o CAD deles.

---

## 9. Diretrizes técnicas do HTML

- **Arquivo único `.html`**, autossuficiente, que abre offline. CSS embutido em `<style>`. Nada de dependências externas obrigatórias; se usar fonte do Google Fonts, garanta um fallback de fonte do sistema.
- **Sem JavaScript** a menos que seja essencial — é um documento, não um app.
- **Responsivo** (bom no notebook e no celular) e, principalmente, **bom para impressão/PDF**: inclua regras `@media print` (quebra de página sensata entre seções, cores que não somem no branco, esconder elementos decorativos pesados).
- Design **limpo e sóbrio**, cara de documento de engenharia/industrial confiável: bastante respiro (espaço em branco), hierarquia clara de títulos, uma cor de destaque discreta, tabelas legíveis. Nada de visual "template genérico de startup", nada de excesso de gradiente/emoji.
- Largura de leitura confortável (conteúdo centralizado, ~800px de coluna de texto).
- Tabelas para "Antes → Depois" e para as fases/escopo.
- Acessível: bom contraste, tamanhos de fonte legíveis.

---

## 10. Regras críticas (não violar)

- **NUNCA invente preços, prazos ou nome do cliente.** Onde faltar, use `[A DEFINIR]` de forma visível.
- **Não prometa o que está fora da v1.** Estoque detalhado e boxes ficam explicitamente na Fase 2 / fora de escopo.
- **Não trate o desenho de processo como automático.** Deixe claro que faz parte do serviço.
- **Modelo é prestação de serviço, não venda de software.** Nunca diga que "o cliente compra o sistema" nem que "o software passa a ser dele". O correto: contrata um serviço, tem uso pleno enquanto cliente, e os **dados** são dele.
- **Não prometa uso vitalício/gratuito do software.** O uso vale enquanto ele for cliente ativo do serviço; só os dados são perpétuos e exportáveis.
- **Não invente cláusulas contratuais.** A proposta apenas resume o modelo em linguagem simples; o contrato é um documento à parte.
- Entregue **apenas o arquivo HTML final**, pronto para copiar/salvar.