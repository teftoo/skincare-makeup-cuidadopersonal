const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const productosRoutes = require('./routes/productos');
const authRoutes = require('./auth');
const chatRoutes = require('./routes/chat');
const sucursalesRoutes = require('./routes/sucursales');

app.use('/api/productos', productosRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/sucursales', sucursalesRoutes);

app.get('/', (req, res) => {
  res.json({ mensaje: 'API NUBA funcionando correctamente' });
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});