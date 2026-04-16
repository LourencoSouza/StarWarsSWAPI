import React, { useState } from 'react'
import {
  CCollapse,
  CContainer,
  CNavbar,
  CNavbarBrand,
  CNavbarToggler,
} from '@coreui/react'

export const NavErro = () => {
  const [visible, setVisible] = useState(false)
  return (
    <>
      <CNavbar expand="lg" className="bg-body-tertiary">
        <CContainer fluid>
          <CNavbarToggler
            aria-label="Toggle navigation"
            aria-expanded={visible}
            onClick={() => setVisible(!visible)}
          />
          <CNavbarBrand href="/home">Projeto10</CNavbarBrand>
          <CCollapse className="navbar-collapse" visible={visible}>
          </CCollapse>
        </CContainer>
      </CNavbar>
    </>
  )
}

