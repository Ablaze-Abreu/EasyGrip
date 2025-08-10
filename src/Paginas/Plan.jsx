import React from 'react'
import'../Css/Precios.css'

export default function Plan() {
const lists=[
    {
        icon: '✓',
        description: 'Brazo mecánico de 6 ejes'
    },
    {
        icon: '✓',
        description: 'Carga útil hasta 5kg'
    },
    {
        icon: '✓',
        description: 'Software profesional completo'
    },
    {
        icon: '✓',
        description: 'Instalación profesional'
    },
    {
       icon: '✓',
       description: 'Capacitación de 8 horas'
    },
    {
      icon: '✓',
      description:'Garantía extendida 3 años'
    },
    {
      icon:'✓',
      description: 'Soporte técnico prioritario'
    },
]


function contactarEspecialista() {
 const mensaje='Estoy interesado en el paquete Profesional del Easygrip. Por favor, envíenme más información sobre el producto y los pasos para realizar la compra.';
  const numeroTelefono='1234567890'; // Reemplaza con el número de teléfono del especialista
  const urlWhatsApp=`https://api.whatsapp.com/send?phone=${numeroTelefono}&text=${encodeURIComponent(mensaje)}`;
  if (confirm('¿Deseas contactar a nuestro equipo de ventas para el paquete Profesional?')) {
    window.open(urlWhatsApp, '_blank');
  }
}
  return (
              <div className="package-card  featured">
              <div className="package-header">
                <h3>Profesional</h3>
                <p className="description">Ideal para industria y aplicaciones avanzadas</p>
              </div>
              <div className="package-price">
                <span className="orginal-price">$19,999</span>
                <span className="price-amount">
                    <span className="price-currency">$</span>12,999
                </span>
                <div className="price-period">Pago único • Ahorra $2,000</div>
              </div>
              <ul className="package-features">
                {lists.map((item, index) => (
                  <li key={index} className={item.icon === '✓' ? 'included' : 'not-included'}>
                    <span className="feature-icons">{item.icon}</span>
                    {item.description}
                  </li>
                ))}
              </ul> 
              <button className="package-button" onClick={contactarEspecialista}>Comprar Ahora</button>
            </div>
  )
}
