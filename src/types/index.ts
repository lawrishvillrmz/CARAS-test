type NavLink = {
  label: string;
  href: string;
}

type Article = {
  id: number;
  img: string;
  categoria: string;
  titulo: string;
  fechaAutor: string;
}

type Testimonio = {
  id: number;
  avatar: string;
  nombre: string;
  comentario: string;
}

type FooterLink = {
  label: string;
  href: string;
}

type FooterSection = {
  titulo: string;
  links: FooterLink[];
}

type FormDataUser  = {
  nombre: string;
  email: string;
}

type FormErrors = {
  nombre: string;
  email: string;
}

export type {
    NavLink,
    Article,
    Testimonio,
    FooterLink,
    FooterSection,
    FormDataUser,
    FormErrors,
};