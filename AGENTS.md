# AI Coding Standards & Agent Rules

Este documento define as regras essenciais para manter a consistência do projeto Next.js/React. Siga estas diretrizes rigorosamente.

## 1. Arquitetura e Componentes
- **App Router:** Use a estrutura de diretórios do Next.js 13+ (`app/`).
- **Server Components:** Por padrão, todos os componentes são Server Components. Use `'use client'` apenas quando houver interatividade (hooks) ou browser APIs.
- **Componentes Funcionais:** Use sempre `arrow functions` e tipagem explícita de Props com `interface` ou `type`.
- **Nomenclatura:** PascalCase para componentes, kebab-case para arquivos de utilitários/hooks.

## 2. TypeScript & Qualidade
- **Strict Mode:** Proibido o uso de `any`. Se o tipo for desconhecido, use `unknown`.
- **Interfaces:** Prefira `interface` para definições de objetos que podem ser estendidos e `type` para uniões ou tipos primitivos.
- **Auto-fix:** Sempre execute o linter antes de sugerir ou finalizar uma alteração.

## 3. Estilização (Tailwind CSS)
- **Utility-first:** Use apenas classes do Tailwind. Evite CSS Modules ou Inline Styles a menos que seja estritamente necessário.
- **Ordenação:** Siga a ordem padrão do Tailwind (Layout -> Box Model -> Typography -> Visual).

## 4. Fluxo de Git e Commits
- **Conventional Commits:** Todo commit deve seguir o padrão: `feat:`, `fix:`, `chore:`, `refactor:`, `docs:`.
- **Pre-commit Guards:** Não tente realizar commits se houver erros de linting ou build. 
- **Verificação:** Antes de cada commit, rode obrigatoriamente:
  ```bash
  npm run lint && npm run build
## 5. Responsividade
  **Formato responsivo:** Sempre adaptar o sistema para funcionar de maneira responsiva, em tablets, celulares, e desktops.