import React from 'react'
import '../Css/Precios.css'
import Plan from './Plan.jsx'
import Plan2 from './Plan2.jsx'
export default function Precios() {
const prices=[
  {
    icon:'✓',
    description:'Brazo mecánico de 6 ejes',
  },
  {
    icon:'✓',
    description:'carga útil de 5kg',
  },
  {
    icon:'✓',
    description:'Software básico incluido'
  },
  {
    icon:'✓',
    description:'Manual de usuario',
  },
  {
    icon:'✓',
    description:'Garantia de 1 año',
  },
  {
    icon:'✗',
    description:'Instalacion Profesional',
  },
  {
    icon:'✗',
    description:'Capacitacion avanzada',
  }
]

function contactarEspecialista() {
 const mensaje='Estoy interesado en el paquete Basico del Easygrip. Por favor, envíenme más información sobre el producto y los pasos para realizar la compra.';
  const numeroTelefono='1234567890'; // Reemplaza con el número de teléfono del especialista
  const urlWhatsApp=`https://api.whatsapp.com/send?phone=${numeroTelefono}&text=${encodeURIComponent(mensaje)}`;
  if (confirm('¿Deseas contactar a nuestro equipo de ventas para el paquete basico?')) {
    window.open(urlWhatsApp, '_blank');
  }
}



  return (
    <section className='price' id='precios'>
      <div className='container-prices'>
        <div className="prices-header">
          <h2 className='titles'>Precios</h2>
          <p className='subtitle'>
             Elige el paquete que mejor se adapte a tus necesidades. 
             Todos incluyen garantía completa y soporte técnico especializado.
          </p>
          </div>
          <div className="packege-grid">
            <div className="package-card">
              <div className="package-header">
                <h3>Basico</h3>
                <p className="description">Este es el paquete básico.</p>
              </div>
              <div className="package-price">
                <span className="price-currency">$12,999</span>
                <div className="price-period">Pago único</div>
              </div>
              <ul className="package-features">
                {prices.map((item, index) => ( 
                  <li key={index} className={item.icon === '✓' ? 'included' : 'not-included'}>
                    <span className={`feature-icons ${item.icon === '✓' ? '✗' : 'not-included'}`}>{item.icon}</span>
                    {item.description}
                  </li>
                ))}
              </ul>
              <button className="package-button" onClick={contactarEspecialista}>Solictar Cotizacion</button>
            </div>
            <Plan/>
            <Plan2/>
          </div>
        </div>
    </section>
  )
}
