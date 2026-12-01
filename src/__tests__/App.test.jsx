import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';

describe('Navegación principal en App', () => {
  test('permite navegar desde Inicio hasta Destinos y entrar al detalle de un destino', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    // Página de inicio
    expect(screen.getByRole('heading', { name: 'Agencia de Viajes Viajency' })).toBeInTheDocument();

    // Ir a listado de destinos
    await user.click(screen.getByRole('link', { name: 'Ver destinos disponibles' }));
    expect(await screen.findByRole('heading', { name: 'Tokio' })).toBeInTheDocument();

    // Entrar al detalle del primer destino (Tokio)
    const detailLinks = screen.getAllByRole('link', { name: 'Ver vuelos y hoteles' });
    await user.click(detailLinks[0]);

    expect(await screen.findByRole('heading', { name: 'Tokio, Japón' })).toBeInTheDocument();
  });

  test('muestra NotFoundPage cuando la ruta no existe', () => {
    render(
      <MemoryRouter initialEntries={['/ruta-que-no-existe']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/');
  });
});
