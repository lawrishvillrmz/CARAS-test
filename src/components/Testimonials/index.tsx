import { Testimonio } from '../../types';
import {
  SeccionTestimonios,
  ContenedorTitulo,
  Titulo1,
  ContenedorUsuarios,
  Usuario,
  Avatar,
  NombreUsuario,
  ComentarioUsuario,
} from './styles';

const testimonios: Testimonio[] = [
  {
    id: 1,
    avatar: '/img/avatar1.png',
    nombre: 'Maria Agustina',
    comentario: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Velit explicabo voluptas error minus enim laudantium commodi, sunt deleniti ut eveniet, illum tempore aut quisquam modi voluptatibus consequatur eligendi placeat!',
  },
  {
    id: 2,
    avatar: '/img/avatar4.png',
    nombre: 'Jonathan Bracamontes',
    comentario: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Velit explicabo voluptas error minus enim laudantium commodi, sunt deleniti ut eveniet, illum tempore aut quisquam modi voluptatibus consequatur eligendi placeat!',
  },
  {
    id: 3,
    avatar: '/img/avatar3.png',
    nombre: 'Sophia Macarena',
    comentario: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Velit explicabo voluptas error minus enim laudantium commodi, sunt deleniti ut eveniet, illum tempore aut quisquam modi voluptatibus consequatur eligendi placeat!',
  },
];

const Testimonials = () => {
  return (
    <SeccionTestimonios>
      <ContenedorTitulo>
        <Titulo1>Testimonios de usuarios satisfechos</Titulo1>
      </ContenedorTitulo>
      <ContenedorUsuarios>
        {testimonios.map((t) => (
          <Usuario key={t.id}>
            <Avatar src={t.avatar} alt={t.nombre} />
            <NombreUsuario>{t.nombre}</NombreUsuario>
            <ComentarioUsuario>{t.comentario}</ComentarioUsuario>
          </Usuario>
        ))}
      </ContenedorUsuarios>
    </SeccionTestimonios>
  );
};

export default Testimonials;