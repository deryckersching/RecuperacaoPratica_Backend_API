const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const app = express();
const PORT = process.env.API_PORT;

const solicitantesRoutes = require("./src/Routes/solicitantesRoutes");
const chamadosRoutes = require("./src/Routes/chamadosRoutes");

app.use(express.json());
app.use("/solicitantes", solicitantesRoutes);
app.use("/chamados", chamadosRoutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta: ${PORT}\nhttp://localhost:${PORT}`)
});