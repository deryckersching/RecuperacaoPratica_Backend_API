const express = require("express");
const router = express.Router();

const solicitantesController = require("../Controller/solicitantesController");

router.get("/", solicitantesController, buscarTodos);
router.get("/:id", solicitantesController, buscarPorId);
router.post("/", solicitantesController, criar);
router.put("/:id", solicitantesController, editar);
router.delete("/:id", solicitantesController, excluir);

module.exports = router;