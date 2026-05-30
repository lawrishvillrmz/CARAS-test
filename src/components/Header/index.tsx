import { NavLink } from '../../types';
import { StyledHeader, Logo, Nav, NavA } from './styles';
import React from 'react';
const navLinks: NavLink[] = [
  { label: 'Entretenimiento', href: 'https://www.caras.com.mx/entretenimiento/' },
  { label: 'Realeza', href: 'https://www.caras.com.mx/realeza/' },
  { label: 'Moda', href: 'https://www.caras.com.mx/moda/' },
  { label: 'Lifestyle', href: 'https://www.caras.com.mx/lifestyle/' },
  { label: 'Personalidades', href: 'https://www.caras.com.mx/personalidades/' },
  { label: 'Arte y Cultura', href: 'https://www.caras.com.mx/arte-cultura/' },
  { label: 'Sport', href: 'https://www.caras.com.mx/deportes/' },
  { label: 'Revista', href: 'https://www.caras.com.mx/revista' },
];

const Header = () => {
  return (
    <StyledHeader>
      <Logo src="/img/Logo 2.png" alt="Caras" />
      <Nav>
        {navLinks.map((link) => (
          <NavA key={link.label} href={link.href} target="_blank">
            {link.label}
          </NavA>
        ))}
      </Nav>
    </StyledHeader>
  );
};

export default Header;