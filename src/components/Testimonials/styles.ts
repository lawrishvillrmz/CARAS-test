import styled from 'styled-components';

 const SeccionTestimonios = styled.section`
  background-color: ${(props) => props.theme.colors.blancoFull};
`;
 const ContenedorTitulo = styled.section`
  padding: 50px;
  background-color: ${(props) => props.theme.colors.grisClaro};
  text-align: center;
`;

 const Titulo1 = styled.p`
  color: ${(props) => props.theme.colors.grisOscuro};
  font-family: ${(props) => props.theme.fonts.playfair};
  font-size: 2rem;
  font-weight: bold;
`;

 const ContenedorUsuarios = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  padding: 30px;
  background-color: ${(props) => props.theme.colors.grisClaro};
  align-items: center;
  text-align: center;
`;

 const Usuario = styled.article`
  background-color: ${(props) => props.theme.colors.blancoFull};
  padding: 3rem;
  border-radius: 50px;
`;

 const Avatar = styled.img`
  border-radius: 50%;
  width: 80px;
`;

 const NombreUsuario = styled.p`
  color: ${(props) => props.theme.colors.rojo};
  font-family: ${(props) => props.theme.fonts.barlow};
  font-size: .9rem;
  font-weight: bold;
  text-transform: uppercase;
  line-height: 4rem;
`;

 const ComentarioUsuario = styled.p`
  color: ${(props) => props.theme.colors.grisOscuro};
  font-family: ${(props) => props.theme.fonts.barlow};
  font-size: 1rem;
  text-align: justify;
  line-height: 1.4rem;
`;

export {
SeccionTestimonios,
ContenedorTitulo,
Titulo1,
ContenedorUsuarios,
Usuario,
Avatar, NombreUsuario,
ComentarioUsuario,

};