import { useState } from 'react';
import React from 'react';
import { FormDataUser, FormErrors } from '../../types';
import {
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
} from './styles';

const SubscriptionForm = () => {
  const [formData, setFormData] = useState<FormDataUser>({ nombre: '', email: '' });
  const [errors, setErrors] = useState<FormErrors>({ nombre: '', email: '' });
  const [exito, setExito] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: FormErrors = { nombre: '', email: '' };
    let hayError = false;

    if (formData.nombre.trim() === '') {
      newErrors.nombre = 'Ingresa tu nombre';
      hayError = true;
    } else if (!/^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/.test(formData.nombre)) {
      newErrors.nombre = 'El nombre debe contener solo letras';
      hayError = true;
    }

    if (formData.email.trim() === '') {
      newErrors.email = 'Ingresa tu correo';
      hayError = true;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Ingresa un correo válido ejemplo usuario@correo.com';
      hayError = true;
    }

    setErrors(newErrors);

    if (!hayError) {
      setExito(true);
      setFormData({ nombre: '', email: '' });
      setTimeout(() => setExito(false), 3000);
    }
  };

  return (
    <ContenedorNewsletter>
      <ContenedorTitulo>
        <Titulo1>Suscríbete a nuestro newsletter para que estés más cerca</Titulo1>
      </ContenedorTitulo>

     <StyledForm onSubmit={handleSubmit}>
  <DatosUsuario>
    {/* --- SECCIÓN DEL NOMBRE --- */}
    <TextoRojo>Nombre:</TextoRojo>
    <Controls
      type="text"
      name="nombre"
      placeholder="Ingresa tu nombre"
      value={formData.nombre}
      onChange={handleChange}
    />
    {errors.nombre && <MensajeError>{errors.nombre}</MensajeError>}

    {/* --- SECCIÓN DEL CORREO (Déjalo como type="email") --- */}
    <TextoRojo>Correo:</TextoRojo>
    <Controls
      type="email" 
      name="email"
      placeholder="Ingresa tu correo"
      value={formData.email}
      onChange={handleChange}
    />
    {errors.email && <MensajeError>{errors.email}</MensajeError>}

    {exito && <MensajeExito>¡La suscripción ha sido exitosa!</MensajeExito>}
  </DatosUsuario>

  <div>
    <Boton type="submit">Enviar</Boton>
  </div>
</StyledForm>
    </ContenedorNewsletter>
  );
};

export default SubscriptionForm;