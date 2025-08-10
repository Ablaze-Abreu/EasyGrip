import React from 'react'
import '../Css/Body.css'
import  url from '../Img/pinser.png'
export default function Body() {
    
  return (
    <div className='container-body' id='inicio'>
      <div className='container-text'>
        <h1 className='hero-title'>Arm<span className='pinser'>pinser</span></h1>
        <p className='hero-texts'>El brazo robótico más avanzado para <strong>industria</strong> y <strong>educación</strong>
          <br />precisión, fuerza y tecnología en la palma de tu mano.
        </p>
      </div>
      <div className='container-img'>
        <img src={url} alt="Pinser" />
      </div>
    </div>
  )
}
