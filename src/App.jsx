import React, { useEffect } from 'react'
import Section from './components/Section'
import './App.css'
import Lenis from '@studio-freight/lenis'

function App() {
  
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2, // Lentitud del scroll
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Curva de suavizado
      smoothWheel: true,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)
  }, [])

  return (
    <div className="app-container">
      <header className="hero-header">
        <h1>
          <span>Conmutación de redes</span>
          <br />
          paquetes, mensajes y circuitos
        </h1>
        <p className="hero-subtitle">Características, ventajas y desventajas.</p>
        <div className="scroll-indicator">↓</div>
      </header>

      <main>
        <Section title="Conmutación de paquetes">
          <div className="section-block">
            <p className="section-description">La conmutación de paquetes es un método de transmisión de datos donde la información se divide en paquetes pequeños que viajan independientemente a través de la red, siendo reensamblados en el destino.</p>
            <h3>Características</h3>
            <ul>
              <li>Datos dividos en paquetes pequeños con enrutamiento independiente.</li>
              <li>Reensamblaje en destino, principio almacenar y reenviar.</li>
              <li>Esquema dominante en redes de datos modernas.</li>
            </ul>
            <h3>Ventajas</h3>
            <ul>
              <li>Uso eficiente del ancho de banda y multiplexación.</li>
              <li>Tolerancia a fallos y rutas alternas ante congestión.</li>
              <li>Escalabilidad para grandes redes como Internet.</li>
            </ul>
            <h3>Desventajas</h3>
            <ul>
              <li>Latencia variable y jitter.</li>
              <li>Requiere control de errores y reenvío.</li>
              <li>Más complejidad de implementación.</li>
            </ul>
          </div>
        </Section>

        <Section title="Conmutación de mensajes">
          <div className="section-block">
            <p className="section-description">La conmutación de mensajes implica el envío de mensajes completos que se almacenan y reenvían en cada nodo de la red hasta llegar al destino, sin fragmentación.</p>
            <h3>Características</h3>
            <ul>
              <li>Mensaje completo almacenado y reenviado en cada nodo.</li>
              <li>No se fragmenta, se envía de forma íntegra cuando hay enlace disponible.</li>
              <li>El enrutamiento se hace con base en la dirección final.</li>
            </ul>
            <h3>Ventajas</h3>
            <ul>
              <li>No necesita circuito dedicado.</li>
              <li>Más flexible con tráfico irregular.</li>
              <li>Permite detección y corrección de errores del mensaje completo.</li>
            </ul>
            <h3>Desventajas</h3>
            <ul>
              <li>Alta latencia por almacenamiento en nodos.</li>
              <li>Requiere buffers grandes y puede congestionar.</li>
              <li>No es ideal para tiempo real.</li>
            </ul>
          </div>
        </Section>

        <Section title="Conmutación de circuitos">
          <div className="section-block">
            <p className="section-description">La conmutación de circuitos establece un camino dedicado entre el origen y el destino antes de la transmisión de datos, reservando recursos durante toda la sesión.</p>
            <h3>Características</h3>
            <ul>
              <li>Circuito dedicado establecido antes de transmitir datos.</li>
              <li>Recurso permanece reservado durante toda la sesión.</li>
              <li>Se asemeja a una llamada telefónica tradicional (canal fijo).</li>
            </ul>
            <h3>Ventajas</h3>
            <ul>
              <li>Baja latencia y jitter mínimo.</li>
              <li>Ancho de banda garantizado.</li>
              <li>Predecible y constante en tiempo real.</li>
            </ul>
            <h3>Desventajas</h3>
            <ul>
              <li>Ineficiente para tráfico esporádico.</li>
              <li>Ocupación continua de recursos aunque no haya datos.</li>
              <li>Costes de establecimiento/terminación.</li>
            </ul>
          </div>
        </Section>

        <section className="comparison-section">
          <h2>Cuadro comparativo</h2>
          <div className="table-wrapper">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Tipo</th>
                  <th>Enrutamiento</th>
                  <th>Uso de recursos</th>
                  <th>Latencia</th>
                  <th>Ideal para</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Paquetes</td>
                  <td>Dinámico por paquete</td>
                  <td>Compartido, alto rendimiento</td>
                  <td>Variable</td>
                  <td>Internet, datos burst</td>
                </tr>
                <tr>
                  <td>Mensajes</td>
                  <td>Por mensaje completo</td>
                  <td>Buffer en nodos</td>
                  <td>Alto</td>
                  <td>Mensajes intermitentes</td>
                </tr>
                <tr>
                  <td>Circuitos</td>
                  <td>Estático por sesión</td>
                  <td>Dedicado, bajo multiplex</td>
                  <td>Bajo constante</td>
                  <td>Voz, video en tiempo real</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>Telemática - © 2026 José Torres</p>
      </footer>
    </div>
  )
}

export default App