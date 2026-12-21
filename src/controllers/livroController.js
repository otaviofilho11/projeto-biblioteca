const { type } = require('node:os');
const db = require('../connection/config/database');

const validarId = (id) =>
    id !== undefined &&
    id !== null &&
    String(id).trim() !== '' &&
    Number.isInteger(Number(id)) &&
    Number(id) > 0;
const validarNome = (nome) => typeof nome === 'string' && nome.trim() !== '';
const validarAutor = (autor) => typeof autor === 'string' && autor.trim() !== '';
const validarEstoque = (estoque) =>
    estoque !== undefined &&
    estoque !== null &&
    estoque !== '' &&
    Number.isInteger(Number(estoque)) &&
    Number(estoque) >= 0;

const acessarLivros = async(req,res) => {

if(req.query.autor !== undefined || req.query.nome !== undefined){
    return acessarLivrosAutorNome(req,res);
}

try {
    const [livros] = await db.query(
        `
        SELECT * FROM livros;
        `
    )

return res.status(200).json(livros);

}  catch (erro){
     return res.status(500).json({
            message:"Erro ao acessar os livros"
        });
    }
};

const acessarLivroId = async(req,res) => {
    const {id} = req.params;

try{
    const [livros] = await db.query(
        `
        SELECT * FROM livros
        WHERE id_livro = ?
        `,[id]
    )

if(livros.length === 0){
    return res.status(404).json({message:"Livro não encontrado"});
}

return res.status(200).json(livros);
  
    } catch(erro){
        return res.status(500).json({
            message:"Erro ao buscar o livro"
        });
    }
};

const acessarLivrosAutorNome = async(req,res) => {
    
}
    

//post
const adicionarLivro = async(req,res) => {

const {nome,autor,estoque} = req.body;

if (!validarNome(nome)) {
    return res.status(400).json({message:"Nome inválido"});
}

if (!validarAutor(autor)) {
    return res.status(400).json({message:"Autor inválido"});
}

if (!validarEstoque(estoque)) {
    return res.status(400).json({message:"Estoque inválido"});
}

try{

    const [livros] = await db.query(
        `
        INSERT INTO livros (nome,autor,estoque) VALUES (?,?,?)
        `,[nome.trim(),autor.trim(),estoque]
    );

    if(livros.affectedRows === 0){
        return res.status(500).json({
            message:"Erro ao adicionar o livro"
        });
    }

    return res.status(201).json({
       message:"Livro adicionado com sucesso", 
    });

        } catch(erro) {
            return res.status(500).json({
            message:"Erro ao adicionar o livro"
        });
    }
}

const atualizarLivro = async(req,res) => {

const {nome,autor,estoque} = req.body;
const {id} = req.params;

if (!validarId(id)) return res.status(400).json({message:"Id inválido"});

if (!validarNome(nome)) return res.status(400).json({message:"Nome inválido"});

if (!validarAutor(autor)) return res.status(400).json({message:"Autor inválido"});

if (!validarEstoque(estoque)) return res.status(400).json({message:"Estoque inválido"});

try{

    const [livros] = await db.query(
        `
        UPDATE livros
        SET nome = ?, autor = ?, estoque = ?
        WHERE id_livro = ?
        `,[nome.trim(),autor.trim(),estoque.trim(),id]
    );

    return res.status(200).json(livros);
    
} catch(erro){

        return res.status(500).json({message:"Erro ao atualizar o livro"});
    }
}

const deletarLivro = async(req,res) => {

const {id} = req.params;

if (!validarId(id)) return res.status(400).json({message:"Id inválido"});

try{

    const [livros] = await db.query(
        `
        DELETE FROM livros
        WHERE id_livro = ?
        `,[id]
    );

    if(livros.affectedRows === 0){
        return res.status(404).json({message:"Livro não encontrado"});
    }

    return res.status(200).json({
        message:"Livro deletado com sucesso",
        id:id}
    );

} catch (erro) {

        return res.status(500).json({message:"Erro ao deletar o livro"});
    }
}

module.exports = {
    acessarLivros,
    acessarLivrosAutorNome,
    acessarLivroId,
    adicionarLivro,
    atualizarLivro,
    deletarLivro
}
