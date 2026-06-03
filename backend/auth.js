const express = require('express');
const router = express.Router();
const db = require('./db');

router.post('/login', (req, res) => {

  const { email, password } = req.body;

  db.query(
    'SELECT * FROM usuarios WHERE email=? AND password=?',
    [email, password],
    (err, resultado) => {

      if (err)
        return res.status(500).json(err);

      if (resultado.length === 0)
        return res.status(401).json({
          mensaje: 'Credenciales incorrectas'
        });

      res.json({
        token: 'nuba-token',
        user: resultado[0]
      });

    }
  );

});

module.exports = router;