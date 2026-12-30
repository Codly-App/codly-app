# Codly App: regras do projeto

App web (Next.js 16, React 19, TypeScript) empacotado com Capacitor para Android e iOS. A API fica em outro repositório (`codly-api`). Siga estas regras em toda alteração, sem exceção.

## Arquitetura

- Exportação estática (`output: "export"`, já ativa no `next.config.ts`): não use Server Actions, rotas de API do Next nem SSR dinâmico. Toda página que lê a URL (`useSearchParams`) usa `Suspense`. Confira com `npm run build` antes de gerar o app de celular.
- O app nunca acessa o Firestore. É proibido importar `firebase/firestore` ou usar `getFirestore`, `getDoc`, `setDoc` e similares. Todo dado (perfil, XP, progresso, cursos, amigos, plano) vem da API via `src/lib/api.ts` (axios), com o token de login no cabeçalho `Authorization`.
- O login é do **Supabase Auth** (`src/lib/auth.ts` e `src/lib/supabase/client.ts`). O Firebase serve só para as notificações (`src/lib/firebase.ts`); o plugin `@capacitor-firebase/authentication` apenas abre a tela de contas do Google no Android. As imagens (avatar e conteúdo) usam o Supabase Storage.
- Perfil, XP, sequência e progresso nunca são gravados pelo app: quem grava é a API, que aplica as regras de plano e de acesso.
- Variáveis `NEXT_PUBLIC_*` só recebem valores públicos. Nunca coloque `service_role`, chave privada do Firebase ou qualquer segredo no app.
- Dados do servidor sempre com React Query. Não use `useEffect` para buscar dados.
- Alias `@/` aponta para `src/`. Use sempre `@/...`, nunca imports relativos que subam pastas (`../../`).

## Estrutura de pastas

- `src/app/`: só rotas. Cada `page.tsx` apenas monta o componente principal da tela. As páginas de estado (`error.tsx`, `loading.tsx`, `not-found.tsx`) só montam `ErrorMain`, `LoadingMain` e `NotFoundMain` de `src/components/status/`. O erro mostra só o `digest`, nunca a mensagem, e o carregamento só aparece depois de 250 ms.
- `src/components/ui/`: componentes compartilhados entre telas, divididos por tipo: `navigation/` (AppShell, BottomNav, SideNav, MenuItem, SubPageLayout), `buttons/` (IconButton, ThemeToggle, Switch, SettingToggle, SegmentedControl, SearchInput, LogoutButton) e `display/` (Avatar, ProgressBar, StatPill, SettingsGroup, EmptyState, CourseIcon, StreakFlame, StreakIcon). Crie uma nova subpasta só quando nenhuma dessas servir.
- `src/components/<tela>/`: uma pasta por tela (ex.: `courses/`, `lessons/`, `friends/`, `profile/`), com tudo que só essa tela usa: componentes, hooks e chamadas à API.
- Dentro de `src/components/<tela>/`, só o `XxxMain.tsx` fica na raiz. O resto vai em subpastas:
    - `sections/`: blocos grandes da tela (ex.: `HomeHeader`, `ProfileStats`).
    - `components/`: peças menores usadas pelas sections (ex.: `CourseCard`, `ProfileStatCard`).
    - `data/`: dados fictícios (`mock-data.ts`) enquanto a tela não usa a API.
    - `types/`: tipos da tela, em `index.ts` (o import fica `@/components/<tela>/types`).
    - `schemas/`: validações `zod` dos formulários.
    - `hooks/`: hooks usados só por essa tela. Crie a subpasta quando houver o primeiro hook.
