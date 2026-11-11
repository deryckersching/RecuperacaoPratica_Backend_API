const bd = require("../config/conexao");

async function buscarTodos() {
    const sql = `
        SELECT *
        FROM solicitantes;
    `;
    const [resultado] = await bd.execute(sql);

    return resultado;
};

async function buscarPorId() {
    const sql = `
        SELECT *
        FROM solicitantes
        WHERE id = ?;
    `;

    const [resultado] = await bd.execute(sql, [id]);

    return resultado;
};

async function criar({nomeCompleto, email, telefone}) {
    const sql = `
        INSERT INTO solicitantes (nomeCompleto, email, telefone)
        VALUES (?, ?, ?);
    `;
    const [resultado]  = await bd.execute(sql, [
        nomeCompleto, 
        email, 
        telefone
    ]);

    return resultado;
};

async function editar(id, dados) {
    const camposPermitidos = [
        "nomeCompleto", 
        "email", 
        "telefone"
    ];

    const campos = Object.keys(dados);

    if (
        campos.length === 0 ||
        campos.some(campo => !camposPermitidos.includes(campo))
    ) {
        throw new Error("Campos (variáveis) de atualização inválidos");
    };

    const atribuicoes = campos.map(campo => `\`${campo}\` = ?`).join(", ");
    const valores = campos.map(campo => dados[campo]);

    const sql = `
        UPDATE solicitantes
        SET ${atribuicoes}
        WHERE id = ?;
    `;

    const [resultado] = await bd.execute(sql, [...valores, id]);

    return resultado;
};

async function excluir() {
    const sql = `
        DELETE FROM solicitantes
        WHERE id = ?;
    `;

    const [resultado] = await bd.execute(sql, [id]);

    return resultado.affectedRows;
};


module.exports = {
    buscarTodos,
    buscarPorId,
    criar,
    editar,
    excluir
};