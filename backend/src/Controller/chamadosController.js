const chamadosModel =  require("../Model/chamadosModel");

async function buscarTodos(req, res) {
    try {
        const chamados = await chamadosModel.buscarTodos();

        return res.json(chamados);
    }catch (error) {
        console.log(error)
        return res.status(500).json({
            error: "Erro ao buscar chamados"
        });
    };
};

async function buscarPorId(req, res) {
    try {
        const id = req.params.id;
        const chamados = await chamadosModel.buscarPorId(id);

        if(!chamados || chamados.lenght === 0){
            return res.status(404).json({
                error: "Chamado não encontrado"
            });
        };

      return res.json(chamados);
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            error: "Erro ao buscar chamados"
        });
    };
};

async function criar(req, res) {
    try {
        const {
            titulo, 
            descricao, 
            prioridade, 
            situacao
        } = req.body;

        const novoChamado = await chamadosModel.criar({
            titulo, 
            descricao, 
            prioridade, 
            situacao
        });

        return res.status(201).json({
            mensagem: "Chamado criado com sucesso",
            id: novoChamado.insertId
        });
    }catch (error) {
        console.log(error);
         return res.status(500).json({
            error: "Erro ao criar chamado"
        });
    };
};

async function editar(req, res) {
    try {
        const id = req.params.id;
        const chamados = await chamadosModel.buscarPorId(id);

        if (!chamados || chamados.length === 0) {
            return res.status(404).json({
                error: "Chamado não encontrado"
            });
        };

        await chamadosModel.editar(id, req.body);

        return res.json({
            mensagem: "Chamado editado com sucesso"
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            error: "Erro ao editar chamado"
        });
    };
};

async function excluir(req, res) {
    try {
        const id = req.params.id;
        const chamado = await chamadosModel.buscarPorId(id);

        if(!chamados || chamados.lenght === 0) {
            return res.status(404).json({
                error: "Chamado não encontrado"
            });
        };

        await chamadosModel.excluir(id);

        return res.json({
            mensagem: "Chamado exclído com sucesso"
        });

    }catch (error) {
        console.log(error);
        return res.status(500).json({
            error: "Erro ao excluir chamado"
        });
    };
};

module.exports = {
    buscarTodos,
    buscarPorId,
    criar,
    editar,
    excluir
}