- `src/hooks/`: hooks globais usados em várias telas (ex.: autenticação, `useProfile`, `useSummary`, `useSettings`, `useUpdateSettings`, `useCourses`, `useSetEnrollment`, `useFriends`). Hooks que chamam a API ou que mais de uma tela deve usar ficam aqui, num arquivo `useXxx.ts` (o arquivo do `useFriends` é `useFriend.ts`).
- A sequência diária sempre usa o `StreakIcon` de `ui/display/` (chama com mais de 3 dias, raio nas sequências curtas). Não copie essa regra nem o `StreakFlame` para dentro de uma tela.
- Planos: existem só o gratuito (`free`) e o Pro (`pro`). Quem decide o acesso e o limite de cursos é a API: até 3 cursos em andamento em qualquer plano, e curso concluído não ocupa vaga. O app nunca calcula plano nem limite: mostra o `lockReason` (`plan` ou `limit`) que a API devolve em cada curso, com as mensagens em `courses/data/lock-messages.ts`, e deixa a API recusar o pedido (`403`).
- XP, nível, sequência, meta do dia e cursos ativos da tela inicial e do perfil vêm do resumo da API (`useSummary`, `GET /me/summary`). O app nunca calcula nível nem sequência: só mostra o que recebe. Nome e foto vêm de `GET /me` (`name` e `photoURL`).
- Ícone de curso é sempre o `CourseIcon` de `ui/display/`, escolhido pela chave `iconKey` que a API devolve.
- No catálogo (aba Explorar), os cursos não matriculados são agrupados por tema usando `course.iconKey` (`courses/data/course-family.ts`, `groupByFamily`): cada tema tem até 3 níveis (do zero, intermediário, avançado) e vira uma pasta (`CourseFamilyCard`) que expande para mostrar os níveis. A busca por texto ignora o agrupamento e mostra a lista plana de cursos, como antes.
- Cada curso tem uma `version` (texto como "Dezembro 2026", vinda de `scripts/seed-courses.ts` da API) mostrada no cartão do curso. Atualizar o conteúdo de um curso exige também atualizar essa versão na seed.
- Remover um curso não apaga o progresso: a API só marca o curso como não ativo. Diga isso ao usuário na confirmação.
- Estados vazios usam o `EmptyState` de `ui/display/`, sem montar um bloco novo em cada tela.
- Buscas em listas usam o `SearchInput` de `ui/buttons/` e comparam o texto com o `normalizeText` de `src/lib/normalize-text.ts`, para ignorar acentos e maiúsculas. Não escreva campo de busca nem comparação de texto nova em cada tela.
- Trilhas dos cursos ficam em `src/components/trail/data/` (uma por curso, registrada em `trails.ts`). O status de cada lição (feita, atual ou bloqueada) é sempre calculado a partir do `lessonsDone` que a API devolve, nunca guardado no app. O cadeado na trilha é só visual: quem bloqueia o conteúdo da lição é a API.
- Animações que se repetem (pulso, balão, chama) usam `useReducedMotion` do `framer-motion` e ficam paradas para quem pediu menos movimento no sistema.
- Telas internas (abertas a partir de outra tela, como `preferences/`, `settings/` e `security-privacy/`) usam o `SubPageLayout` de `ui/navigation/`, que traz o título e o botão de voltar. Não repita esse cabeçalho em cada tela.
- Listas de opções (rótulo, descrição e chave de cada interruptor) ficam em `data/` da tela, e a section apenas percorre a lista. Não repita um `SettingToggle` escrito à mão para cada opção.
- Preferências do usuário (privacidade, preferências e notificações) são gravadas pela API em `PATCH /me/settings`, nunca no app. Use `useUpdateSettings`, que atualiza a tela na hora e desfaz se a API falhar. Quem aplica as flags de privacidade é a API, nunca o app. A meta diária escolhida aparece na tela inicial pelo resumo (`useSummary`), por isso `useUpdateSettings` recarrega o resumo também.
- As preferências do app são aplicadas pelo `PreferencesProvider` (dentro do `AuthGuard`). A tela de carregamento do `AuthGuard` é exceção (aparece antes do login) e segue só a preferência do sistema. Animação nova nas telas logadas usa o `useReduceMotion` de `src/hooks/` (e não o `useReducedMotion` do `framer-motion` direto), para respeitar a opção "reduzir animações" além da preferência do sistema. Som usa o `useSoundEffects`, que só toca com a opção ligada. Não chame `playSound` direto, exceto para o som de teste ao ligar a opção.
- Toda rota de tela com menu (`page.tsx`) usa o `AuthGuard`, inclusive Amigos e Ranking. É por ele que passam as preferências e o redirecionamento para o login.
- Amigos, ranking e conquistas vêm da API (`useFriends`, `useUserSearch`, `useRanking` e o resumo). O app só mostra o que recebe: o que a pessoa escondeu na privacidade (online, curso atual, sequência) chega como `null` e a tela simplesmente não mostra. Conquistas são decididas pela API ao concluir a lição (`newAchievements` na resposta).
- Primeiro acesso: quem não concluiu o onboarding (`settings.onboarding.completed`) é levado para `/onboarding` pela tela inicial. A tela de onboarding e a de login são as únicas sem `AppShell` nem `SubPageLayout`.
- PWA e uso sem internet: `public/sw.js` guarda as telas (lista `PAGES`: tela nova entra nela), os arquivos do app e o Pyodide, mostra as notificações e nunca guarda chamadas à API. Ele só é registrado em produção e fora do app nativo. Os dados já carregados são copiados para o aparelho por conta (`lib/offline-cache.ts`, apagados ao sair) e a lição concluída sem internet entra na fila `lib/pending-lessons.ts`, enviada quando a conexão volta. Notificações no navegador usam `lib/web-push.ts` (precisa de `NEXT_PUBLIC_FIREBASE_VAPID_KEY`, e a permissão só é pedida a partir de um toque). O lembrete diário do PWA é enviado pela API (`/cron/reminders`, às 19h); o do app nativo é agendado no aparelho.
- Praticar (atalhos na tela inicial): `/playground` (editor livre, sem API), `/review` (exercícios errados, por `useMistakes`; o app só avisa o que errou e acertou), `/projects` (projetos guiados em `components/projects/data/*.json`, um exercício de escrever código por etapa; a API grava a etapa e dá o XP ao terminar) e `/tutor` (o Tutor Codly; não fica no menu principal, só nesse atalho, para a barra de baixo ter só 5 itens). Projeto novo entra em `projects.ts` e em `config/projects.ts` da API, com o mesmo id e número de etapas.
- Revisão (`/review`): a aba "Revisão do dia" traz lições concluídas que a API manda rever (`GET /me/reviews`, intervalos em `config/reviews.ts` da API) e "Meus erros" usa os exercícios errados.
- Desafio do dia (`/daily`): um por dia, igual para todos, do banco `components/daily/data/challenges.json` (30, o mesmo número de `config/daily.ts` da API). A API diz qual é o de hoje, dá o XP uma vez e monta o ranking. Errar não mostra a resposta (`hideAnswer`). Não conta para a sequência.
- Protetor de sequência, sequência em dupla e missões com amigos são calculados só pela API (`stats.streakFreezes` no resumo e `GET /me/duos`). O app só mostra.
- Certificados: `/certificates` (do aluno) e `/certificate?code=` (pública, para conferir). Quem decide se o curso foi concluído e gera o código é a API. O desenho fica em `lib/certificate-canvas.ts`, com as cores `--cert-*` do `globals.css`; PDF e PNG são montados no aparelho. No app nativo o download abre no navegador. A carga horária vem da API (`config/workload.ts`) e o QR code é desenhado com `qrcode-generator` (biblioteca pequena, sem dependências, adicionada só para isso).
- Explicação das lições (`theory`): além de `code` e `query`, a página pode ter `output` (saída do código) e `html` (prévia da página).
- Política de privacidade: `/privacy` (pública), com os textos em `components/privacy/data/`. Coletou um dado novo, passou a usar um serviço novo ou mudou o que os outros veem, atualize a política e a data em `contact.ts`.
- Pagamento do plano Pro ainda não existe: a tela de planos mostra o botão desligado. Não crie fluxo de pagamento no app; quem libera o Pro é a API.
- A tela de login tem o próprio layout (sem `AppShell`). Seu formulário é dividido em `LoginForm` (estado), `EmailForm` (campos) e componentes pequenos, e a lógica do login fica em `useAuthActions`. O link de nova senha abre `/reset-password`. O captcha do login (`components/login/components/Captcha.tsx`) usa o Cloudflare Turnstile: só aparece com `NEXT_PUBLIC_TURNSTILE_SITE_KEY` configurada, e quem confere o token é o próprio Supabase, ligado no painel do projeto.
- Lições: a tela fica em `src/components/lessons/` e o conteúdo em arquivos `.json` por unidade (`data/sql/`), sempre validados por `schemas/lesson-schema.ts`. Em toda múltipla escolha a **primeira opção é a certa** (a tela embaralha). Há 8 tipos de exercício: `choice` (múltipla escolha), `code` (completar lacunas), `order` (ordenar), `match` (ligar pares: o primeiro par é o certo de cada linha, a tela embaralha a direita) `bug` (caça ao bug: `lines`, `bug` = número da linha com erro a partir de 1, e `fix` = como a linha fica) e `query` (escrever a consulta SQL, só a partir do módulo intermediário: `dataset` (banco de exemplo de `data/datasets.ts`), `starter`, `solution`, `ordered`, `hint` e `explanation`). No `query` a pessoa digita o SQL e toca em Rodar: o `sql.js` (SQLite em WebAssembly, arquivo `public/sql-wasm.wasm`, copiado de `node_modules/sql.js/dist` e que precisa ficar na mesma versão do pacote) roda no aparelho, a saída vai ao lado do resultado da `solution` e o exercício fica certo quando os valores batem (`same-result.ts`, ignorando a ordem se `ordered` for falso). O botão Dica abre um pop-up com o `hint`. Os outros dois tipos de "rodar" seguem o mesmo fluxo (editor, Rodar, saída ao lado do esperado, Dica): `script` (`language` `javascript` ou `python`, `starter`, `solution`, `hint`, `explanation`; roda num Web Worker por `lib/script-engine.ts`, a saída do `console.log`/`print` é comparada com a da `solution`, ignorando espaços no fim das linhas; o Python usa o Pyodide baixado do CDN oficial na primeira vez e roda em fila; passou de 4 s no JS ou 30 s no Python, o Worker é encerrado) e `page` (HTML e CSS: `starter`, `solution`, `checks` com `selector` e `property` ou `text`; a página da pessoa e a da `solution` são montadas em quadros sem JavaScript e cada regra compara o valor calculado, por `lib/page-engine.ts`). O resultado esperado sempre vem da própria `solution`, e as regras de cada tipo ficam no schema. Java ainda não tem exercício de rodar (não há como rodar Java no aparelho). Cada lição pode ter `theory`, a explicação mostrada antes dos exercícios: uma lista de páginas com `title`, `text` e, se ajudar, `code` (só mostrado) ou `query` (rodada no banco `escola`, com o resultado real). Dá para pular e reler. Todos os cursos têm. Ao criar um tipo novo, ele entra no schema, nos tipos, no `ExerciseRenderer` e no `correct-answer.ts`. Os ids das lições são os mesmos da trilha (`data/sql-trail.ts`), na mesma ordem. Ao criar uma lição nova, ela entra nos três lugares: trilha, conteúdo e `seed-lessons.ts` da API. Quem concede XP e libera a próxima lição é a API (`POST .../lessons/:lessonId/complete`): o app manda as respostas (`answers`, uma por exercício, na ordem da lição) e a API corrige; nos tipos `query`, `script` e `page` vai só `true` ou `false`, porque o servidor não executa código. Todo exercício informa a resposta no `onChange`. O app nunca manda XP nem grava o progresso, e mostra o que a API devolveu (`xpEarned`, `breakdown`, `level`, `leveledUp`, `newAchievements`). O XP novo atualiza também o ranking e os amigos: `useCompleteLesson` recarrega `["ranking"]` e `["friends"]`, e o ranking aceita o período `week` ou `total`.
- Acerto usa o verde da plataforma (`text-success`, `bg-success`) e erro usa `text-danger`/`bg-danger`. Opções de múltipla escolha são botões de marcar (`<input type="radio">`) com letra de A a E.
- A próxima lição do cartão "Continuar" é sempre calculada pela trilha com `getNextLesson` (`trail/data/trail-progress.ts`), a partir do `lessonsDone` que a API devolve. A API não diz qual é a próxima lição.
- Conteúdo das lições: vem da API (`useLessonContent`, `GET /me/courses/:courseId/lessons/:lessonId`), que só entrega a quem pode fazer a lição, validado por `lessonSchema`. Os JSON em `lessons/data/` são a origem do conteúdo (a API os grava com `seed-lesson-contents`) e a cópia de reserva só dos cursos grátis (`lessons.ts`). Os cursos Pro (`sql-avancado`, `js-avancado`) têm só a trilha no app: o conteúdo nunca entra no pacote. Curso novo entra na trilha, no `seed-lessons` e no `seed-lesson-contents` da API.
- Histórico de estudo: `useHistory` (`GET /me/history`, até 100 lições) e a tela `/history` (`HistoryMain`), aberta pelo perfil. O mesmo histórico monta o mapa de calor do perfil (`ProfileHeatmap`, `components/profile/data/heatmap.ts`): um quadradinho por dia das últimas 18 semanas, com o dia da semana e o mês do lado, mais forte quanto mais XP naquele dia, e toque no quadradinho mostra a data e o XP (o `title` sozinho não funciona no toque). O mesmo histórico também vira o gráfico de barras "Evolução de XP" (`ProfileXpChart`, `components/profile/data/xp-chart.ts`), com o XP ganho em cada uma das últimas 10 semanas. Foto de perfil: `ChangeAvatarButton` e `useUpdateAvatar` (API gera o envio, o app envia ao Supabase Storage e a API grava). Página `/`: `RootMain` mostra a apresentação para quem não está logado na web e o app para os demais.
- Cada conquista desbloqueada no perfil tem um botão de compartilhar: monta um card-imagem (`lib/achievement-canvas.ts`, no mesmo estilo visual do certificado) e usa o compartilhamento do sistema (`lib/share-image.ts`, Web Share API) ou baixa a imagem quando o aparelho não suporta.
- Loja de molduras do avatar (`ProfileAvatarShop`): molduras cosméticas (bronze, prata, ouro, diamante) destravadas pelo XP total da conta, salvas em `settings.preferences.avatarFrame` (como o `colorTheme`, por `useUpdateSettings`). O custo de cada moldura fica em `components/profile/data/avatar-frames.ts` no app e tem que ser igual ao de `config/avatar-frames.ts` na API, que confere o XP antes de salvar (`403` se não tiver o suficiente). Sem escolha explícita (`"auto"`), o `Avatar` calcula a moldura pelo nível atual, igual a antes.
- Cursos: Python (`python-basico`), HTML e CSS (`html-css`) e Java (`java-basico`) seguem o mesmo padrão dos avançados (trilha no app, conteúdo só pela API). O ícone vem da chave `python`, `web` ou `java` no `CourseIcon`.
- Áudio das explicações: botão "Ouvir" (desligado por padrão) na explicação, com `useNarration` e `lib/speech.ts`, que usa a voz do aparelho e prefere uma masculina em português (`lib/speech-voice.ts`). Código não é lido em voz alta. No app nativo usa o plugin `@capacitor-community/text-to-speech` (o WebView do Android não tem a voz do navegador), na versão 8, a mesma do Capacitor.
- Níveis: cada tema tem até três cursos (do zero e intermediário no plano grátis, avançado no Pro). Temas: lógica, SQL, PostgreSQL, JavaScript, TypeScript, React, HTML e CSS, Python, Java, C#, C e Go. Curso novo tem 6 unidades de 4 lições. No PostgreSQL, o `query` só vale para SQL que se comporta igual no SQLite e no PostgreSQL, e nunca no curso do zero. TypeScript, React, Java, C#, C e Go não têm exercício de rodar.
- Celular (Capacitor): os projetos ficam em `android/` e `ios/`. Depois de mudar o app, rode `npm run cap:android` (ou `npm run cap:ios`, no Mac). O login com Google no aparelho usa `lib/google-login.ts`, sair da conta é sempre `signOutUser` de `lib/sign-out.ts`, e as notificações usam `@capacitor-firebase/messaging` (o token é do Firebase nos dois sistemas). O APK e o AAB saem do GitHub (`.github/workflows/android.yml`), assinados com a chave criada por `scripts/create-android-key.mjs`, que nunca vai para o repositório. Cada envio para a `main` ou `develop` gera o APK e o manda ao grupo `amigos` do Firebase App Distribution (segredo `FIREBASE_SERVICE_ACCOUNT`, de uma conta que só tem permissão de distribuir). O Firebase fica na versão 12, a suportada pelos plugins do Capacitor 8.
- Widget do Android (`android/.../widget/`, Java): o app envia os números do resumo por `lib/home-widget.ts` (`useHomeWidgetSync`), e sair da conta limpa. A pessoa escolhe o que aparece pela engrenagem do widget. Os números só mudam quando o app é aberto.
- iPhone pelo navegador: `IosInstallBanner` ensina a adicionar à tela inicial (a Apple não permite instalar sozinho).
- Notificações push: `lib/push.ts` e `usePushRegistration` (no `PreferencesProvider`) cadastram o aparelho na API só no app nativo e se alguma opção (conquistas ou amigos) estiver ligada. Quem envia é a API. Monitoramento: `lib/sentry.ts` e `SentryStart` só ligam se `NEXT_PUBLIC_SENTRY_DSN` existir; sem dados pessoais.
- Testes de ponta a ponta: `npm run build` e depois `npm run test:e2e` (Playwright, Edge local, em computador e celular). Cobrem as telas públicas e o login. `tests/e2e/lesson.spec.ts` só roda com `E2E_EMAIL` e `E2E_PASSWORD` de uma conta de teste.
- `src/components/auth/`: proteção de rotas (`AuthGuard`).
- `src/lib/`: infraestrutura sem interface (api, login, Supabase, query client) e utilitários puros sem tela, como `normalize-text.ts`.
- `src/providers/`: providers que envolvem o app.
- `src/theme/`: tema do MUI.
- `src/types/`: tipos globais.

