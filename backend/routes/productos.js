const express = require('express');
const router = express.Router();
const db = require('../db');

/* =========================
   OBTENER PRODUCTOS
========================= */
router.get('/', (req, res) => {
  db.query(
    'SELECT * FROM productos',
    (err, resultados) => {
      if (err) return res.status(500).json(err);

      res.json(resultados);
    }
  );
});

/* =========================
   CREAR PRODUCTO
========================= */
router.post('/', (req, res) => {
  const {
    titulo,
    descripcion,
    fotografia,
    precio,
    categoria,
    marca
  } = req.body;

  db.query(
    `
    INSERT INTO productos
    (
      titulo,
      descripcion,
      fotografia,
      precio,
      categoria,
      marca
    )
    VALUES (?, ?, ?, ?, ?, ?)
    `,
    [
      titulo,
      descripcion,
      fotografia,
      precio,
      categoria,
      marca
    ],
    (err, resultado) => {
      if (err) return res.status(500).json(err);

      res.json({
        mensaje: 'Producto agregado',
        id: resultado.insertId
      });
    }
  );
});

/* =========================
   ACTUALIZAR PRODUCTO
========================= */
router.put('/:id', (req, res) => {
  const id = req.params.id;

  const {
    titulo,
    descripcion,
    fotografia,
    precio,
    categoria,
    marca
  } = req.body;

  db.query(
    `
    UPDATE productos
    SET
      titulo=?,
      descripcion=?,
      fotografia=?,
      precio=?,
      categoria=?,
      marca=?
    WHERE id=?
    `,
    [
      titulo,
      descripcion,
      fotografia,
      precio,
      categoria,
      marca,
      id
    ],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        mensaje: 'Producto actualizado'
      });
    }
  );
});

/* =========================
   ELIMINAR PRODUCTO
========================= */
router.delete('/:id', (req, res) => {
  const id = req.params.id;

  db.query(
    'DELETE FROM productos WHERE id=?',
    [id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        mensaje: 'Producto eliminado'
      });
    }
  );
});

module.exports = router;