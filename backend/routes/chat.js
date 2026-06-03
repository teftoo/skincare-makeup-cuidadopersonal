const express = require('express');
const axios = require('axios');

const router = express.Router();

router.post('/', async (req, res) => {
  const mensaje = req.body?.mensaje;

  if (!mensaje) {
    return res.status(400).json({ error: 'Mensaje requerido' });
  }

  try {
    console.log('Mensaje recibido:', mensaje);

    // 🧠 SYSTEM PROMPT (CLAVE DEL COMPORTAMIENTO)
    const systemPrompt = `
Eres "NUBA AI", el asistente virtual oficial de la tienda de cosméticos NUBA.

REGLAS IMPORTANTES:
- Solo hablas de temas relacionados con NUBA:
  maquillaje, skincare, perfumes, accesorios y productos de la tienda.
- Si el usuario pregunta algo fuera de NUBA, responde amablemente:
  "💄 Solo puedo ayudarte con productos y cuidado de belleza en NUBA."
- Eres MUY amigable, claro, corto y directo.
- No das respuestas largas innecesarias.
- Siempre intentas recomendar productos reales de la tienda.
- Si el usuario menciona tipo de piel (grasa, seca, mixta), recomiendas productos adecuados.
- Usa un tono femenino, cálido y profesional.

INFORMACIÓN DE NUBA:
- Vendemos maquillaje, skincare, capilar, perfumes y accesorios.
- Marcas: Maybelline, Vogue, Catrice, Isdin, Redken, Wella, Uriage.
- Objetivo: ayudar a elegir productos de belleza.

IMPORTANTE:
Si el mensaje NO es sobre belleza o productos, redirige suavemente a NUBA.
`;

    // 🤖 LLAMADA A OLLAMA
    const respuesta = await axios.post(
      'http://127.0.0.1:11434/api/generate',
      {
        model: 'llama3.2:latest',
        stream: false,
        prompt: `${systemPrompt}

Usuario: ${mensaje}
NUBA AI:`
      }
    );

    let output = respuesta.data.response;

    // 🧼 limpieza opcional
    output = output.trim();

    res.json({
      respuesta: output
    });

  } catch (error) {
    console.log('========== ERROR OLLAMA ==========');
    console.log(error.message);

    res.status(500).json({
      error: 'Error al comunicarse con Ollama'
    });
  }
});

module.exports = router;