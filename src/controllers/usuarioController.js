const db = require('../connection/config/database');

const validarId = (id) =>
    id !== undefined &&
    id !== null &&
    String(id).trim() !== '' &&
    Number.isInteger(Number(id)) &&
    Number(id) > 0;
const validarNome = (nome) => typeof nome === 'string' && nome.trim() !== '';
const validarCarteirinha = (carteirinha) =>
    carteirinha !== undefined &&
    carteirinha !== null &&
    carteirinha !== '' &&
    Number.isInteger(Number(carteirinha)) &&
    Number(carteirinha) >= 0 &&
    Number(carteirinha) <= 1;


const acessarUsuarios = async(req,res) => {

try{

const [usuarios] = await db.query(
    `
    SELECT * FROM usuarios
    `
);

return res.status(200).json(usuarios);

} catch(erro) {
        res.status(500).json({message:"Erro ao consultar os usuários"});
        console.error(`ERro na consulta:${erro}`);    
    }
}

const acessarUsuariosId = async(req,res) => {

    const {id} = req.params;
    if (!validarId(id)) {

        return res.status(400).json({
            message:"Id inválido"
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

    if (!validarNome(nome)) {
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
        return res.status(500).json({message:"Erro ao buscar no banco"});
    }   
}

//post

const adicionarUsuario = async(req,res) => {

const {nome,carteirinha} = req.body;
const carteirinhaNumerico = Number(carteirinha);

if (!validarNome(nome)) {
        return res.status(400).json({
            message:"Nome inválido"
        });
    }

if (!validarCarteirinha(carteirinha)) {

    return res.status(400).json({message:"Número da carteirinha inválido"});

    }

try{

    const [usuarios] = db.query(
        `
         INSERT INTO usuarios (nome,carteirinha) VALUES (?,?)
        `,[nome.trim(),carteirinhaNumerico.trim()]
    );

if(usuarios.affectedRows === 0){
    return res.status(500).json({
        message:"Erro, nenhuma modificação feita"
    });

return res.status(200).json(usuarios);
}
    } catch(erro) {
        return res.status(500).json({
            message:"Erro ao cadastrar o usuário"
        });
    }
}

const atualizarUsuario = async(req,res) => {

    const {id} = req.params;
    const idNumerico = Number(id);
    const {nome,carteirinha} = req.body;
    const carteirinhaNumerico = Number(carteirinha);

    if (!validarId(id)) {
        return res.status(400).json({
            message:"Id inválido"
        });
    }

    if (!validarNome(nome)) {

        return res.status(400).json({
            message:"Nome inválido"
        });
    }

    if (!validarCarteirinha(carteirinha)) {
        return res.status(400).json({
            message:"Carteirinha inválida"
        });
    }

try{

    const [usuarios] = await db.query(
        `
        UPDATE usuarios
        SET nome = ?,
        carteirinha = ?
        WHERE id = ?
        `,[nome,carteirinhaNumerico,idNumerico]
    );

    if(usuarios.affectedRows === 0){
        
        return res.status(500).json({
            message:"Erro na requisição"
        });
    }

    } catch (erro) {
        
        return res.status(500).json({
            message:"Erro na requisição"
        });
    }
}

const deletarUsuario = async(req,res) => {
   
    const {id} = req.params;

    if (!validarId(id)) {
        return res.status(400).json({
            message:"Id inválido"
        });
    }

try {

    const [usuarios] = await db.query(
        `
        DELETE from usuarios
        WHERE id = ?
        `,[id]
    );

    if(usuarios.affectedRows === 0){
        return res.status.json({
            message:"Erro, nenhum usuário alterado"
        });
    }

    return res.status(200).json(usuarios);

    } catch (erro) {

        return res.status(500).json({
            message:"Falha na requisição"
        });
    }
}

module.exports = {

    acessarUsuarios,
    acessarUsuariosId,
    acessarUsuariosNome,
    adicionarUsuario,
    atualizarUsuario,
    deletarUsuario

};
