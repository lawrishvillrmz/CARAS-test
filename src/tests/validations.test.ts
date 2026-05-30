import { validateNombre, validateEmail } from './validations';

describe('validateNombre', () => {
  it('debe retornar error si el nombre está vacío', () => {
    expect(validateNombre('')).toBe('Ingresa tu nombre');
  });

  it('debe retornar error si el nombre tiene números', () => {
    expect(validateNombre('Laura123')).toBe('El nombre debe contener solo letras');
  });

  it('debe retornar vacío si el nombre es válido', () => {
    expect(validateNombre('Laura García')).toBe('');
  });

  it('debe aceptar nombres con acentos', () => {
    expect(validateNombre('José Ángel')).toBe('');
  });
});

describe('validateEmail', () => {
  it('debe retornar error si el email está vacío', () => {
    expect(validateEmail('')).toBe('Ingresa tu correo');
  });

  it('debe retornar error si el email no es válido', () => {
    expect(validateEmail('correosindominio')).toBe(
      'Ingresa un correo válido ejemplo usuario@correo.com'
    );
  });

  it('debe retornar vacío si el email es válido', () => {
    expect(validateEmail('laura@correo.com')).toBe('');
  });

  it('debe retornar error si el email no tiene dominio', () => {
    expect(validateEmail('laura@correo')).toBe(
      'Ingresa un correo válido ejemplo usuario@correo.com'
    );
  });
});