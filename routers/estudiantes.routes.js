const express = require('express');
const router = express.Router();

router.get('/profesores', (req, res) =>{
    res.json({msg: 'Consulta estudiantes'});
});

router.post('/profesores', (req, res) =>{
   res.json({msg: 'Ingreso estudiantes'}); 
});

router.delete('/profesores', (req, res) =>{
   res.json({msg: 'Borrar estudiante'}); 
});