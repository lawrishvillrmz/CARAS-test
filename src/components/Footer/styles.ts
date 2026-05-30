import styled from 'styled-components';

 const StyledFooter = styled.footer`
  background-color: ${(props) => props.theme.colors.grisClaro};
  padding: 3rem 5rem;
`;

 const ContenedorFooter = styled.section`
  display: flex;
  padding-bottom: 3rem;
  align-items: flex-start;
`;

 const ContenedorLogo = styled.section`
  width: 20%;
  margin-right: 4em;
`;

const LogoFooter = styled.img`
  width: 60%;
`;

const ContenedorLinks = styled.section`
  display: flex;
  gap: 3rem;
  flex: 1;
`;

const TituloFooter = styled.span`
  font-weight: 700;
  color: ${(props) => props.theme.colors.grisOscuro};
  font-size: 1.1rem;
  font-family: ${(props) => props.theme.fonts.barlow};
  display: block;
  margin-bottom: 0.5rem;
`;

const ListaLinks = styled.li`
  list-style: none;
  line-height: 2rem;
`;

const TextoLink = styled.span`
  color: ${(props) => props.theme.colors.textoGris};
  font-family: ${(props) => props.theme.fonts.playfair};
  font-size: 1rem;
  font-weight: 400;

  &:hover {
    color: ${(props) => props.theme.colors.rojo};
  }
`;
 const DerechosRedes = styled.section`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding-top: 30px;
  border-top: 1px solid #e3e3e3;
`;

const TextoDerechos = styled.p`
  color: ${(props) => props.theme.colors.textoGris};
  font-size: 0.85rem;
  font-family: ${(props) => props.theme.fonts.barlow};
`;

const ContenedorRedes = styled.ul`
  list-style: none;
  display: flex;
  gap: 0.5rem;
 
`;

const RedSocial = styled.img`
  width: 35px;
  padding: 0.5em;
  
`;

export {
    StyledFooter,
    ContenedorFooter,
    ContenedorLogo,
    LogoFooter,
    ContenedorLinks,
    TituloFooter,
    ListaLinks,
    TextoLink,
    DerechosRedes,
    TextoDerechos,
    ContenedorRedes,
    RedSocial,
};
