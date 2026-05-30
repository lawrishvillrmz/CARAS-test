import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import theme from '../theme/theme';
import SubscriptionForm from '../components/SubscriptionForm';
import '@testing-library/jest-dom';

jest.mock('../components/SubscriptionForm/styles', () => ({
  ContenedorNewsletter: ({ children }: any) => <section>{children}</section>,
  ContenedorTitulo: ({ children }: any) => <div>{children}</div>,
  Titulo1: ({ children }: any) => <h1>{children}</h1>,
  StyledForm: ({ children, onSubmit }: any) => <form onSubmit={onSubmit}>{children}</form>,
  DatosUsuario: ({ children }: any) => <div>{children}</div>,
  TextoRojo: ({ children }: any) => <label>{children}</label>,
  Controls: ({ ...props }: any) => <input {...props} />,
  MensajeError: ({ children }: any) => <span>{children}</span>,
  MensajeExito: ({ children }: any) => <div>{children}</div>,
  Boton: ({ children, ...props }: any) => <button {...props}>{children}</button>,
}));

const renderWithTheme = (component: React.ReactElement) => {
  return render(
    <ThemeProvider theme={theme}>{component}</ThemeProvider>
  );
};

describe('SubscriptionForm', () => {
  it('debe renderizar el formulario correctamente', () => {
    renderWithTheme(<SubscriptionForm />);
    expect(screen.getByPlaceholderText('Ingresa tu nombre')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Ingresa tu correo')).toBeInTheDocument();
    expect(screen.getByText('Enviar')).toBeInTheDocument();
  });

  it('debe mostrar error si el nombre está vacío', () => {
    renderWithTheme(<SubscriptionForm />);
    fireEvent.click(screen.getByText('Enviar'));
    expect(screen.getByText('Ingresa tu nombre')).toBeInTheDocument();
  });

  it('debe mostrar error si el nombre tiene números', () => {
    renderWithTheme(<SubscriptionForm />);
    fireEvent.change(screen.getByPlaceholderText('Ingresa tu nombre'), {
      target: { value: 'Laura123' },
    });
    fireEvent.click(screen.getByText('Enviar'));
    expect(screen.getByText('El nombre debe contener solo letras')).toBeInTheDocument();
  });

  it('debe mostrar error si el correo está vacío', () => {
    renderWithTheme(<SubscriptionForm />);
    fireEvent.change(screen.getByPlaceholderText('Ingresa tu nombre'), {
      target: { value: 'Laura' },
    });
    fireEvent.click(screen.getByText('Enviar'));
    expect(screen.getByText('Ingresa tu correo')).toBeInTheDocument();
  });

 it('debe mostrar error si el correo no es válido', () => {
  renderWithTheme(<SubscriptionForm />);
  fireEvent.change(screen.getByPlaceholderText('Ingresa tu nombre'), {
    target: { value: 'Laura' },
  });
  fireEvent.change(screen.getByPlaceholderText('Ingresa tu correo'), {
    target: { value: 'laura@sindominio' }, // <-- Cambiado para que Jest lo procese bien
  });
  fireEvent.click(screen.getByText('Enviar'));
  expect(screen.getByText(/Ingresa un correo válido/i)).toBeInTheDocument();
});

  it('debe mostrar mensaje de éxito con datos válidos', () => {
    renderWithTheme(<SubscriptionForm />);
    fireEvent.change(screen.getByPlaceholderText('Ingresa tu nombre'), {
      target: { value: 'Laura García' },
    });
    fireEvent.change(screen.getByPlaceholderText('Ingresa tu correo'), {
      target: { value: 'laura@correo.com' },
    });
    fireEvent.click(screen.getByText('Enviar'));
    expect(screen.getByText('¡La suscripción ha sido exitosa!')).toBeInTheDocument();
  });

  it('debe limpiar el formulario después del envío exitoso', () => {
    renderWithTheme(<SubscriptionForm />);
    const inputNombre = screen.getByPlaceholderText('Ingresa tu nombre');
    const inputEmail = screen.getByPlaceholderText('Ingresa tu correo');
    fireEvent.change(inputNombre, { target: { value: 'Laura García' } });
    fireEvent.change(inputEmail, { target: { value: 'laura@correo.com' } });
    fireEvent.click(screen.getByText('Enviar'));
    expect(inputNombre).toHaveValue('');
    expect(inputEmail).toHaveValue('');
  });
});