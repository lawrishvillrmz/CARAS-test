const theme = {
  colors: {
    rojo: '#ED1E1E',
    rojoHover: '#c41010',
    grisOscuro: '#404040',
    grisTenue: '#eeece7',
    grisClaro: '#f3f3f3',
    blanco: '#f7f7f7',
    blancoFull: '#ffffff',
    textoGris: '#666666',
    textoMuted: '#999',
  },
  fonts: {
    playfair: "'Playfair Display', serif",
    barlow: "'Barlow Semi Condensed', sans-serif",
  },
};

export type Theme = typeof theme;
export default theme;