const express = require('express');
const app = express();
const profesoresRoutes = require("./routers/profesores.routes");
const estudiantesRoutes = require("./routers/estudiantes.routes");

app.get('/', (req, res) => {
    res.send('Inicializando mi base de datos con express');
});

app.use("./profesores", profesoresRoutes);
app.use("./estudiantes", estudiantesRoutes)

app.listen(6500,() => {
    console.log('Servidor activo');
}); 