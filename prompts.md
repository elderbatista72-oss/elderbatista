### Prompt 1: Estrutura de Dados e Validação de Sílabas
**Objetivo:** Configurar o "cérebro" da aplicação e a lógica de validação linguística.
**Tech Spec:** `tech-spec.md` (raiz do projeto)

> "Atue como Desenvolvedor TypeScript. Com base na tech spec (`tech-spec.md`), crie o arquivo `app/data/assets_map.json` contendo um mapeamento de letras (A-Z) para um array de objetos com `label` e `image` (pelo menos 2 itens por letra como exemplo). Em seguida, implemente o utilitário `app/utils/SyllableValidator.ts`. Este utilitário deve exportar uma classe ou objeto com um `Set` de sílabas válidas da língua portuguesa (ex: BA, BE, BI, BO, BU, CA, CE...) e um método `validate(s1: string, s2: string): boolean` que verifica se a união de duas letras resulta em uma sílaba existente no set. Use TypeScript estrito."

---

### Prompt 2: Serviços de Áudio e Hooks Customizados
**Objetivo:** Implementar a camada sensorial e a lógica de rotação de ativos.
**Tech Spec:** `tech-spec.md` (raiz do projeto)

> "Implemente dois hooks customizados em React seguindo a tech spec (`tech-spec.md`):
> 1. `useSpeech`: Deve encapsular a **Web Speech API**. Implemente uma função que use `window.speechSynthesis.cancel()` antes de falar para evitar sobreposição. O hook deve filtrar as vozes para `lang: 'pt-BR'` e priorizar vozes do Google se disponíveis.
> 2. `useAssetRotation`: Deve receber uma letra e o mapa de assets, retornando um asset aleatório do array correspondente. Garanta que, ao ser chamado consecutivamente para a mesma letra, ele tente não repetir o asset anterior (lógica de estado simples)."

---

### Prompt 3: Componentes de Interface e Design System (UI/UX)
**Objetivo:** Criar a base visual acessível focada em usuários com Deficiência Intelectual (DI).
**Tech Spec:** `tech-spec.md` (raiz do projeto)

> "Crie os componentes de UI baseados no Tailwind CSS e Framer Motion:
> 1. Configure o `tailwind.config.js` com as cores `pastel-blue` e `vibrant-orange` e a fonte `Andika`.
> 2. `LetterCard`: Um componente interativo que recebe uma letra, aplica `letter-spacing: 0.1em`, possui hitboxes grandes (`p-8`, `min-w-[100px]`) e animações de hover/tap suaves.
> 3. `ExplorationGrid`: Um grid responsivo (CSS Grid) para renderizar os `LetterCard`.
> Garanta que a tipografia siga as diretrizes de acessibilidade para dislexia mencionadas na spec."

---

### Prompt 4: Orquestração Global e Fluxo de Sílabas
**Objetivo:** Integrar todos os sistemas no container principal e gerenciar o estado da aplicação.
**Tech Spec:** `tech-spec.md` (raiz do projeto)

> "Implemente o `AppContainer` e o `SyllableBuilder` como o núcleo da aplicação.
> 1. O `AppContainer` deve gerenciar o estado das letras selecionadas.
> 2. O `SyllableBuilder` deve ser a zona onde as letras se combinam. Ao selecionar duas letras, use o `SyllableValidator` para checar a validade.
> 3. Se a sílaba for válida, dispare o som via `useSpeech`, selecione um asset via `useAssetRotation` e exiba o `FeedbackOverlay` com a imagem e a palavra.
> 4. Se for inválida, implemente a 'abordagem de não ação' para evitar frustração. Use `layoutId` do Framer Motion para transições fluidas entre a grid e o construtor."
