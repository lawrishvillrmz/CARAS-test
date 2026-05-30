export const validateNombre = (nombre: string): string => {
  if (nombre.trim() === '') return 'Ingresa tu nombre';
  if (!/^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/.test(nombre))
    return 'El nombre debe contener solo letras';
  return '';
};

export const validateEmail = (email: string): string => {
  if (email.trim() === '') return 'Ingresa tu correo';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return 'Ingresa un correo válido ejemplo usuario@correo.com';
  return '';
};