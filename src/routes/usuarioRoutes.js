const express = require('express');
const router = express.Router();

const usuarioControllers = require('../controllers/usuarioController');

router.get('/acessarUsuarios',usuarioControllers.acessarUsuarios);
router.get('/acessarUsuarios/:id',usuarioControllers.acessarUsuariosId);
router.get('/acessarUsuarios',usuarioControllers.acessarUsuariosNome);
router.get('/acessarUsuarios',usuarioControllers.adicionarUsuario);
router.get('/acessarUsuarios/:id',usuarioControllers.atualizarUsuario);
router.get('/acessarUsuarios/:id',usuarioControllers.deletarUsuario);