# Book Exchange · Front-end do SEBO Online

Interface em React do **SEBO Online**, plataforma de troca de livros feita na disciplina de Web 2. Cada pessoa monta a sua estante, guarda na lista de desejos os livros que quer conseguir e combina a troca com o dono pelo chat em tempo real.

Este repositório é o front-end separado e consome a [book-exchange-api](https://github.com/ViniciusAdati/book-exchange-api). O projeto completo, com front, API e MySQL num único `docker-compose`, está em [sebo-online-book-exchange](https://github.com/ViniciusAdati/sebo-online-book-exchange).

![Página inicial](assets/02-inicio.png)

## Telas

| Minha estante | Lista de desejos |
|:---:|:---:|
| ![Minha estante](assets/03-minha-estante.png) | ![Lista de desejos](assets/04-lista-de-desejos.png) |
| **Buscar livro para adicionar** | **Detalhes da cópia** |
| ![Adicionar livro](assets/05-adicionar-livro.png) | ![Detalhes da cópia](assets/06-detalhes-da-copia.png) |
| **Perfil público** | **Chat da negociação** |
| ![Perfil](assets/07-perfil.png) | ![Chat](assets/08-chat.png) |
| **Conversas** | **Configurações** |
| ![Conversas](assets/09-conversas.png) | ![Configurações](assets/10-configuracoes.png) |

## Funcionalidades

- Login e cadastro; as páginas internas exigem login e, depois de entrar, você volta para onde estava.
- Página inicial com os números da sua conta, livros recentes e membros da comunidade.
- Estante: busca por título, autor ou ISBN (Google Books, com a Open Library como alternativa), escolha da edição, estado, valor e descrição.
- Lista de desejos com coração nos livros e página própria.
- Perfil público de cada membro e página de configurações (nome, cidade e estado).
- Chat em tempo real com Socket.io, lista de conversas e notificações.
- Avisos na tela no lugar dos `alert()` do navegador.

## Estrutura

```
src/
  components/   barra de navegação, cards de livro, painel de conversas, rota protegida
  contexts/     sessão (AuthContext) e avisos na tela (ToastContext)
  hooks/        useAuth e useWishlist
  pages/        uma página por rota
  services/     chamadas à API (axios) e busca de livros
  styles/       CSS de cada tela
```

## Tecnologias

React 19 · TypeScript · Vite · React Router · Axios · Socket.io-client · React Icons

## Como rodar

1. Suba a [book-exchange-api](https://github.com/ViniciusAdati/book-exchange-api) em http://localhost:3000 (o Vite repassa `/api` para ela).
2. Instale e rode:
   ```bash
   npm install
   npm run dev
   ```
3. Abra http://localhost:5173. Com os dados de demonstração da API (`npm run seed` lá), entre com `ana@sebo.demo` e a senha `demo1234`.

Para gerar a versão de produção: `npm run build` (arquivos em `dist/`).