## Componentes: um arquivo por componente

- Um componente por arquivo, sem exceção. Nunca declare vários componentes no mesmo arquivo.
- O arquivo principal da tela (ex.: `CoursesMain.tsx`) só compõe os componentes menores, cada um em seu próprio arquivo nas subpastas da tela (`sections/CourseList.tsx`, `sections/CourseFilters.tsx`, `components/CourseCard.tsx`).
- Nome do arquivo = nome do componente, em PascalCase e em inglês. Hooks em `useXxx.ts`.
- Arquivos curtos e focados. Se um arquivo passa de cerca de 100 linhas, divida.
- Props tipadas com `interface` no próprio arquivo do componente. Sem `any`.
- Prefira `export function Nome` (exportação nomeada). `export default` só nos arquivos de rota que o Next exige: `page.tsx`, `layout.tsx`, `error.tsx`, `loading.tsx` e `not-found.tsx`. Até o `AuthGuard` é exportação nomeada (`import { AuthGuard }`).
- Marque `"use client"` apenas nos arquivos que realmente precisam (estado, efeitos, eventos).
- O React Compiler está ativo: não use `useMemo`, `useCallback` nem `memo` por padrão.

## Reutilização primeiro

- Antes de criar um componente, procure em `src/components/ui/` e na pasta da tela se já existe algo parecido.
- Se algo é (ou pode ser) usado em mais de uma tela, crie em `src/components/ui/`, genérico e controlado por props.
- Se for usado só em uma tela, mantenha na pasta dessa tela, mas escreva de forma que dê para mover para `ui/` depois.
- Evite duplicar trechos de JSX: extraia um componente.

