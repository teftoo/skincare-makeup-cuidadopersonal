import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
    },
  },
};

const Acerca = () => {
  return (
    <div
      style={{
        paddingTop: '65px',
        background: '#fafafa',
        overflow: 'hidden',
      }}
    >
      {/* HERO */}
      <section
        style={{
          height: '85vh',
          minHeight: '600px',
          position: 'relative',
          backgroundImage:
            'url(https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1800&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.45))',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            padding: '20px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <p
              style={{
                color: '#f8bbd0',
                letterSpacing: '4px',
                textTransform: 'uppercase',
                fontWeight: '600',
                marginBottom: '20px',
              }}
            >
              Nueva Belleza
            </p>

            <h1
              style={{
                color: 'white',
                fontSize: 'clamp(3rem, 8vw, 5.5rem)',
                fontFamily: "'Playfair Display', serif",
                marginBottom: '25px',
              }}
            >
              Acerca de NUBA
            </h1>

            <p
              style={{
                color: '#f5f5f5',
                maxWidth: '800px',
                margin: 'auto',
                lineHeight: '1.9',
                fontSize: '1.2rem',
              }}
            >
              Más de dos décadas inspirando confianza,
              autenticidad y bienestar en miles de personas
              a través de la belleza.
            </p>
          </motion.div>
        </div>
      </section>

      {/* HISTORIA */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '100px 30px',
        }}
      >
        <h2
          style={{
            textAlign: 'center',
            fontSize: '2.8rem',
            color: '#e91e63',
            marginBottom: '40px',
            fontFamily: "'Playfair Display', serif",
          }}
        >
          Nuestra Historia
        </h2>

        <p
          style={{
            textAlign: 'center',
            color: '#555',
            lineHeight: '2',
            fontSize: '1.15rem',
            maxWidth: '900px',
            margin: '0 auto',
          }}
        >
          NUBA nació con la visión de acercar a Bolivia las
          mejores experiencias en belleza y cuidado personal.
          Desde nuestros inicios hemos trabajado para ofrecer
          productos de alta calidad, asesoramiento profesional
          y una atención cercana que permita a cada persona
          sentirse segura, auténtica y única.
        </p>
      </motion.section>

      {/* ESTADISTICAS */}
      <section
        style={{
          padding: '40px 20px 100px',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: 'auto',
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fit,minmax(220px,1fr))',
            gap: '25px',
          }}
        >
          {[
            {
              numero: '20+',
              texto: 'Años de experiencia',
            },
            {
              numero: '11+',
              texto: 'Sucursales',
            },
            {
              numero: '3',
              texto: 'Ciudades',
            },
            {
              numero: 'Miles',
              texto: 'Clientes felices',
            },
          ].map((item) => (
            <motion.div
              key={item.texto}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              style={{
                background: 'white',
                borderRadius: '24px',
                padding: '40px',
                textAlign: 'center',
                boxShadow:
                  '0 15px 35px rgba(0,0,0,.08)',
              }}
            >
              <h3
                style={{
                  fontSize: '3rem',
                  color: '#e91e63',
                  marginBottom: '10px',
                }}
              >
                {item.numero}
              </h3>

              <p
                style={{
                  color: '#666',
                  fontWeight: '500',
                }}
              >
                {item.texto}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* MISION VISION */}
      <section
        style={{
          background:
            'linear-gradient(135deg,#fff0f6,#f8f1ff)',
          padding: '100px 20px',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: 'auto',
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fit,minmax(350px,1fr))',
            gap: '30px',
          }}
        >
          <motion.div
            whileHover={{ scale: 1.03 }}
            style={{
              background: 'white',
              borderRadius: '24px',
              padding: '40px',
              boxShadow:
                '0 15px 35px rgba(0,0,0,.08)',
            }}
          >
            <h2
              style={{
                color: '#9c27b0',
                marginBottom: '20px',
              }}
            >
              ✨ Nuestra Misión
            </h2>

            <p
              style={{
                color: '#555',
                lineHeight: '1.9',
              }}
            >
              Inspirar confianza y autenticidad,
              ofreciendo productos de belleza de
              calidad y experiencias memorables para
              cada cliente.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            style={{
              background: 'white',
              borderRadius: '24px',
              padding: '40px',
              boxShadow:
                '0 15px 35px rgba(0,0,0,.08)',
            }}
          >
            <h2
              style={{
                color: '#9c27b0',
                marginBottom: '20px',
              }}
            >
              🌎 Nuestra Visión
            </h2>

            <p
              style={{
                color: '#555',
                lineHeight: '1.9',
              }}
            >
              Ser la empresa líder en belleza y
              bienestar en Bolivia, reconocida por la
              excelencia de nuestro servicio y el valor
              que aportamos a la vida de nuestros
              clientes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* VALORES */}
      <section
        style={{
          padding: '100px 20px',
        }}
      >
        <h2
          style={{
            textAlign: 'center',
            fontSize: '2.8rem',
            color: '#e91e63',
            marginBottom: '60px',
            fontFamily: "'Playfair Display', serif",
          }}
        >
          Nuestros Valores
        </h2>

        <div
          style={{
            maxWidth: '1200px',
            margin: 'auto',
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fit,minmax(250px,1fr))',
            gap: '25px',
          }}
        >
          {[
            ['✨', 'Belleza'],
            ['💜', 'Confianza'],
            ['🌎', 'Diversidad'],
            ['🤝', 'Cercanía'],
          ].map(([icono, texto]) => (
            <motion.div
              key={texto}
              whileHover={{
                scale: 1.05,
              }}
              style={{
                background: 'white',
                padding: '35px',
                borderRadius: '24px',
                textAlign: 'center',
                boxShadow:
                  '0 10px 30px rgba(0,0,0,.08)',
              }}
            >
              <div
                style={{
                  fontSize: '3rem',
                  marginBottom: '15px',
                }}
              >
                {icono}
              </div>

              <h3>{texto}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PRESENCIA */}
      <section
        style={{
          background:
            'linear-gradient(135deg,#e91e63,#9c27b0)',
          color: 'white',
          padding: '100px 20px',
          textAlign: 'center',
        }}
      >
        <h2
          style={{
            fontSize: '3rem',
            marginBottom: '25px',
          }}
        >
          Presencia Nacional
        </h2>

        <p
          style={{
            maxWidth: '800px',
            margin: 'auto',
            lineHeight: '2',
            fontSize: '1.15rem',
          }}
        >
          Estamos presentes en Cochabamba,
          La Paz y Santa Cruz, llevando
          belleza, bienestar y confianza
          a miles de personas cada día.
        </p>

        <div
          style={{
            marginTop: '35px',
            fontSize: '1.3rem',
            fontWeight: '600',
          }}
        >
          📍 Cochabamba • 📍 La Paz • 📍 Santa Cruz
        </div>
      </section>

      {/* CIERRE */}
      <section
        style={{
          background: 'white',
          textAlign: 'center',
          padding: '120px 30px',
        }}
      >
        <h2
          style={{
            fontSize: '3rem',
            color: '#e91e63',
            marginBottom: '25px',
            fontFamily: "'Playfair Display', serif",
          }}
        >
          La belleza es una forma de expresión
        </h2>

        <p
          style={{
            maxWidth: '850px',
            margin: 'auto',
            color: '#666',
            lineHeight: '2',
            fontSize: '1.15rem',
          }}
        >
          En NUBA creemos que cada persona tiene una
          esencia única. Nuestro compromiso es ayudarte
          a descubrir productos que potencien tu confianza,
          resalten tu personalidad y acompañen cada etapa
          de tu vida.
        </p>
      </section>
    </div>
  );
};

export default Acerca;