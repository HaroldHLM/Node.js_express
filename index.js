const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Inicializando mi base de datos con express');
});

app.listen(6500,() => {
    console.log('Servidor activo');
}); 