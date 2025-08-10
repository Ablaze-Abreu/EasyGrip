import React from 'react'
import '../Css/Galeria.css'
import img1  from '../Img/Modelo2.jpg';
import img2 from '../Img/Modelo3.jpg';
import img3 from '../Img/Modelo4.jpg';
import img4 from '../Img/Modelo1.jpg';
import img5 from '../Img/Modelo5.jpg';
import img6 from '../Img/Modelo6.jpg';

function Galeria() {
const images=[
img1,img2,img3,img4,img5,img6
]
  return (
    <section className='gallery' id='galeria'>
       <div className='container-gallery'>
        <h2 className='title'>Galerias de Versiones</h2>
        <div className='gallery-grid'>
            {images.map((image, index) => (
              <div key={index} className='gallery-item'>
                <img src={image} alt={`Modelo ${index + 1}`} />
              </div>
            ))}
        </div>
       </div>
    </section>
  )
}

export default Galeria