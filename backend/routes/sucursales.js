const express = require('express');
const router = express.Router();
const db = require('../db');

// =====================
// OBTENER SUCURSALES
// =====================
router.get('/', (req, res) => {
  db.query('SELECT * FROM sucursales', (err, results) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        error: 'Error al obtener sucursales'
      });
    }

    res.json(results);
  });
});

// =====================
// CREAR SUCURSAL
// =====================
router.post('/', (req, res) => {
  const { nombre, direccion, horario, imagen } = req.body;

  db.query(
    'INSERT INTO sucursales (nombre, direccion, horario, imagen) VALUES (?, ?, ?, ?)',
    [nombre, direccion, horario, imagen],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          error: 'Error al crear sucursal'
        });
      }

      res.json({
        mensaje: 'Sucursal creada',
        id: result.insertId
      });
    }
  );
});

module.exports = router;