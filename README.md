# Library REST API

API para gerenciamento de acervo literário.

## Como rodar
1. Instale as dependências: `npm install`
2. Inicie o servidor: `node app.js`
3. A API estará disponível em `http://localhost:3000/api/books`

## Endpoints
- GET `/api/books` - Retorna todos os livros.
- GET `/api/books/:id` - Retorna um livro específico.
- POST `/api/books` - Adiciona um novo livro (Body JSON necessário).
- PUT `/api/books/:id` - Atualiza um livro.
- DELETE `/api/books/:id` - Remove um livro.