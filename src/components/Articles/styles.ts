import styled from 'styled-components';

export const SeccionArticulos = styled.section`
  background-color: ${(props) => props.theme.colors.blancoFull};
`;

export const ContenedorTitulo = styled.section`
  padding: 50px;
  background-color: ${(props) => props.theme.colors.grisClaro};
  text-align: center;
`;

export const Titulo1 = styled.p`
  color: ${(props) => props.theme.colors.grisOscuro};
  font-family: ${(props) => props.theme.fonts.playfair};
  font-size: 2rem;
  font-weight: bold;
`;

export const Articulos = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  padding: 30px;
`;

export const ArticuloCaras = styled.article`
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  img {
    width: 100%;
  }
`;

export const TextoRojo = styled.a`
  color: ${(props) => props.theme.colors.rojo};
  font-family: ${(props) => props.theme.fonts.barlow};
  font-size: .9rem;
  font-weight: bold;
  text-transform: uppercase;
  text-decoration: none;
`;

export const TituloArticulo = styled.h2`
  color: ${(props) => props.theme.colors.grisOscuro};
  font-family: ${(props) => props.theme.fonts.playfair};
  font-size: 1.5rem;
  line-height: 1.9rem;
`;

export const FechaAutor = styled.p`
  color: ${(props) => props.theme.colors.textoMuted};
  font-family: ${(props) => props.theme.fonts.barlow};
  font-size: .7rem;
  text-transform: uppercase;
`;