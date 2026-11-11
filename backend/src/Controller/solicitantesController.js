const solicitantesModel =  require("../Model/solicitantesModel");

async function buscarTodos(req, res) {
    try {
        const solicitantes = await solicitantesModel.buscarTodos();

        return res.json(solicitantes);
    }catch (error) {
            console.log(error)
            return res.status(500).json({
                error: "Erro ao buscar solicitantes"
        });
    };
};

async function buscarPorId(req, res) {
    try {
        const id = req.params.id;
        const solicitantes = await solicitantesModel.buscarPorId(id);

        if(!solicitantes || solicitantes.lenght === 0){
            return res.status(404).json({
                error: "Solicitante não encontrado"
            });
        };

      return res.json(solicitantes);
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            error: "Erro ao buscar solicitante"
        });
    };
};

async function criar(req, res) {
    try {
        const {
            nomeCompleto, 
            email, 
            telefone
        } = req.body;

        const novoSolicitante = await solicitantesModel.criar({
            nomeCompleto, 
            email, 
            telefone
        });

        return res.status(201).json({
            mensagem: "Solicitante criado com sucesso",
            id: novoSolicitante.insertId
        });
    }catch (error) {
        console.log(error);
         return res.status(500).json({
            error: "Erro ao criar solicitante"
        });
    };
};

async function editar(req, res) {
    try {
        const id = req.params.id;
        const solicitantes = await solicitantesModel.buscarPorId(id);

        if (!solicitantes || solicitantes.length === 0) {
            return res.status(404).json({
                error: "solicitante não encontrado"
            });
        };

        await solicitantesModel.editar(id, req.body);

        return res.json({
            mensagem: "Solicitante editado com sucesso"
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            error: "Erro ao editar solicitante"
        });
    };
};

async function excluir(req, res) {
    try {
        const id = req.params.id;
        const solicitantes = await solicitantesModel.buscarPorId(id);

        if(!solicitantes || solicitantes.lenght === 0) {
            return res.status(404).json({
                error: "Solicitante não encontrado"
            });
        };

        await solicitantesModel.excluir(id);

        return res.json({
            mensagem: "Solicitante exclído com sucesso"
        });

    }catch (error) {
        console.log(error);
        return res.status(500).json({
            error: "Erro ao excluir solicitante"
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