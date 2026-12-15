const express = require('express');
const router = express.Router();

const livroController = require('../controllers/livroController');

//get
router.get('/livros', livroController.acessarLivros);
router.get('/livros/:id', livroController.acessarLivroId);

//post
router.post('/livros', livroController.adicionarLivro);

//put
router.put('/livros/:id', livroController.atualizarLivro);

//delete
router.delete('/livros/:id', livroController.deletarLivro);

module.exports = router;