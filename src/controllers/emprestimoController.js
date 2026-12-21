const db = require('../connection/config/database');

const validarId = (id) =>
    id !== undefined &&
    id !== null &&
    String(id).trim() !== '' &&
    Number.isInteger(Number(id)) &&
    Number(id) > 0;
const validarData = (data) => typeof data === 'string' && data.trim() !== '';

const acessarEmprestimos = async (req, res) => {

try {
    const [emprestimos] = await db.query(
        'SELECT * FROM emprestimoLivro'
    );

    return res.status(200).json(emprestimos);
    } catch (erro) {
        return res.status(500).json({
            message: 'Erro ao consultar os empréstimos'
        });
    }
};

const acessarEmprestimosId = async (req, res) => {

    const { id } = req.params;

    if (!validarId(id)) {
        return res.status(400).json({
            message: 'Id inválido'
        });
    }

    try {
        const [emprestimos] = await db.query(
            'SELECT * FROM emprestimoLivro WHERE id_emprestimo = ?',
            [Number(id)]
        );

        if (emprestimos.length === 0) {
            return res.status(404).json({
                message: 'Empréstimo não encontrado'
            });
        }

        return res.status(200).json(emprestimos[0]);
    } catch (erro) {
        return res.status(500).json({
            message: 'Erro ao buscar o empréstimo'
        });
    }
};

const cadastrarEmprestimos = async (req, res) => {
    
    const { idUser, idLivro, dataEmprestimo, dataDevolucao } = req.body;

    if (!validarId(idUser) || !validarId(idLivro)) {
        return res.status(400).json({
            message: 'Id inválido'
        });
    }

    if (!validarData(dataEmprestimo) || !validarData(dataDevolucao)) {
        return res.status(400).json({
            message: 'Data inválida'
        });
    }

    try {
        const [resultado] = await db.query(
            `
            INSERT INTO emprestimoLivro (idUser, idLivro, dataEmprestimo, dataDevolucao)
            VALUES (?, ?, ?, ?)
            `,
            [
                Number(idUser),
                Number(idLivro),
                dataEmprestimo,
                dataDevolucao
            ]
        );

        if (resultado.affectedRows === 0) {
            return res.status(500).json({
                message: 'Erro ao cadastrar, nenhuma alteração realizada'
            });
        }

        if (resultado.length === 0) {
            return res.status(404).json({
                message: 'Erro ao cadastrar, nenhuma alteração realizada'
            });
        }
    } catch (erro) {
        return res.status(500).json({
            message: 'Erro ao cadastrar'
        });
    }
};

const atualizarEmprestimos = async (req, res) => {
    
    const { idEmprestimo } = req.params;
    const { idUser, idLivro, dataEmprestimo, dataDevolucao } = req.body;

    if (!validarId(idEmprestimo) || !validarId(idLivro)) {
        return res.status(400).json({
            message: 'Id inválido'
        });
    }

    if (!validarData(dataEmprestimo) || !validarData(dataDevolucao)) {
        return res.status(400).json({
            message: 'Data inválida'
        });
    }

    try {
        const [resultado] = await db.query(
            `
            UPDATE from emprestimoLivro
            SET id_User = ?, id_livro = ?, dataEmprestimo = ?, dataDevolucao = ?
            WHERE id_emprestimo = ?
            `,
            [
                Number(idUser),
                Number(idLivro),
                dataEmprestimo,
                dataDevolucao
            ]
        );
    } catch (erro) {
        return res.status(500).json({
            message: 'Erro ao atualizar empréstimos'
        });
    }
};

const deletarEmprestimos = async (req, res) => {
    
    const { idEmprestimo } = req.params;

    if (!validarId(idEmprestimo)) {
        return res.status(400).json({
            message: 'Id inválido'
        });
    }

    try {
        const [resultado] = await db.query(
            `
            DELETE FROM emprestimoLivro
            WHERE id = ?
            `,
            [
                Number(idEmprestimo)
            ]
        );
    } catch (erro) {
        return res.status(500).json({
            message: 'Erro ao deletar empréstimo'
        });
    }
};

module.exports = {
    acessarEmprestimos,
    acessarEmprestimosId,
    cadastrarEmprestimos,
    atualizarEmprestimos,
    deletarEmprestimos
};