## Estilo e cores

- **Tailwind sempre primeiro.** O prop `style` e CSS inline são o último recurso, só quando o Tailwind não resolve (valor realmente dinâmico em tempo de execução, por exemplo largura calculada de uma barra de XP).
- **Proibido `!important`**, no CSS e no Tailwind (o `!` como em `!p-4`). Para um estilo vencer o outro, escreva o CSS fora de qualquer `@layer` (o CSS sem camada vence os utilitários do Tailwind e o MUI, que ficam em camadas) ou ajuste a ordem das camadas no `globals.css`. Exemplo: o bloco `.reduce-motion` do `globals.css`.
- Use o MUI só para componentes complexos que o Tailwind não cobre bem (modal, menu, seletor de data, etc.). Estilize o MUI pelo tema em `src/theme/theme.ts`, não por `sx` espalhado.
- **Use sempre as cores da plataforma**, definidas em `src/app/globals.css`. Nunca use cores soltas (`#fff`, `bg-purple-500`, `text-gray-700`) nem valores arbitrários (`bg-[#7c3aed]`).

| Classe Tailwind | Uso |
| --- | --- |
| `bg-background` / `text-foreground` | Fundo da tela e texto padrão |
| `bg-surface` | Cards e superfícies (lavanda no claro, roxo escuro no escuro) |
| `bg-selection` | Item selecionado |
| `text-title` | Títulos |
| `bg-primary` / `text-primary` | Ações e progresso (`#7C3AED`) |
| `bg-primary-strong` / `text-primary-strong` | Ativos e destaques (`#5B21B6`) |
| `text-on-primary` | Texto sobre fundo primário |
| `text-flame` / `bg-flame` | Chama da sequência diária (laranja, claro e escuro) |
| `text-danger` | Mensagens de erro (vermelho, claro e escuro) |
| `text-success` / `bg-success` | Acerto nas lições (verde, claro e escuro). Texto sobre fundo verde usa `text-background` |

