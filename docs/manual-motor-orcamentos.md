# Manual Técnico — Motor de Geração de Orçamentos (Propostas Comerciais)

> Documento de referência para entender, manter e **reimplementar em outro sistema** o gerador de orçamentos/propostas do ERP Elevate. Cobre o motor de blocos dinâmicos, o mecanismo de edição inline ("clique para editar"), o contrato de API e uma lista priorizada de melhorias para uma nova versão.

**Escopo analisado:** `/orcamento/[slug]` (página pública da proposta) + `/dashboard/projects/budgets` (CRUD de metadados no painel administrativo).

**Stack de referência:** Next.js 16 (App Router) · React 19 · TanStack Query · Axios · TypeScript.

---

## Sumário

1. [Visão geral](#1-visão-geral)
2. [Arquitetura e fluxo de dados](#2-arquitetura-e-fluxo-de-dados)
3. [Modelo de dados](#3-modelo-de-dados)
4. [O motor de blocos dinâmicos](#4-o-motor-de-blocos-dinâmicos)
5. [Sistema de templates padrão](#5-sistema-de-templates-padrão)
6. [Mecanismo de edição inline (click-to-edit)](#6-mecanismo-de-edição-inline-click-to-edit)
7. [Contrato de API](#7-contrato-de-api)
8. [Guia de implementação em outro sistema](#8-guia-de-implementação-em-outro-sistema)
9. [Pontos de melhoria para a nova versão](#9-pontos-de-melhoria-para-a-nova-versão)
10. [Anexo — `docs/proposta-rb.html`](#10-anexo--docsproposta-rbhtml)

---

## 1. Visão Geral

O gerador de orçamentos é uma ferramenta que transforma um registro `Budget` (nome, cliente, projeto, valor, tipo) em uma **página de proposta comercial navegável e visualmente rica**, publicada em uma URL pública (`/orcamento/{slug}`) que pode ser enviada diretamente para o cliente.

O diferencial arquitetural — e o motivo deste manual — é que a proposta **não é um template HTML fixo com poucos campos de texto substituíveis**. Ela é construída a partir de uma lista ordenada de "blocos" (`blocks[]`), onde cada bloco tem um `type` (ex.: `hero`, `servicos`, `preco`, `timeline`) e um objeto `data` com o formato específico daquele tipo. Isso permite que:

- A **ordem das seções** da proposta seja definida pelo backend (ou por quem edita), não pelo código do frontend.
- **Novos tipos de bloco** possam ser adicionados sem alterar o "esqueleto" da página — apenas o backend precisa passar a enviar objetos com o novo `type`, e o frontend precisa apenas registrar um componente correspondente.
- Cada proposta possa ter uma composição de seções **completamente diferente** de outra, mesmo dentro do mesmo produto (por exemplo, uma proposta de "SOFTWARE" e uma de "AUDIOVISUAL" têm conjuntos de blocos distintos).
- O **mesmo JSON** sirva tanto para renderizar (somente leitura) quanto para editar (modo admin), sem duas representações de dados diferentes.

Além do motor de renderização, a ferramenta permite que um usuário **administrador edite o conteúdo diretamente na página pública**, clicando em qualquer texto, sem precisar de um formulário/dashboard separado para o conteúdo da proposta (o dashboard só edita metadados: nome, cliente, valor, tipo, slug).

---

## 2. Arquitetura e Fluxo de Dados

### 2.1 Visão macro

```mermaid
flowchart TB
    subgraph dashboardArea [Dashboard administrativo]
        BudgetModal["BudgetModal (metadados)"]
        BudgetList["Lista de Orçamentos"]
    end

    subgraph backendArea [Backend externo]
        API["API REST /budgets"]
        DB["Banco de dados"]
    end

    subgraph publicArea [Pagina publica da proposta]
        ServerPage["page.tsx (Server Component, metadata)"]
        ClientFetch["OrcamentoPageClient (fetch por slug)"]
        ViewClient["BudgetViewClient (normaliza + estado de edicao)"]
        Renderer["BlockRenderer (type => componente)"]
        Blocks["Componentes de bloco (Hero, Servicos, Preco, ...)"]
    end

    BudgetModal -->|"POST/PUT /budgets"| API
    BudgetList -->|"GET /budgets"| API
    API --> DB

    ServerPage -->|"GET /budgets/slug/:slug (metadata SEO)"| API
    ClientFetch -->|"GET /budgets/slug/:slug"| API
    ClientFetch --> ViewClient
    ViewClient --> Renderer
    Renderer --> Blocks
    Blocks -->|"onChange (local)"| ViewClient
    ViewClient -->|"PUT /budgets/:id { content }"| API
```

### 2.2 Passo a passo

1. **Criação (dashboard).** Um admin cria o orçamento em `/dashboard/projects/budgets` via `BudgetModal`. Isso gera um registro com metadados (nome, cliente, projeto, valor, tipo) e um `slug` único (`cliente-projeto-timestamp`). Nesse momento **não existe `content`** — a proposta ainda não tem blocos definidos.
2. **Publicação/visualização.** O link `Ver proposta` leva a `/orcamento/{slug}`.
3. **Carregamento server-side (SEO).** `page.tsx` roda no servidor e busca o orçamento apenas para gerar `<title>` / `<meta>` (Open Graph), via `getBudgetServerLookup`.
4. **Carregamento client-side (conteúdo).** `OrcamentoPageClient` busca o mesmo recurso novamente no cliente via TanStack Query (`GET /budgets/slug/:slug`) — **é uma segunda chamada de rede duplicada** (ver seção 9).
5. **Normalização.** `BudgetViewClient` recebe o `Budget` e:
   - Se `content` existir, faz `parse` (pode vir como string JSON ou já como objeto).
   - Se `content` for nulo/vazio, usa o **template padrão** correspondente ao `Budget.type` (SOFTWARE ou AUDIOVISUAL).
   - Enriquece imagens de portfólio ausentes usando dados do template como fallback.
6. **Renderização.** `BlockRenderer` itera `content.blocks` e, para cada item, escolhe o componente React baseado em `block.type`.
7. **Edição (opcional, se admin).** Cada campo de texto é envolvido por `EditableField`; clicar ativa edição local; o estado fica em memória no componente `BudgetViewClient`.
8. **Persistência.** Um botão flutuante "Salvar alterações" aparece quando há diferenças (`isDirty`); ao clicar, todo o objeto `content` é serializado como string JSON e enviado em um único `PUT /budgets/:id`.

---

## 3. Modelo de Dados

### 3.1 Entidade `Budget`

```typescript
interface Budget {
  id: string;
  name: string;
  slug?: string | null;
  description?: string | null;
  value: number;
  type?: BudgetType | null;        // "SOFTWARE" | "AUDIOVISUAL"
  client?: string | null;
  project?: string | null;
  content?: BudgetContent | null;  // <- aqui vive o motor dinâmico
  createdAt: string;
  updatedAt: string;
}
```

- Os campos de topo (`name`, `client`, `value`, `type`, `slug`, `description`) são os **metadados administrativos**, editados no dashboard, com formulário fixo (React Hook Form).
- `content` é o **payload dinâmico** — o corpo real da proposta — e é onde o motor de blocos atua.

### 3.2 Por que `content` pode ser string OU objeto

O backend/armazenamento trata `content` como texto (serializado), mas o frontend trabalha com ele como objeto tipado. Por isso existe uma etapa de normalização obrigatória em qualquer client que consumir esse dado:

```typescript
function normalizeContent(raw: unknown): BudgetContent | null {
  if (raw == null) return null;
  const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
  if (typeof parsed !== "object" || !Array.isArray(parsed.blocks)) return null;
  return parsed as BudgetContent;
}
```

**Regra de contrato:** ao salvar, sempre envie `content` como **string JSON** (`JSON.stringify(content)`); ao ler, sempre tente `JSON.parse` se for string antes de usar. Isso deve ser padronizado (idealmente o backend deveria aceitar/devolver sempre o mesmo formato — ver melhoria correspondente).

---

## 4. O Motor de Blocos Dinâmicos

### 4.1 Estrutura geral

```json
{
  "blocks": [
    { "type": "hero", "data": { "titulo": "..." } },
    { "type": "sobre_empresa", "data": { "descricao": "..." } },
    { "type": "servicos", "data": { "itens": [ /* ... */ ] } }
  ]
}
```

- `BudgetContent.blocks` é um **array ordenado**. A ordem do array é a ordem visual da página — não existe um campo separado de "posição" ou "ordem".
- Cada elemento é uma **union discriminada por `type`** (TypeScript): o compilador (e, em runtime, um `switch`) usa o valor de `type` para saber qual formato `data` esperar e qual componente renderizar.
- Um `type` desconhecido (não mapeado) resulta em `null` — a página simplesmente **não renderiza aquele bloco**, sem erro visível. Isso é uma proteção contra tipos desconhecidos, mas também mascara erros de digitação no `type` vindos do backend.

```typescript
type BudgetBlock =
  | { type: "hero"; data: HeroBlockData }
  | { type: "sobre_empresa"; data: SobreEmpresaBlockData }
  | { type: "projeto"; data: ProjetoBlockData }
  | { type: "servicos"; data: ServicosBlockData }
  | { type: "timeline"; data: TimelineBlockData }
  | { type: "preco"; data: PrecoBlockData }
  | { type: "depoimentos"; data: DepoimentosBlockData }
  | { type: "galeria"; data: GaleriaBlockData }
  | { type: "portfolio"; data: PortfolioBlockData }
  | { type: "equipe"; data: EquipeBlockData }
  | { type: "cta"; data: CtaBlockData }
  | { type: "texto"; data: TextoBlockData }
  | { type: "customizacao"; data: CustomizacaoBlockData }
  | { type: "incluso"; data: InclusoBlockData };

interface BudgetContent {
  blocks: BudgetBlock[];
}
```

### 4.2 O "renderer" — coração do motor

O componente `BlockRenderer` é a peça central: é um `switch`/mapa que traduz `type` → componente React, sem nenhum `if` sobre o conteúdo do produto/proposta. Isso é o que torna o motor "moldável": **adicionar uma seção nova = adicionar um `type` novo**, sem tocar no restante do pipeline.

```typescript
function renderBlock(block: BudgetBlock, index: number, ctx: RenderContext) {
  switch (block.type) {
    case "hero": return <HeroBlock data={block.data} {...ctx} />;
    case "sobre_empresa": return <SobreEmpresaBlock data={block.data} {...ctx} />;
    case "projeto": return <ProjetoBlock data={block.data} {...ctx} />;
    case "servicos": return <ServicosBlock data={block.data} {...ctx} />;
    case "timeline": return <TimelineBlock data={block.data} {...ctx} />;
    case "preco": return <PrecoBlock data={block.data} {...ctx} />;
    case "depoimentos": return <DepoimentosBlock data={block.data} {...ctx} />;
    case "galeria": return <GaleriaBlock data={block.data} {...ctx} />;
    case "portfolio": return <PortfolioBlock data={block.data} {...ctx} />;
    case "equipe": return <EquipeBlock data={block.data} {...ctx} />;
    case "cta": return <CtaBlock data={block.data} {...ctx} />;
    case "texto": return <TextoBlock data={block.data} {...ctx} />;
    case "customizacao": return <CustomizacaoBlock data={block.data} {...ctx} />;
    case "incluso": return <InclusoBlock data={block.data} {...ctx} />;
    default: return null; // tipo desconhecido -> não renderiza nada
  }
}
```

Cada bloco recebe também `index` (posição no array, usada para reportar mudanças de volta) e um callback `onChange(newData)` que o bloco chama sempre que um campo interno é editado.

### 4.3 Catálogo completo dos 14 tipos de bloco

| `type` | Campo obrigatório principal | Demais campos | Observações |
|---|---|---|---|
| `hero` | `titulo` | `subtitulo`, `cliente`, `imagem`, `badge`, `projeto`, `data`, `investimento` (string, ex. `"R$ 18.500"`), `prazo`, `entregas` | Capa da proposta. `investimento`/`prazo`/`entregas` são **strings de exibição**, não números — cuidado ao migrar para cálculos. |
| `sobre_empresa` | `descricao` | `titulo`, `foto`, `missao`, `destaques[]` (legado), `diferenciais[]` (preferido) | Existem dois campos concorrentes para a mesma coisa (`destaques` vs `diferenciais`). |
| `projeto` | `descricao` | `titulo`, `imagem`, `introducao`, `estatisticas[]` (`{valor, legenda}`), `capitulos[]` (`{titulo, corpo, pontos?}`), `objetivos[]`/`desafios[]` (legado, migrados automaticamente para `capitulos`) | Contém lógica de compatibilidade retroativa (ver 4.4). |
| `servicos` | `itens[]` (ou `servicos[]`, alias legado) | `titulo`, `subtitulo` | Item: `{ titulo?, nome?, descricao?, icone? }`. Único bloco com **CRUD próprio** (adicionar/remover cards) e **salvamento imediato**. |
| `timeline` | `etapas[]` | `titulo` | Etapa: `{ fase, descricao, duracao }`. |
| `preco` | `pacotes[]` | `titulo`, `subtitulo`, `observacao` | Pacote: `{ nome, descricao?, valor (number), moeda?, parcelas?, inclui[] (string[]), destaque? (boolean) }`. Único bloco com **valor numérico real**. |
| `depoimentos` | `itens[]` | `titulo` | Item: `{ texto, autor, cargo?, foto? }`. |
| `galeria` | `imagens[]` | `titulo` | Imagem: `{ url, legenda? }`. |
| `portfolio` | `itens[]` | `titulo`, `subtitulo` | Item: `{ titulo, descricao?, url?, imagem?, tags? }`. |
| `equipe` | `membros[]` | `titulo` | Membro: `{ nome, cargo?, foto?, bio? }`. |
| `cta` | `titulo` | `subtitulo`, `botaoTexto`, `botaoUrl`, `whatsapp`, `email` | Chamada final para ação/contato. |
| `texto` | `conteudo` | `titulo` | Bloco de texto livre — o mais "genérico" de todos. |
| `customizacao` | — | `titulo`, `subtitulo` | **Atenção:** o restante do visual deste bloco é hard-coded no componente; o JSON só controla título/subtítulo (dívida técnica, ver seção 9). |
| `incluso` | `itens[]` | `titulo`, `subtitulo`, `produtoTitulo`, `produtoDescricao`, `urlExemplo`, `nota` | Item (`InclusoAparato`): `{ titulo, descricao, tipo? ("email"\|"arte"\|"google"\|"avaliacao"\|"treino"\|"default"), detalhe? }`. |

### 4.4 Compatibilidade retroativa dentro de um bloco

Alguns blocos suportam **dois formatos de dado ao mesmo tempo**, migrando o formato antigo para o novo em tempo de renderização — sem exigir migração de dados no backend. Exemplo real (`projeto`):

```typescript
function getChapters(data: ProjetoBlockData) {
  if (data.capitulos?.length) return data.capitulos; // formato novo
  const objs = data.objetivos ?? [];                  // formato antigo
  return objs.map((corpo, i) => {
    const first = corpo.trim().split(/[.!?\n]/)[0]?.trim() ?? "";
    return {
      titulo: first.length > 0 && first.length <= 80 ? first : `Capítulo ${i + 1}`,
      corpo,
      pontos: data.desafios?.[i]?.trim() ? [data.desafios[i]] : undefined,
    };
  });
}
```

Isso é útil para evolução de schema sem quebrar propostas antigas, mas gera **duas fontes de verdade** para o mesmo dado (ver melhoria na seção 9).

---

## 5. Sistema de Templates Padrão

Quando um `Budget` ainda não tem `content` salvo (proposta recém-criada), o motor não mostra uma página vazia: ele **preenche automaticamente** um conjunto de blocos padrão, escolhido pelo `Budget.type`:

```typescript
function getBudgetTemplateByType(type: BudgetType | null | undefined, budget: Budget): BudgetContent | null {
  if (type === BudgetType.SOFTWARE) return softwareTemplate(budget);
  if (type === BudgetType.AUDIOVISUAL) return audiovisualTemplate(budget);
  return null; // sem tipo definido -> nenhum template -> tela de "vazio"
}
```

| Tipo | Ordem de blocos do template |
|---|---|
| `SOFTWARE` | `hero` → `sobre_empresa` → `projeto` → `portfolio` → `customizacao` → `timeline` → `incluso` → `preco` → `cta` |
| `AUDIOVISUAL` | `hero` → `projeto` → `portfolio` → `servicos` → `timeline` → `preco` → `cta` |

Isso é exatamente o mecanismo que dá a sensação descrita pelo usuário — "os campos não são fixos, conforme vou adicionando no backend o JSON vai se moldando": o **tipo do orçamento decide a composição inicial**, e a partir daí o admin edita livremente o JSON, que passa a divergir do template.

**Importante:** o template só existe em memória no frontend até a primeira gravação. Se o admin nunca clicar "Salvar", o backend nunca chega a ter esse `content` — a próxima visita recomeça do template (comportamento correto, mas frágil, ver seção 9).

---

## 6. Mecanismo de Edição Inline (click-to-edit)

### 6.1 Controle de acesso

A edição só é habilitada quando:

```typescript
const isAdmin = !!user && user.level === UserLevel.ADMIN;
```

Para não-admins, o mesmo componente `EditableField` degrada graciosamente para uma tag estática (sem `onClick`, sem estilos de hover de edição):

```typescript
if (!isAdmin) return <Tag className={className}>{value}</Tag>;
```

> **Atenção de segurança:** esse gate é só de UI. A proteção real precisa existir no backend (validar nível do usuário no `PUT /budgets/:id`), pois um usuário mal-intencionado pode chamar a API diretamente.

### 6.2 O componente `EditableField`

Peça reutilizável usada em praticamente todo texto da proposta:

```typescript
function EditableField({
  value, onChange, isAdmin, multiline = false,
  placeholder = "Clique para editar", tag: Tag = "span", allowEmpty = false,
}: EditableFieldProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  function commit() {
    const trimmed = draft.trim();
    const next = allowEmpty ? trimmed : (trimmed || value); // não permite esvaziar sem allowEmpty
    setDraft(next);
    onChange(next); // atualização LOCAL — nenhuma chamada de rede aqui
    setEditing(false);
  }

  if (!isAdmin) return <Tag>{value}</Tag>;

  return editing
    ? (multiline
        ? <textarea value={draft} onChange={e => setDraft(e.target.value)} onBlur={commit} autoFocus />
        : <input value={draft} onChange={e => setDraft(e.target.value)} onBlur={commit}
                 onKeyDown={e => e.key === "Enter" && commit()} autoFocus />)
    : <Tag onClick={() => setEditing(true)}>{value || placeholder}</Tag>;
}
```

Pontos-chave do design:

- **Clique → input/textarea → blur salva localmente.** Não existe debounce nem chamada de API por campo — o "salvar" de fato é sempre em lote (seção 6.3).
- **`onChange` sobe pela árvore**: bloco individual → `BlockRenderer` → `BudgetViewClient`, sempre substituindo o objeto `data` inteiro daquele bloco (`{ ...data, [campo]: novoValor }`), nunca fazendo PATCH parcial.
- **Enter confirma em campos de linha única**; em multiline, só o blur confirma (para permitir Enter = nova linha).

### 6.3 Estado, "dirty check" e salvamento em lote

`BudgetViewClient` mantém dois estados:

```typescript
const [content, setContent] = useState<BudgetContent | null>(initial);       // rascunho em edição
const [savedContent, setSavedContent] = useState<BudgetContent | null>(...); // última versão confirmada pelo servidor

const isDirty = isAdmin && content !== null
  && JSON.stringify(content) !== JSON.stringify(savedContent);
```

Fluxo:

1. Qualquer edição de campo → `handleBlockChange(index, novoData)` → atualiza `content` (nunca toca `savedContent`).
2. `isDirty` vira `true` → aparece uma barra flutuante fixa com **"Descartar"** e **"Salvar alterações"**.
3. **Salvar alterações** → `handleSave()`:
   ```typescript
   await api.put(`/budgets/${budget.id}`, { content: JSON.stringify(content) });
   setSavedContent(content);
   ```
   Todo o objeto `content` (todos os blocos) é reenviado de uma vez — não há diff/patch por campo ou por bloco.
4. **Descartar** → `setContent(savedContent)` (volta para a última versão persistida).

### 6.4 Caso especial: bloco `servicos` (salvamento imediato)

Diferente de todos os outros, o bloco de Serviços tem um modo "Gerenciar cards" (overlay com lista editável, permitindo adicionar/remover itens) que **salva imediatamente** ao confirmar, sem esperar o botão global:

```typescript
async function handleBlockSave(index: number, newData: ServicosBlockData) {
  const nextContent = { ...content, blocks: content.blocks.map((b, i) => i === index ? { ...b, data: newData } : b) };
  await api.put(`/budgets/${budget.id}`, { content: JSON.stringify(nextContent) });
  window.location.reload(); // recarrega a página inteira
}
```

Esse é um padrão **inconsistente** com o resto do sistema (ver seção 9) — vale a pena unificar na reimplementação.

---

## 7. Contrato de API

Todas as chamadas usam uma instância Axios com `baseURL` apontando para a API externa e injeção de token via interceptor de request.

| Método | Endpoint | Quem chama | Payload / Resposta |
|---|---|---|---|
| `GET` | `/budgets` | Dashboard (listagem); fallback do lookup de slug | `Budget[]` |
| `GET` | `/budgets/slug/:slug` | Página pública (server + client) | `Budget` (com `content` string ou objeto) |
| `POST` | `/budgets` | `BudgetModal` (criar) | `{ name, slug, description, value, type, client, project }` → `Budget` |
| `PUT` | `/budgets/:id` | `BudgetModal` (editar metadados) **e** `BudgetViewClient` (editar conteúdo) | Metadados: `{ name, slug, ... }`. Conteúdo: `{ content: "<json stringificado>" }` |
| `DELETE` | `/budgets/:id` | Dashboard (excluir) | — |
| `GET` | `/files/budget/:id` | Painel de anexos (implementado mas não conectado ao `BudgetModal`) | Lista de arquivos |

**Observação de design:** o mesmo endpoint `PUT /budgets/:id` serve tanto para editar metadados quanto conteúdo — o backend precisa aceitar atualização parcial (só os campos enviados), o que já parece ser o comportamento assumido pelo frontend.

---

## 8. Guia de Implementação em Outro Sistema

Passo a passo prescritivo para recriar esse motor do zero em outra stack, preservando os pontos fortes e já corrigindo as fragilidades conhecidas (seção 9).

### Passo 1 — Definir o schema de blocos como contrato explícito

Não confie apenas em tipos TypeScript (que não existem em runtime). Defina o schema com uma biblioteca de validação (ex. **Zod**) e derive os tipos TypeScript a partir dele:

```typescript
import { z } from "zod";

const HeroBlockSchema = z.object({
  type: z.literal("hero"),
  data: z.object({
    titulo: z.string().min(1),
    subtitulo: z.string().optional(),
    // ...
  }),
});

const BudgetBlockSchema = z.discriminatedUnion("type", [
  HeroBlockSchema,
  ServicosBlockSchema,
  PrecoBlockSchema,
  // ...
]);

const BudgetContentSchema = z.object({
  blocks: z.array(BudgetBlockSchema),
});
```

Valide **na leitura** (ao receber do backend, antes de renderizar) e **na escrita** (antes de enviar o PUT). Isso resolve a maior fragilidade da versão atual (ausência total de validação de runtime).

### Passo 2 — Registrar blocos em um "registry", não em um switch gigante

Em vez de um `switch` hardcoded, use um mapa de registro — isso facilita adicionar blocos novos como plugins, sem editar um arquivo central:

```typescript
type BlockComponent<T> = React.ComponentType<{ data: T; isAdmin: boolean; onChange: (d: T) => void }>;

const BLOCK_REGISTRY: Record<string, BlockComponent<any>> = {
  hero: HeroBlock,
  servicos: ServicosBlock,
  preco: PrecoBlock,
  // ... registrar novos tipos aqui, inclusive vindos de módulos/plugins externos
};

function renderBlock(block: BudgetBlock, index: number, ctx: RenderContext) {
  const Component = BLOCK_REGISTRY[block.type];
  if (!Component) {
    console.warn(`Tipo de bloco desconhecido: ${block.type}`);
    return <UnknownBlockFallback type={block.type} />; // visível para o admin, não silencioso
  }
  return <Component data={block.data} {...ctx} />;
}
```

### Passo 3 — Um único componente de campo editável, com variantes

Implemente o equivalente a `EditableField` cobrindo: texto simples, texto multilinha, número, moeda, data, seleção (enum), lista de strings, lista de objetos (sub-formulário). O ponto central é: **edição sempre atualiza estado local em memória, nunca dispara rede por campo.**

Sugestão de assinatura genérica:

```typescript
type FieldType = "text" | "textarea" | "number" | "currency" | "date" | "select" | "list" | "list-of-objects";

interface EditableFieldProps<T> {
  value: T;
  type: FieldType;
  onChange: (value: T) => void;
  isAdmin: boolean;
  options?: string[];       // para "select"
  itemSchema?: ZodSchema;   // para "list-of-objects"
}
```

### Passo 4 — Estado de edição com dirty-check estável

Não use `JSON.stringify` para comparação de igualdade (é sensível à ordem de chaves e não escala bem). Prefira uma comparação estrutural estável (ex. `fast-deep-equal`, ou normalizar chaves antes de comparar) ou, melhor ainda, um **contador de revisão**/`dirtyFlag` setado explicitamente em cada `onChange`, resetado apenas no sucesso do save.

```typescript
const [content, setContent] = useState<BudgetContent>(initial);
const [isDirty, setIsDirty] = useState(false);

function handleBlockChange(index: number, newData: unknown) {
  setContent(prev => ({ ...prev, blocks: prev.blocks.map((b, i) => i === index ? { ...b, data: newData } : b) }));
  setIsDirty(true);
}
```

### Passo 5 — Persistência: patch versionado, não overwrite total

Em vez de reenviar o `content` inteiro a cada save (o que causa perda de dados em edições concorrentes), estruture o backend para aceitar:

- Um **patch por bloco** (`PATCH /budgets/:id/blocks/:blockIndex`), ou
- Um **envio otimista com controle de versão** (`If-Match`/`version` no payload; backend rejeita se a versão estiver desatualizada).

Mesmo mantendo o "salvar tudo de uma vez" por simplicidade inicial, sempre use um **updater funcional** (`setContent(prev => ...)`) para nunca depender de uma cópia de `content` capturada em closure antiga (esse foi um bug real identificado na implementação atual, seção 9).

### Passo 6 — Templates como "seed", não como fallback silencioso

Ao criar uma proposta nova, **grave imediatamente** o template inicial no backend (ao invés de gerá-lo apenas em memória no frontend). Isso evita o estado ambíguo "tem conteúdo mas não está salvo" e torna o dirty-check confiável desde o primeiro carregamento.

### Passo 7 — Permissões e proteção no backend

Trate o nível de usuário (`ADMIN`) como controle de UI apenas. O backend deve validar, no endpoint de escrita, se o usuário autenticado tem permissão de editar aquele orçamento (por token, não por confiar em uma flag enviada pelo cliente).

### Passo 8 — Editor visual de estrutura (opcional, mas recomendado)

Para realmente entregar "o JSON se molda conforme adiciono no backend", vale complementar com uma **UI de composição de blocos** no dashboard: adicionar bloco, remover bloco, reordenar (drag-and-drop) — hoje isso só é possível editando o JSON manualmente/via backend, não pela interface.

---

## 9. Pontos de Melhoria para a Nova Versão

Lista consolidada das fragilidades identificadas na implementação atual, priorizada por impacto.

### Prioridade Alta (corrigir antes de replicar)

1. **Ausência de validação de schema em runtime.** `normalizeContent` só verifica se `blocks` é um array; um bloco malformado pode quebrar a renderização. → Adotar Zod (ou JSON Schema) na leitura e na escrita.
2. **Closure obsoleta no salvamento do bloco Serviços.** `handleBlockSave` usa o `content` capturado no momento do render, não um updater funcional — edições concorrentes em outros blocos podem ser perdidas ao salvar Serviços. → Sempre usar `setContent(prev => ...)`.
3. **Estado ambíguo entre "sem conteúdo", "template em memória" e "salvo".** Quando não há `content` salvo, `savedContent` fica `null`, mas `content` já é o template — isso faz `isDirty` ficar sempre `true` para admins e "Descartar" pode limpar a página. → Persistir o template como seed real no primeiro carregamento (Passo 6 do guia).
4. **Edição protegida só no frontend.** O gate de admin é 100% client-side. → Validar permissão no backend em toda escrita.
5. **Overwrite total do `content` a cada save**, sem diff nem controle de versão — duas abas/sessões editando ao mesmo tempo perdem dados uma da outra. → Patch por bloco ou controle de versão otimista.

### Prioridade Média

6. **Duas chamadas de rede para o mesmo recurso** (uma no server para metadata SEO, outra no client para o conteúdo) — desperdício e risco de inconsistência entre o que foi indexado e o que é exibido. → Unificar em uma única busca server-side com hidratação para o client (ou cache compartilhado).
7. **Fallback de busca por slug ineficiente**: se `GET /budgets/slug/:slug` falhar com algo diferente de 404, o código busca **todos** os orçamentos e filtra no cliente. → Corrigir/garantir o endpoint dedicado; remover fallback custoso.
8. **Campos legados duplicados dentro do mesmo bloco** (`destaques`/`diferenciais`, `itens`/`servicos`, `objetivos`/`desafios` vs `capitulos`) — ambíguo sobre qual campo é a fonte da verdade após múltiplas edições. → Migrar dados antigos de uma vez (script) e remover suporte a formato legado do código.
9. **Bloco `customizacao` majoritariamente hard-coded** — o JSON só controla título/subtítulo, o resto é fixo no componente, quebrando a promessa de "tudo é dado". → Migrar todo o conteúdo visual desse bloco para `data`.
10. **`window.location.reload()` após salvar o bloco Serviços** — abordagem grosseira que descarta qualquer outro estado de edição não salvo na página. → Atualizar estado local via resposta da API, sem reload completo.
11. **Tipo de bloco desconhecido falha silenciosamente** (`default: return null`) — dificulta debug quando o backend manda um `type` com erro de digitação. → Renderizar um fallback visível (só para admin) avisando "bloco desconhecido: X".
12. **Sem trilha de auditoria/versionamento** de propostas — não há histórico de quem editou o quê e quando, nem forma de restaurar uma versão anterior além do "Descartar" (que só volta para o último save). → Guardar histórico de versões (ex. tabela `budget_content_versions`) com autor e timestamp.

### Prioridade Baixa (qualidade/manutenção)

13. **Modo demo salva de verdade.** A página `/orcamento/demo` avisa que "nada será salvo", mas o botão de salvar ainda dispara um PUT (que falha silenciosamente no backend por ID inexistente). → Desabilitar de fato o save em modo demo.
14. **Código morto**: componente de navegação (`ProposalNav`) importado mas nunca renderizado; painel de anexos de arquivos implementado mas não conectado ao modal de edição de orçamento. → Remover ou finalizar a integração.
15. **Sem UI para reordenar/adicionar/remover blocos** — só é possível compor a estrutura da proposta editando o JSON diretamente no backend/banco. → Construir um editor de estrutura no dashboard (ver Passo 8 do guia).
16. **`investimento`/`prazo`/`entregas` no bloco `hero` são strings livres, não números/estruturas.** Impossibilita qualquer cálculo, formatação automática de moeda, ou consistência entre o bloco `hero` e o bloco `preco` (que usa `valor` numérico). → Padronizar esses campos como valores estruturados (número + unidade), formatando na exibição.
17. **Ausência de `loading.tsx` / `error.tsx` na rota** e página de 404 pouco usada (a lógica de "não encontrado" é tratada manualmente dentro do componente cliente, não via `notFound()` do Next.js). → Usar convenções nativas do App Router para esses estados.

---

## 10. Anexo — `docs/proposta-rb.html`

O arquivo `docs/proposta-rb.html` (e seu companheiro `docs/proposta-comercial-rb.pdf`) é um **mockup HTML estático e autocontido** (fontes embutidas em base64, CSS com media query de impressão), criado para um cliente específico (proposta industrial de "Sistema de Controle de Fabricação R&B"). Ele **não está conectado ao motor de blocos** descrito neste manual: não é gerado a partir de um `Budget.content`, não é servido por nenhuma rota Next.js, e não é lido por nenhum componente do motor.

Ele serve apenas como **referência de conteúdo e de estilo visual** (estrutura de seções como "problema", "solução", "processo", "antes/depois", "fases", "investimento") — útil como inspiração para futuros tipos de bloco (por exemplo, um bloco `antes_depois` ou `fora_de_escopo`), mas não deve ser confundido com uma segunda implementação do gerador de orçamentos.

**Recomendação:** se esse formato de proposta "documento único, imprimível" for um caso de uso recorrente, vale considerar um **modo de exportação/renderização estática** do próprio motor de blocos (gerar HTML/PDF a partir do mesmo `content` JSON), em vez de manter documentos avulsos desconectados do sistema.
