const express = require('express');
const router = express.Router();

router.get('/', (req, res) =>{
    res.json({msg: 'Consulta profesores'});
});

router.post('/', (req, res) =>{
   res.json({msg: 'Ingreso profesor'}); 
});

router.delete('/', (req, res) =>{
   res.json({msg: 'Borrar profesor '}); 
}); 

module.exports = router;