
import { Article } from '../../types';
import {
  SeccionArticulos,
  ContenedorTitulo,
  Titulo1,
  Articulos,
  ArticuloCaras,
  TextoRojo,
  TituloArticulo,
  FechaAutor,
} from './styles';

const articulos: Article[] = [
  {
    id: 1,
    img: 'https://editorialtelevisa.brightspotcdn.com/dims4/default/7b844ef/2147483647/strip/true/crop/1199x675+1+0/resize/1000x563!/format/webp/quality/90/?url=https%3A%2F%2Fk2-prod-editorial-televisa.s3.us-east-1.amazonaws.com%2Fbrightspot%2F50%2F54%2Fea2fe35041ff9fbad2e8c89253ee%2Fangelina-jolie-1200x675.jpg',
    categoria: 'Entretenimiento',
    titulo: '¿Se retira de la actuación? Angelina Jolie reveló que planea abandonar Los Ángeles para mudarse a Camboya',
    fechaAutor: 'Septiembre 02, 2024 · Laura Reyes',
  },
  {
    id: 2,
    img: 'https://editorialtelevisa.brightspotcdn.com/dims4/default/7c1ff1c/2147483647/strip/true/crop/927x522+0+0/resize/1000x563!/format/webp/quality/90/?url=https%3A%2F%2Fk2-prod-editorial-televisa.s3.us-east-1.amazonaws.com%2Fbrightspot%2Fb3%2Fe3%2F0cbece3b459da1fd17d9401ed558%2Fwilliam-y-harry-princesa-diana.jpeg',
    categoria: 'Realeza',
    titulo: 'William y Harry se reencuentran en el servicio conmemorativo de su tío y viven incómodo momento',
    fechaAutor: 'Septiembre 02, 2024 · Diana Laura Sánchez',
  },
  {
    id: 3,
    img: 'https://editorialtelevisa.brightspotcdn.com/dims4/default/1535728/2147483647/strip/true/crop/1100x619+0+3/resize/1000x563!/format/webp/quality/90/?url=https%3A%2F%2Fk2-prod-editorial-televisa.s3.us-east-1.amazonaws.com%2Fbrightspot%2F50%2F62%2F9940913f421db22beda192ea8eeb%2Fcaras-presente-en-el-lanzamiento-de-la-nueva-coleccion-de-bella-couture.jpg',
    categoria: 'Moda',
    titulo: 'Caras presente en el lanzamiento de la nueva colección de Bella Couture',
    fechaAutor: 'Julio 18, 2024 · Caras',
  },
  {
    id: 4,
    img: 'https://editorialtelevisa.brightspotcdn.com/dims4/default/528157f/2147483647/strip/true/crop/3360x1892+0+693/resize/1000x563!/format/webp/quality/90/?url=https%3A%2F%2Fk2-prod-editorial-televisa.s3.us-east-1.amazonaws.com%2Fbrightspot%2Fcd%2F84%2F66b3248d4049b25d624372f6f1bf%2Fcopy-of-097a4747-2.jpg',
    categoria: 'Lifestyle',
    titulo: 'Mason Gray diseña el restaurante Ultramarinos Demar en la CDMX',
    fechaAutor: 'Agosto 30, 2024 · Redacción CARAS',
  },
  {
    id: 5,
    img: 'https://editorialtelevisa.brightspotcdn.com/dims4/default/fc996f8/2147483647/strip/true/crop/1199x675+1+0/resize/1000x563!/format/webp/quality/90/?url=https%3A%2F%2Fk2-prod-editorial-televisa.s3.us-east-1.amazonaws.com%2Fbrightspot%2F3b%2F50%2F5dc8f8f8408481b7315b997922a0%2Fdonald-trump-1200x675.jpg',
    categoria: 'Personalidades',
    titulo: 'Doce famosos que apoyan a Donald Trump en su camino a la Presidencia de los Estados Unidos 2024',
    fechaAutor: 'Septiembre 02, 2024 · Laura Reyes',
  },
];

const Articles = () => {
  return (
    <SeccionArticulos>
      <ContenedorTitulo>
        <Titulo1>Visualizarás noticias acerca de...</Titulo1>
      </ContenedorTitulo>
      <Articulos>
        {articulos.map((articulo) => (
          <ArticuloCaras key={articulo.id}>
            <img src={articulo.img} alt={articulo.categoria} />
            <TextoRojo>{articulo.categoria}</TextoRojo>
            <TituloArticulo>{articulo.titulo}</TituloArticulo>
            <FechaAutor>{articulo.fechaAutor}</FechaAutor>
          </ArticuloCaras>
        ))}
      </Articulos>
    </SeccionArticulos>
  );
};

export default Articles;