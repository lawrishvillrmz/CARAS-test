import styled from 'styled-components';

 const ContenedorNewsletter = styled.section`
  width: 100%;
  background-color: ${(props) => props.theme.colors.blancoFull};
  position: relative;
`;

 const ContenedorTitulo = styled.section`
  padding: 50px;
  background-color: ${(props) => props.theme.colors.grisClaro};
  text-align: center;
`;

 const Titulo1 = styled.h1`
  color: ${(props) => props.theme.colors.grisOscuro};
  font-family: ${(props) => props.theme.fonts.playfair};
  font-size: 2rem;
  font-weight: bold;
`;

 const StyledForm = styled.form`
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  gap: 2rem;
  padding: 2rem 9rem;
`;

 const DatosUsuario = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 60%;
`;

 const TextoRojo = styled.label`
  color: ${(props) => props.theme.colors.rojo};
  font-family: ${(props) => props.theme.fonts.barlow};
  font-size: .9rem;
  font-weight: bold;
  text-transform: uppercase;
`;

 const Controls = styled.input`
  width: 85%;
  background: none;
  color: ${(props) => props.theme.colors.grisOscuro};
  font-size: 1.5rem;
  padding: .6em;
  border: none;
  outline: none;
  border-bottom: 1px solid ${(props) => props.theme.colors.rojo};
  font-family: ${(props) => props.theme.fonts.playfair};
  text-align: center;
`;

 const MensajeError = styled.span`
  color: #d32f2f;
  font-family: ${(props) => props.theme.fonts.barlow};
  font-weight: bold;
  font-size: 14px;
`;

 const MensajeExito = styled.div`
  background-color: transparent;
  color: ${(props) => props.theme.colors.rojo};
  font-family: ${(props) => props.theme.fonts.playfair};
  font-weight: 700;
  font-size: 1.1rem;
  font-style: italic;
  padding: 16px 24px;
  border-left: 3px solid ${(props) => props.theme.colors.rojo};
  letter-spacing: 0.05em;
  text-transform: none;
  animation: fadeIn 0.5s ease-in-out;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-6px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

 const Boton = styled.button`
  background-color: ${(props) => props.theme.colors.blancoFull};
  color: ${(props) => props.theme.colors.rojo};
  font-family: ${(props) => props.theme.fonts.barlow};
  font-size: 1rem;
  padding: 1em 4em;
  border-radius: 2px;
  cursor: pointer;
  font-weight: bold;
  text-transform: uppercase;
  border: 1px solid ${(props) => props.theme.colors.rojo};
  transition: all 0.2s;

  &:hover {
    background-color: ${(props) => props.theme.colors.rojo};
    color: ${(props) => props.theme.colors.blancoFull};
  }
`;

export {
  ContenedorNewsletter,
  ContenedorTitulo,
  Titulo1,
  StyledForm,
  DatosUsuario,
  TextoRojo,
  Controls,
  MensajeError,
  MensajeExito,
  Boton,


};