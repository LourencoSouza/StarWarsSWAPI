import React, { useState, useEffect } from 'react'
import {
  CCollapse,
  CContainer,
  CNavbar,
  CNavbarBrand,
  CNavbarNav,
  CNavbarToggler,
  CNavItem,
  CNavLink,
} from '@coreui/react'
import '/src/pages/Navcru.css';

export const Navbar = () => {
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
            <CNavbarNav className="me-auto mb-2 mb-lg-0">
              <CNavItem className='item'>
                <CNavLink href="/Home" active>
                  Home
                </CNavLink>
              </CNavItem>
              <CNavItem className='item'>
                <CNavLink href="/Email">Email</CNavLink>
              </CNavItem>
              <CNavItem className='item'>
                <CNavLink href="/Naves">
                 Naves
                </CNavLink>
              </CNavItem>
              <CNavItem className='item'>
                <CNavLink href="/Filmes">
                 Filmes
                </CNavLink>
                </CNavItem>  
                <CNavItem className='item'>
                <CNavLink href="/Persons">
                 Personagens
                </CNavLink>
                </CNavItem> 
                <CNavItem className='item'>
                <CNavLink href="/Planetas">
                 Planetas
                </CNavLink>
                </CNavItem> 
                <CNavItem >
                <CNavLink href="/MarcosMiguel">
                 Erro
                </CNavLink>
                </CNavItem> 
            </CNavbarNav>
          </CCollapse>
        </CContainer>
      </CNavbar>
    </>
  )
}
