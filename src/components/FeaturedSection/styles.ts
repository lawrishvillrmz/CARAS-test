import styled from 'styled-components';

 const HeroSection = styled.section`
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  background: linear-gradient(to right, rgb(0 0 0 / .80), rgb(0 0 0 / .0)), url('/img/imagenprincipal.webp');
  background-size: cover;
  background-position: left;
  background-attachment: fixed;
`;

 const Centrado = styled.div`
  width: 35%;
  margin: 10rem;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
`;

 const TextoRojo = styled.a`
  color: ${(props) => props.theme.colors.rojo};
  font-family: ${(props) => props.theme.fonts.barlow};
  font-size: .9rem;
  font-weight: bold;
  text-transform: uppercase;
  text-decoration: none;
`;

 const Titulo = styled.h1`
  color: ${(props) => props.theme.colors.blanco};
  font-family: ${(props) => props.theme.fonts.playfair};
  font-weight: bold;
  line-height: 2.5rem;
  font-size: 2.5rem;
`;

 const Nota = styled.p`
  color: ${(props) => props.theme.colors.blanco};
  font-family: ${(props) => props.theme.fonts.playfair};
  font-size: 1.2rem;
`;

export {
    HeroSection,
    Centrado,
    TextoRojo,
    Titulo,
    Nota,

};