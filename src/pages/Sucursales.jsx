import { useEffect, useState } from 'react';
import { getSucursales } from '../services/api';

export default function Sucursales() {
  const [sucursales, setSucursales] = useState([]);
  const [ciudadSeleccionada, setCiudadSeleccionada] = useState('Todas');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarSucursales();
  }, []);

  const cargarSucursales = async () => {
    try {
      const data = await getSucursales();
      setSucursales(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const estaAbierto = (apertura, cierre) => {
    if (!apertura || !cierre) return false;

    const ahora = new Date();

    const minutosActuales =
      ahora.getHours() * 60 + ahora.getMinutes();

    const [ha, ma] = apertura.split(':');
    const [hc, mc] = cierre.split(':');

    const inicio =
      parseInt(ha) * 60 + parseInt(ma);

    const fin =
      parseInt(hc) * 60 + parseInt(mc);

    return (
      minutosActuales >= inicio &&
      minutosActuales <= fin
    );
  };

  const ciudades = [
    'Todas',
    'Cochabamba',
    'La Paz',
    'Santa Cruz',
  ];

  const sucursalesFiltradas =
    ciudadSeleccionada === 'Todas'
      ? sucursales
      : sucursales.filter(
          (s) => s.ciudad === ciudadSeleccionada
        );

  if (loading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          fontSize: '1.3rem',
        }}
      >
        Cargando sucursales...
      </div>
    );
  }

  return (
    <div
      style={{
        background: '#fafafa',
        minHeight: '100vh',
        paddingTop: '70px',
      }}
    >
      {/* HERO */}
      <section
        style={{
          height: '420px',
          backgroundImage:
            'url(https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1800&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'rgba(0,0,0,0.45)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            color: 'white',
            textAlign: 'center',
          }}
        >
          <h1
            style={{
              fontSize: '3rem',
              marginBottom: '15px',
            }}
          >
            Nuestras Sucursales
          </h1>

          <p
            style={{
              fontSize: '1.2rem',
              maxWidth: '700px',
            }}
          >
            Encuentra la sucursal NUBA más cercana
            y descubre las mejores marcas de belleza.
          </p>
        </div>
      </section>

      {/* FILTROS */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '15px',
          flexWrap: 'wrap',
          marginTop: '40px',
          marginBottom: '40px',
        }}
      >
        {ciudades.map((ciudad) => (
          <button
            key={ciudad}
            onClick={() =>
              setCiudadSeleccionada(ciudad)
            }
            style={{
              padding: '12px 25px',
              borderRadius: '30px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 'bold',
              background:
                ciudadSeleccionada === ciudad
                  ? '#e91e63'
                  : '#eee',
              color:
                ciudadSeleccionada === ciudad
                  ? '#fff'
                  : '#333',
              transition: '.3s',
            }}
          >
            {ciudad}
          </button>
        ))}
      </div>

      {/* GRID */}
      <div
        style={{
          width: '90%',
          margin: 'auto',
          display: 'grid',
          gridTemplateColumns:
            'repeat(auto-fit,minmax(340px,1fr))',
          gap: '30px',
          paddingBottom: '60px',
        }}
      >
        {sucursalesFiltradas.map((s) => (
          <div
            key={s.id}
            style={{
              background: 'white',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow:
                '0 10px 30px rgba(0,0,0,.08)',
              transition: '0.3s',
            }}
          >
            <img
              src={s.imagen}
              alt={s.nombre}
              style={{
                width: '100%',
                height: '260px',
                objectFit: 'cover',
              }}
            />

            <div
              style={{
                padding: '25px',
              }}
            >
              <h2
                style={{
                  marginBottom: '15px',
                }}
              >
                {s.nombre}
              </h2>

              <p>
                📍 {s.direccion}
              </p>

              <p>
                🏙️ {s.ciudad}
              </p>

              <p>
                🕒 {s.horario}
              </p>

              <div
                style={{
                  marginTop: '15px',
                  marginBottom: '20px',
                  fontWeight: 'bold',
                }}
              >
                {estaAbierto(
                  s.apertura,
                  s.cierre
                ) ? (
                  <span
                    style={{
                      color: 'green',
                    }}
                  >
                    🟢 Abierto ahora
                  </span>
                ) : (
                  <span
                    style={{
                      color: 'red',
                    }}
                  >
                    🔴 Cerrado
                  </span>
                )}
              </div>

              <a
                href={s.maps}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'block',
                  textAlign: 'center',
                  textDecoration: 'none',
                  padding: '14px',
                  borderRadius: '12px',
                  color: 'white',
                  fontWeight: 'bold',
                  background:
                    'linear-gradient(135deg,#e91e63,#9c27b0)',
                }}
              >
                📍 Cómo llegar
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}