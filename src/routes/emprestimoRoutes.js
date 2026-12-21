const express = require('express');
const router = express.Router();

const emprestimoController = require('../controllers/emprestimoController');

router.get('/emprestimos', emprestimoController.acessarEmprestimos);
router.get('/emprestimos/:id', emprestimoController.acessarEmprestimosId);
router.post('/emprestimos', emprestimoController.cadastrarEmprestimos);
router.put('/emprestimos/:id', emprestimoController.atualizarEmprestimos);
router.delete('/emprestimos/:id', emprestimoController.deletarEmprestimos);

module.exports = router;