Use apenas classes de cor desta tabela. Classes como `text-muted` só podem ser usadas depois de existirem no `globals.css`. Para texto secundário, use `text-foreground/70`.

- Tema claro e escuro funcionam automaticamente pelas variáveis. Evite `dark:` quando uma classe acima já resolve. Use `dark:` só quando não houver variável adequada.
- Se faltar uma cor, adicione a variável em `:root` e `.dark` no `globals.css` e o mapeamento em `@theme inline`, em vez de usar um valor solto.
- Layout responsivo, pensando primeiro em celular (`mobile first`).
- Todas as telas funcionam no celular e na web com o mesmo código. Escreva primeiro para o celular e acrescente `md:` só quando o layout mudar. Telas com navegação usam o `AppShell` de `ui/navigation/` (barra inferior no celular, menu lateral a partir de `md`) e telas internas usam o `SubPageLayout`. Não escreva `max-w-md` nem `<BottomNav />` direto numa tela, e não repita o `AppShell` por fora de outro `AppShell`.
- Os itens do menu ficam só em `ui/navigation/nav-items.ts`, usados pela barra inferior e pelo menu lateral. Para uma tela nova aparecer no menu, acrescente lá.
- Listas de cards usam `flex flex-col gap-3 md:grid md:grid-cols-2`, para aproveitar a largura do computador.
- Altura de tela cheia com `min-h-dvh` ou `h-dvh`, nunca `min-h-screen` ou `h-screen` (no celular o `vh` inclui a barra de endereço).
- Campos de texto com `text-base` (16 px): abaixo disso o Safari do iPhone dá zoom ao focar.
- Diferenças de plataforma se resolvem com CSS responsivo. Use `Capacitor.isNativePlatform()` só quando o comportamento muda de verdade (por exemplo, o login com Google).
- Botão de sair é sempre o `LogoutButton` de `ui/buttons/` (`variant="card"` ou `"nav"`, e `className` só para ajustes como `mt-auto`). Não crie outro.
- Sombras e brilhos usam as cores do tema (`shadow-primary/20`), nunca `rgba(...)`. O ícone do Google vem do `react-icons` (`FcGoogle`): não se desenha em SVG com cores soltas.

