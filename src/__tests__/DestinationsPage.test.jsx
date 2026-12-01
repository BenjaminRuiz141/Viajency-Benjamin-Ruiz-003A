import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server.js';
import DestinationsPage from '../pages/DestinationsPage';

describe('DestinationsPage', () => {
  test('carga y muestra los destinos obtenidos desde MSW', async () => {
    render(
      <MemoryRouter>
        <DestinationsPage />
      </MemoryRouter>
    );

    expect(screen.getByText('Cargando destinos...')).toBeInTheDocument();

    expect(await screen.findByRole('heading', { name: 'Tokio' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'París' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Cusco' })).toBeInTheDocument();
  });

  test('filtra destinos al escribir en el buscador y muestra mensaje si no hay coincidencias', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <DestinationsPage />
      </MemoryRouter>
    );

    await screen.findByRole('heading', { name: 'Tokio' });

    const searchInput = screen.getByRole('searchbox', {
      name: 'Buscar destino por ciudad o país',
    });

    await user.type(searchInput, 'Italia');
    expect(await screen.findByRole('heading', { name: 'Roma' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Tokio' })).not.toBeInTheDocument();

    await user.clear(searchInput);
    await user.type(searchInput, 'Atlántida');
    expect(await screen.findByText('No se encontraron destinos.')).toBeInTheDocument();
  });

  test('muestra un mensaje de error si falla la carga de destinos', async () => {
    server.use(
      http.get('*/api/destinations', () =>
        HttpResponse.json({ message: 'Error de servidor' }, { status: 500 })
      )
    );

    render(
      <MemoryRouter>
        <DestinationsPage />
      </MemoryRouter>
    );

    expect(await screen.findByText('No se pudieron cargar los destinos.')).toBeInTheDocument();
  });
});
