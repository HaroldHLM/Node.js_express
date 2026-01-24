const express = require('express');
const router = express.Router();

router.get('/profesores', (req, res) =>{
    res.json({msg: 'Consulta profesores'});
});

router.post('/profesores', (req, res) =>{
   res.json({msg: 'Ingreso profesor'}); 
});

router.delete('/profesores', (req, res) =>{
   res.json({msg: 'Borrar profesor '}); 
});