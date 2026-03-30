
# PRD: Plataforma de Letramento Sensorial (Sandbox)

## 1. Visão Geral
Uma aplicação web interativa e sem estado (stateless) projetada para auxiliar no processo de alfabetização de crianças, com foco especial em alunos com deficiência intelectual. A plataforma funciona como um "parquinho digital" (sandbox), onde a interação com letras e sílabas gera respostas visuais e auditivas imediatas, facilitando a associação fonema-grafema.

## 2. Objetivos
* **Estimulação Multissensorial:** Combinar visão e audição para reforçar o aprendizado.
* **Acessibilidade Cognitiva:** Interface simplificada para evitar distração e sobrecarga sensorial.
* **Barreira Zero:** Acesso instantâneo sem necessidade de login ou configuração de banco de dados.
* **Independência:** Permitir que a criança explore os sons da língua de forma autônoma.

## 3. Histórias de Usuário (User Stories)

| ID | Ator | Descrição | Motivação |
| :--- | :--- | :--- | :--- |
| **US01** | Criança | Quero clicar em uma letra e ver uma imagem de um animal que comece com ela. | Para associar a letra a um objeto real. |
| **US02** | Criança | Quero clicar em uma letra/sílaba e ouvir o som correspondente instantaneamente. | Para compreender a fonética de forma lúdica. |
| **US03** | Professor | Quero uma interface limpa, sem menus complexos ou anúncios. | Para que o aluno com DI não perca o foco no conteúdo pedagógico. |
| **US04** | Desenvolvedor | Quero que a aplicação funcione totalmente no lado do cliente (React/Next.js). | Para facilitar o deploy (Vercel/Netlify) e reduzir custos de infraestrutura. |

## 4. Funcionalidades Principais

### 4.1. Grade de Exploração de Letras
* Exibição do alfabeto completo em cards grandes.
* Ao clicar: A letra se destaca, uma imagem representativa (ex: A de Abelha) surge e o som é disparado.

### 4.2. Construtor de Sílabas Simples
* Área de "arrastar" para selecionar consoantes e vogais.
* Feedback sonoro da junção (ex: C + A = "CÁ").

### 4.3. Motor de Voz (TTS - Text-to-Speech)
* Integração com a **Web Speech API** (nativa do google) para garantir gratuidade e simplicidade, ou chamada via Client-side para a **Google Cloud TTS**.
* Voz configurada para português brasileiro com entonação clara.

### 4.4. Assets Locais
* Biblioteca de imagens (SVGs ou imagens de alto contraste) mapeadas em um arquivo JSON local (ex: `assets_map.json`), eliminando a necessidade de banco de dados.

## 5. Experiência do Usuário (UX)
* **Feedback Imediato:** Cada interação deve gerar uma animação leve e um som. O silêncio da aplicação pode gerar ansiedade no usuário com DI.
* **Navegação Linear:** Evitar pop-ups, modais complexos ou fluxos de "voltar". Tudo deve acontecer em uma tela principal ou em transições de tela cheia.
* **Affordance:** Botões com aparência de "clicáveis" (efeito 3D ou sombras pronunciadas) para facilitar o entendimento do toque/clique.

## 6. Fluxos Principais
1.  **Exploração:** Usuário entra -> Vê o Alfabeto -> Clica na Letra 'B' -> Visualiza 'Bola' -> Ouve "Bê. Bó-la".
2.  **Formação:** Usuário arrasta para a área de "arrastar" o 'L' + 'O' -> O sistema exibe o bloco 'LO' -> Ouve o som da sílaba.

## 7. Considerações de UI/UX (Foco em Deficiência Intelectual)

* **Cores:** Utilizar paleta de cores pastéis para o fundo (evitar branco puro para reduzir brilho) e cores vibrantes apenas nos elementos de interação.
* **Tipografia:** Uso de fontes sans-serif de alta legibilidade (ex: *Andika* ou *Arial*), com espaçamento maior entre letras.
* **Áreas de Clique:** Botões (hitboxes) devem ser grandes para compensar possíveis dificuldades de coordenação motora fina.
* **Sem Distrações:** Ausência de cronômetros, pontuações negativas ou sons de erro punitivos. O erro deve ser tratado apenas como "não ação".

---

### Sugestão Técnica do Consultor
Como utilizaremos **React/Next.js**, sugiro estruturar o projeto com **Tailwind CSS** para garantir que a interface seja responsiva para tablets escolares de diferentes resoluções. Para o áudio, a `Web Speech API` é a melhor escolha inicial por ser *zero cost*, mas podemos deixar um *hook* preparado caso queira mudar para a API do Google futuramente.