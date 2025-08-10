import React from 'react'
import '../Css/Use.css'
import url from '../Img/image.png'

export default function Use() {
    const list=[
        {
            title:"Alcance Maximo:",
            desription:"850mm",
        },
        {
            title:"Carga Útil Máxima:",
            desription:"5kg",
        },
        {
            title:"Velocidad Maxima:",
            desription:"1.5m/s",
        },
        {
            title:"Precisión de Posicionamiento:",
            desription:"±0.1mm",
        },
        
        {
            title:"Grados de Libertad:",
            desription:"6 ejes",
        },
        {
            title:"Interfaz de Control:",
            desription:"Intuitiva y fácil de usar",
        }
    ]
  return (
      <section className='specifications' id='especificaciones'>
         <div className='containeer-specifications'>
            <h2 className='specifications-title'>Especificaciones Técnicas</h2>
            <div className='specs-container'>
                <div>
                    {list.map((item, index) => (
                        <div key={index} className='spec-item'>
                            <ul className='spec-list'>
                                <li>
                                    <span className="spec-label">{item.title}</span>
                                    <span>{item.desription}</span>
                                </li>
                            </ul>
                        </div>
                    ))}
                </div>
                <div className='spec-image'>
                    <img src={url} alt="Especificaciones"   />
                </div>
            </div>
         </div>
      </section>
  )
}
