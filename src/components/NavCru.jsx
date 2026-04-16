import React, { useState, useEffect } from 'react'
import {
  CCollapse,
  CContainer,
  CNavbar,
  CNavbarBrand,
  CNavbarToggler,
} from '@coreui/react'
import '/src/pages/Navcru.css';

export const Navcru = () => {
  const [visible, setVisible] = useState(false)

const [logoSorteada, setLogoSorteada] = useState('');

  const listaLogos = [
    "/src/logos/PrimeiraOrdem.png",
    "/src/logos/SenadoGalatico.webp",
    "/src/logos/ImperioSith.png",
    "/src/logos/AliancaRebelde.png",
    "/src/logos/ordemjedi.jpg",
    "/src/logos/NovaRepublica.png",
    "/src/logos/ImperioGalatico.png",
    "/src/logos/Separatistas.png",
    "/src/logos/Republica.png",
  ];

  useEffect(() => {
    const indiceAleatorio = Math.floor(Math.random() * listaLogos.length);
    
    
    setLogoSorteada(listaLogos[indiceAleatorio]);
  }, []);
  return (
    <>
      <CNavbar expand="lg" className="Navbar">
        <CContainer fluid className='organiza'>
          <CNavbarToggler
            aria-label="Toggle navigation"
            aria-expanded={visible}
            onClick={() => setVisible(!visible)}
          />
          {logoSorteada && (
            <img src={logoSorteada} alt="Logo Aleatória" className="logo-img" />
          )}
          <CCollapse className="navbar-collapse" visible={visible}>
          </CCollapse>
        </CContainer>
      </CNavbar>
    </>
  )
}

