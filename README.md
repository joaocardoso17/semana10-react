# Compra Leve

Uma lojinha demonstrativa feita com React, Vite e Tailwind CSS para praticar estado, imutabilidade e eventos de usuário.

## Rodar localmente

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## O que foi praticado

- **Parte 1 — Contador:** `useState` atualiza o contador e provoca a re-renderização do componente.
- **Parte 2 — Carrinho:** é possível adicionar produtos, remover unidades e acompanhar o total. Os itens são atualizados com `map`, `filter` e o spread operator. O botão confirma visualmente quando um produto é adicionado.
- **Parte 3 — Checkout:** ao tentar finalizar sem preencher o nome, o campo recebe borda vermelha e uma mensagem de erro. Um nome preenchido confirma o pedido.

## Reflexão

Não devemos mutar o estado diretamente, como em `carrinho.push(item)`, porque o React pode não perceber que a referência do estado mudou e, assim, não atualizar a interface como esperado. Além disso, a mutação torna o fluxo de dados mais difícil de prever e pode afetar outros trechos que compartilham a mesma referência.

O spread operator, como em `[...carrinho, item]`, cria um novo array com os itens anteriores e o novo item. Essa nova referência deixa explícita a mudança para o React, preserva o array anterior e torna as atualizações mais previsíveis.

## Entrega no GitHub

Depois de criar um repositório vazio no GitHub, publique o projeto com:

```bash
git init
git add .
git commit -m "Cria app Compra Leve com React e Tailwind"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
git push -u origin main
```

Substitua `SEU_USUARIO` e `SEU_REPOSITORIO` pelos dados do repositório e compartilhe o link do GitHub junto com a entrega.
