import React from 'react'
import '../Css/Cards.css'

function Funciones() {
    const features = [
  {
    icon: "⚡",
    title: "Alta Precisión",
    description: "Precisión de posicionamiento de ±0.1mm para trabajos que requieren máxima exactitud",
  },
  {
    icon: "🔧",
    title: "6 Grados de Libertad",
    description: "Movimiento completo en 6 ejes para máxima versatilidad en aplicaciones complejas",
  },
  {
    icon: "💪",
    title: "Carga Útil 5kg",
    description: "Capacidad para manipular objetos de hasta 5kg con total estabilidad y control",
  },
  {
    icon: "🖥️",
    title: "Control Inteligente",
    description: "Sistema de control avanzado con interfaz intuitiva y programación simplificada",
  },
  {
    icon: "🔒",
    title: "Seguridad Integrada",
    description: "Sensores de seguridad y sistemas de parada de emergencia para operación segura",
  },
  {
    icon: "🔄",
    title: "Fácil Integración",
    description: "Compatible con sistemas existentes y protocolos de comunicación estándar",
  },
]
  return (
      <section className="features" id='caracteristicas'>
        <div className="container-features">
          <h2>Caracteristicas Principales</h2>
          <div className="grids">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default Funciones