## Temas de cor

- A pessoa escolhe no perfil a cor do Codly: 5 temas simples, de uma cor só (roxo, azul, verde, cinza, amarelo) e 5 especiais, que misturam duas cores em vez de uma e cada um segue um tema diferente — cyberpunk (ficção científica), reino (medieval), aurora (natureza, céu), floresta (natureza, mata) e inferno (fogo) — `--primary` e `--primary-strong` de cada um dos especiais são tons de matizes diferentes, não claro/escuro da mesma cor. A escolha fica em `settings.preferences.colorTheme`. As cores de cada tema ficam só no `globals.css` (`:root[data-color=...]`), e as classes da tabela valem em todos: por isso nunca escreva uma cor fixa numa tela. A escolha abre um seletor (`ProfileColorTheme` → `ColorThemeModal`), agrupado em "Simples" e "Especiais", em vez de uma fileira de bolinhas. A amostra de cada tema especial é um degradê (`swatch-gradient-<tema>` no `globals.css`, a partir de `--swatch-<tema>-a`/`-b`), para mostrar a mistura já na escolha. `lib/accent.ts` aplica a cor, o ícone da aba e, no Android, o ícone do app (um `activity-alias` por cor, trocado pelo `AppIconPlugin`). O widget também segue a cor (`WidgetColor.java` e um `widget_background_<cor>.xml` por tema). Os ícones de cada cor saem de `node scripts/generate-theme-icons.mjs` (usa só a cor principal do tema, mesmo nos especiais). Molduras do avatar (bronze, prata, ouro, diamante) usam cores fixas e independentes do tema (`--frame-bronze`, `--frame-silver`, `--frame-gold`, `--frame-diamond` no `globals.css`), para a moldura bater com o nome dela em qualquer tema de cor escolhido.

