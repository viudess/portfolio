# Portfólio de Eduardo Viudes

Página pessoal com projetos, competências e contato: [viudess.github.io/portfolio](https://viudess.github.io/portfolio/).

## O que tem de interessante no código

- **Peça 3D sem biblioteca.** As quatro camadas do início são blocos projetados em um `canvas` 2D, em `src/peca/`. A animação para quando sai da tela e respeita quem pede menos movimento.
- **Demonstrações com regra de verdade.** A comparação de assinaturas segue a mesma ideia do [Maratonaí](https://github.com/viudess/maratonai), e o workflow do Agentrama é uma máquina de estados. As duas são funções puras, em `src/dominio/`, com testes.
- **Cada projeto tem endereço.** Os cartões abrem um `<dialog>` nativo, controlado pelo endereço, como `#projeto-maratonai`. Dá para compartilhar o link direto e fechar com Esc ou com o botão voltar.
- **HTML pronto antes do JavaScript.** O build renderiza o React em HTML, e o navegador só o hidrata. Os buscadores leem tudo.
- **Tema claro e escuro**, aplicado antes da primeira pintura.

## Organização

```
src/
  dados/        textos da página: é aqui que se atualiza o conteúdo
  dominio/      regras, em funções puras
  peca/         a peça 3D
  ganchos/      hooks de tema e de preferências do navegador
  componentes/  as seções da página
  estilos/      um CSS por seção
testes/         regras, HTML gerado e interação
```

Feito com React 19, TypeScript e Vite. Precisa do Node.js 22 ou mais novo.

```bash
npm install
npm run dev
```

```bash
npm run lint
npm test
npm run build
```

## Publicação

Cada envio à branch `main` passa por lint, testes e build e, se tudo der certo, vai para a branch `gh-pages`, que o GitHub Pages publica.
