const db = require('../connection/config/database');

//get
const acessarUsuarios = async(req,res) => {

try{

const [usuarios] = await db.query(
    `
    SELECT * FROM usuarios
    `
);

return res.status(200).json(usuarios);

} catch(erro) {
        res.status(500).json({message:"Erro Na Consulta"});
        console.error(`ERro na consulta:${erro}`);    
    }
}

const acessarUsuariosId = async(req,res) => {
// usar id numerico para caso vier uma string vazia nao dar falso positivo

    const {id} = req.params;
    const idNumerico = Number(id);

    if(!id || isNaN(idNumerico) || id >= 0){

        return res.status(400).json({
            message:"Id inválido!"
        });
    }

try {
    const [usuarios] = await db.query(
        `
        SELECT * from usuarios
        WHERE id = ?
        `,[id]
    );

    if(usuarios.length === 0){
        return res.status(404).json({
            message:"Usuário não encontrado"
        });
    }

    return res.status(200).json(usuarios);

    } catch (erro) {
        return res.status(500).json({
            message:"Erro ao consultar o banco"
        });
    }
}

const acessarUsuariosNome = async(req,res) => {

const {nome} = req.query;

    if(!nome || typeof nome != 'string' || nome.trim() === ''){
        return res.status(400).json({
            message:"Nome inválido"
        });
    }

try {

const [usuarios] = await db.query(
    `
        SELECT * from usuarios
        WHERE nome LIKE ?
    `,[`%${nome}%`]
);

if(usuarios.length === 0){
    return res.status(500).json({
        message:"Erro na busca"
    });
}

return res.status(200).json(usuarios);

} catch(erro){
        return res.status(500).json({message:"erro ao buscar no banco"});
    }   
}

//post

const adicionarUsuario = async(req,res) => {

const {nome,carteirinha} = req.body;
const carteirinhaNumerico = Number(carteirinha);

if(!nome || typeof nome !== 'string' || nome.trim() === ''){
        return res.status(400).json({
            message:"Nome inválido"
        });
    }

if( carteirinhaNumerico === undefined         ||
    carteirinhaNumerico === null ||
    isNaN(carteirinhaNumerico)  ||
    carteirinhaNumerico != 0 && carteirinhaNumerico !=1
){

    return res.status(400).json({message:"Numero da carteirinha Inválida"});

    }

try{

    const [usuarios] = db.query(
        `
         INSERT INTO usuarios (nome,carteirinha) VALUES (?,?)
        `,[nome.trim(),carteirinhaNumerico.trim()]
    );

if(usuarios.affectedRows === 0){
    res.status(500).json({
        message:"Erro, nenhuma modificação feita"
    });

return res.status(200).json(usuarios);
}
    } catch(erro) {
        res.status(500).json({
            message:"Erro ao cadastrar usuario"
        });
    }
}

const atualizarUsuario = async(req,res) => {
    
}

module.exports = {

    acessarUsuarios,
    acessarUsuariosId,
    acessarUsuariosNome

};
