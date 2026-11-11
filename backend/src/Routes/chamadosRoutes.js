const express = require("express");
const router = express.Router();

const chamadosController = require("../Controller/chamadosController");

router.get("/", chamadosController, buscarTodos);
router.get("/:id", chamadosController, buscarPorId);
router.post("/", chamadosController, criar);
router.put("/:id", chamadosController, editar);
router.delete("/:id", chamadosController, excluir);

module.exports = router;