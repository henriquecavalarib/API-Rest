const express = require('express');
const Joi = require('joi');

const app = express();
app.use(express.json());

// Base de dados inicial (10 registros)
let books = [
    { id: 1, title: "O Senhor dos Anéis", author: "J.R.R. Tolkien", year: 1954, genre: "Fantasia" },
    { id: 2, title: "1984", author: "George Orwell", year: 1949, genre: "Distopia" },
    { id: 3, title: "Dom Casmurro", author: "Machado de Assis", year: 1899, genre: "Realismo" },
    { id: 4, title: "O Pequeno Príncipe", author: "Antoine de Saint-Exupéry", year: 1943, genre: "Fábula" },
    { id: 5, title: "Harry Potter e a Pedra Filosofal", author: "J.K. Rowling", year: 1997, genre: "Fantasia" },
    { id: 6, title: "O Hobbit", author: "J.R.R. Tolkien", year: 1937, genre: "Fantasia" },
    { id: 7, title: "Crônica de uma Morte Anunciada", author: "Gabriel García Márquez", year: 1981, genre: "Romance" },
    { id: 8, title: "Fahrenheit 451", author: "Ray Bradbury", year: 1953, genre: "Ficção Científica" },
    { id: 9, title: "Ensaio Sobre a Cegueira", author: "José Saramago", year: 1995, genre: "Ficção" },
    { id: 10, title: "O Alquimista", author: "Paulo Coelho", year: 1988, genre: "Aventura" }
];

// Esquema de validação com Joi
const bookSchema = Joi.object({
    title: Joi.string().min(2).required(),
    author: Joi.string().min(3).required(),
    year: Joi.number().integer().min(1000).max(new Date().getFullYear()).required(),
    genre: Joi.string().min(3).required()
});

// --- ENDPOINTS ---

// GET: Listar todos
app.get('/api/books', (req, res) => {
    res.status(200).json(books);
});

// GET: Buscar por ID
app.get('/api/books/:id', (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) return res.status(404).send('O livro com o ID informado não foi encontrado.');
    res.status(200).json(book);
});

// POST: Criar novo livro
app.post('/api/books', (req, res) => {
    const { error } = bookSchema.validate(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const newBook = {
        id: books.length + 1,
        title: req.body.title,
        author: req.body.author,
        year: req.body.year,
        genre: req.body.genre
    };

    books.push(newBook);
    res.status(201).json(newBook);
});

// PUT: Atualizar livro existente
app.put('/api/books/:id', (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) return res.status(404).send('O livro não existe.');

    const { error } = bookSchema.validate(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    book.title = req.body.title;
    book.author = req.body.author;
    book.year = req.body.year;
    book.genre = req.body.genre;

    res.status(200).json(book);
});

// DELETE: Remover livro
app.delete('/api/books/:id', (req, res) => {
    const bookIndex = books.findIndex(b => b.id === parseInt(req.params.id));
    if (bookIndex === -1) return res.status(404).send('ID não encontrado.');

    const deletedBook = books.splice(bookIndex, 1);
    res.status(200).json(deletedBook);
});

// Tratamento de erros global para rotas inexistentes
app.use((req, res) => {
    res.status(404).json({ message: "Rota não encontrada" });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Servidor rodando na porta ${port}...`));