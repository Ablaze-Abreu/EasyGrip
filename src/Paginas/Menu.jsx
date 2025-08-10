import React from 'react'
import '../Css/MenuDis.css'

export default function Menu() {
   const list=['Inicio','Caracteristicas',"Especificaciones","Galeria",'Precios']
    const toId = (text) => text.toLowerCase().replace(/\s+/g, '');
   
  return (
    <header>
      <nav className='container-menu'>
        <div className='logo'>Easy<span className='grip '>Grip</span></div>
          <ul className='nav-links'>
            {list.map((name,i)=>(
            <li key={i}><a href={`#${toId(name)}`}>{name}</a></li>
            ))}
          </ul>
    </nav>
    </header>
  )
}
