# Tech Spec: Plataforma de Letramento Sensorial (Sandbox)

## 1. Arquitetura de Componentes (React/Next.js)
A aplicação será composta por uma **Single Page Interface** dividida em camadas lógicas para garantir separação de responsabilidades.

### 1.1. Hierarquia de Componentes
* **`AppContainer`**: Gerencia o estado global (letra selecionada, sílaba em construção) e provê o contexto de áudio.
* **`ExplorationGrid`**: Grid responsivo (CSS Grid) que renderiza os `LetterCard`.
* **`LetterCard`**: Componente interativo com feedback visual via **Framer Motion** (hover/tap).
* **`SyllableBuilder`**: Zona de drop ou seleção onde as letras se combinam.
* **`FeedbackOverlay`**: Modal ou área central que exibe o asset (imagem) e a palavra correspondente.

## 2. Gerenciamento de Dados e Lógica
### 2.1. Estrutura do `assets_map.json`
O arquivo seguirá o padrão de array para suportar a rotatividade de até 5 itens por letra:
```json
{
  "A": [
    {"label": "Abelha", "image": "/assets/a_abelha.svg"},
    {"label": "Avião", "image": "/assets/a_aviao.svg"}
  ],
  "B": [...]
}
```

### 2.2. Validação de Sílabas
Será implementado um utilitário `SyllableValidator.ts` que contém um set de sílabas válidas da língua portuguesa. 
* **Fluxo**: Ao unir duas letras, o sistema verifica se o par existe no set. Se for válido, dispara o TTS e a animação; se inválido, o sistema não executa a ação (abordagem de "não ação" para evitar frustração).

## 3. Hooks e Serviços Customizados
* **`useSpeech`**: Hook que encapsula a **Web Speech API**.
    * Implementa lógica de "Melhor Escolha": Filtra `window.speechSynthesis.getVoices()` por `lang === 'pt-BR'` e prioriza vozes conhecidas por maior clareza (ex: "Google português do Brasil").
* **`useAssetRotation`**: Hook que recebe uma letra e retorna um asset aleatório do array no `assets_map.json`, garantindo que o usuário veja imagens diferentes em cliques consecutivos.

## 4. Design System e UX (Foco em DI)
| Elemento | Implementação Técnica | Objetivo Pedagógico |
| :--- | :--- | :--- |
| **Cores** | Variáveis Tailwind (`bg-pastel-blue`, `text-vibrant-orange`) | Redução de brilho e destaque em áreas de ação. |
| **Animações** | `layoutId` do Framer Motion para transições de letras | Manter a continuidade visual e reduzir a carga cognitiva. |
| **Tipografia** | Fonte *Andika* com `letter-spacing: 0.1em` | Alta legibilidade para dislexia e DI. |
| **Hitboxes** | Botões com `p-8` e `min-w-[100px]` | Compensar dificuldades de coordenação motora fina. |

## 5. Fluxo de Áudio (Concorrência)
Para evitar a sobreposição de sons (o que causaria confusão sensorial), o `SpeechService` utilizará o método `window.speechSynthesis.cancel()` antes de cada nova emissão, garantindo que apenas um fonema seja ouvido por vez.