## Código

- Comentários: não deixe comentários soltos no código. Cada arquivo começa com um comentário de até 3 linhas, em linguagem simples, dizendo o que ele é. Vale para todo arquivo novo ou alterado (arquivos em `.json` ficam sem comentário).

- TypeScript estrito. Sem `any`, sem `@ts-ignore`.
- Formatação e lint com Biome (`npm run lint`, `npm run format`). Rode antes de finalizar, junto com `npm test` (verificação dos padrões, abaixo).
- Textos da interface em português do Brasil. Nomes de código (arquivos, variáveis, componentes) em inglês.
- Validação de formulários com `react-hook-form` + `zod`.
- Ícones com `react-icons`. Animações com `framer-motion`. O pacote `motion` (importado de `motion/react`) também está instalado e hoje só o `AuthGuard` o usa. Em código novo, prefira `framer-motion`.
- Não instale bibliotecas novas sem avisar e justificar. A única adicionada com justificativa recente é a `@capacitor/local-notifications`, o plugin oficial do Capacitor para o lembrete diário de estudo no celular.

## Verificação automática dos padrões

- O teste `tests/conventions.test.mjs` confere estas regras. Rode `npm test` antes de commitar. Ele mostra, para cada erro, o arquivo, a linha e como corrigir.
- Os hooks de `.githooks/` rodam sozinhos e **bloqueiam em qualquer branch**: o `pre-commit` roda os padrões, o Biome nos arquivos do commit e o `tsc` (é o `npm run check`), e o `pre-push` roda tudo o que o deploy roda: padrões, Biome, `tsc` e o `next build` (é o `npm run verify`). A ação `.github/workflows/padroes.yml` repete a verificação em todo Pull Request para a `main`. Nunca use `--no-verify`: se o hook falhar, corrija a causa. Antes de dar uma tarefa como pronta, rode `npm run verify`.
- Se uma regra reclama de algo **legítimo**, registre em `tests/conventions-baseline.json` com o motivo (`exceção: ...` para o que é justificado, `dívida: ...` para o que precisa ser corrigido). Não afrouxe a regra. Quando corrigir uma dívida, tire a linha da lista (o teste exige).
- Regra nova de padrão entra no `CLAUDE.md` **e** em `tests/conventions.test.mjs`, juntos, para o documento e a verificação não se separarem.
- Os arquivos de `.githooks/` usam final de linha LF e precisam ser executáveis (`.gitattributes` e `git update-index --chmod=+x`). Com CRLF o hook não reconhece a branch e deixa de bloquear na `main`.
- Pastas e arquivos de tela seguem o padrão em minúsculas (`sections`, nunca `Sections`). O deploy e o GitHub rodam em Linux, que diferencia maiúscula de minúscula, e no Windows isso passa despercebido.

## Logo e ícones

- A logo oficial é `public/icons/logo.svg` (esfera roxa com o "C" da fonte Fredoka, convertido em curvas e concêntrico com a esfera). Use sempre esse arquivo ou os PNGs gerados a partir dele em `public/icons/` (`logo.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` e `apple-touch-icon.png`). Não redesenhe o "C" nem troque a fonte à mão.
- O favicon fica em `src/app/favicon.ico` e o Next.js o usa sozinho. Se a logo mudar, gere de novo o SVG, os PNGs e o favicon juntos. Os ícones e telas de abertura do Android e do iPhone saem de `node scripts/generate-app-icons.mjs`.
