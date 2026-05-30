import styled from 'styled-components';

 const StyledHeader = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: ${(props) => props.theme.colors.rojo};
  height: 5rem;
  padding: 0 50px;
  position: fixed;
  top: 0;
  width: 100%;
  box-sizing: border-box;
  z-index: 1000;
`;

 const Logo = styled.img`
  max-height: 3.125rem;
`;

 const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 1.6rem;
`;

 const NavA = styled.a`
  color: ${(props) => props.theme.colors.blanco};
  text-decoration: none;
  font-size: 1rem;
  font-family: ${(props) => props.theme.fonts.playfair};

  &:hover {
    font-size: 1.1rem;
  }
`;

export {
  StyledHeader,
  Logo,
  Nav,
  NavA,
};