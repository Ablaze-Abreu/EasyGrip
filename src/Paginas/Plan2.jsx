import React from 'react'
import '../Css/Precios.css'

export default function Plan2() {
const premiumFeatures = [
  { icons: "✓", text: "Todo del paquete Profesional" },
  { icons: "✓", text: "Personalización de software" },
  { icons: "✓", text: "Integración con sistemas existentes" },
  { icons: "✓", text: "Capacitación para todo el equipo" },
  { icons: "✓", text: "Mantenimiento incluido 1 año" },
  { icons: "✓", text: "Soporte 24/7" },
  { icons: "✓", text: "Garantía 5 años" }
];

function contactarEspecialista() {
 const mensaje='Estoy interesado en el paquete Enterprise del Easygrip. Por favor, envíenme más información sobre el producto y los pasos para realizar la compra.';
  const numeroTelefono='1234567890'; // Reemplaza con el número de teléfono del especialista
  const urlWhatsApp=`https://api.whatsapp.com/send?phone=${numeroTelefono}&text=${encodeURIComponent(mensaje)}`;
  if (confirm('¿Deseas contactar a nuestro equipo de ventas para el paquete Enterprise?')) {
    window.open(urlWhatsApp, '_blank');
  }
}

  return (
    <div className="packege-grid">
                <div className="package-card">
                  <div className="package-header">
                    <h3>Enterprise</h3>
                    <p className="description">Solución completa para grandes empresas</p>
                  </div>
                  <div className="package-price">
                    <span className="price-currency">$24,999</span>
                    <div className="price-period">Incluye todo + personalización</div>
                  </div>
                  <ul className="package-features">
                    {premiumFeatures.map((item, index) => (
                      <li key={index} className={item.icons === '✓' ? 'included' : 'not-included'}>
                        <span className="feature-icons">{item.icons}</span>
                        {item.text}
                      </li>
                    ))}
                  </ul>
                  <button className="package-button" onClick={contactarEspecialista}>Contactar Especialista</button>
                </div>
              </div>  
  )      

}
