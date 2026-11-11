const bd = require("../config/conexao");

async function buscarTodos() {
    const sql = `
        SELECT *
        FROM chamados;
    `;
    const [resultado] = await bd.execute(sql);

    return resultado;
};

async function buscarPorId() {
    const sql = `
        SELECT *
        FROM chamados
        WHERE id = ?;
    `;

    const [resultado] = await bd.execute(sql, [id]);

    return resultado;
};

async function criar({titulo, descricao, prioridade, situacao}) {
    const sql = `
        INSERT INTO chamados (titulo, descricao, prioridade, situacao)
        VALUES (?, ?, ?, ?);
    `;
    const [resultado]  = await bd.execute(sql, [
        titulo, 
        descricao, 
        prioridade, 
        situacao
    ]);

    return resultado;
};

async function editar(id, dados) {
    const camposPermitidos = [
        "titulo", 
        "descricao", 
        "prioridade", 
        "situacao"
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
        UPDATE chamados
        SET ${atribuicoes}
        WHERE id = ?;
    `;

    const [resultado] = await bd.execute(sql, [...valores, id]);

    return resultado;
};

async function excluir() {
    const sql = `
        DELETE FROM chamados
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