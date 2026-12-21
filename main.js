const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.json());

//rotas
const livroRoutes = require('./src/routes/livroRoutes');
app.use(livroRoutes);

const emprestimoRoutes = require('./src/routes/emprestimoRoutes');
app.use(emprestimoRoutes);

app.listen(PORT, () => {
    console.log(`Servidor Rodando -> http://localhost:${PORT}`);
});