import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server.js';
import DestinationDetailPage from '../pages/DestinationDetailPage';

function renderDetailRoute(destinationId) {
  return render(
    <MemoryRouter initialEntries={[`/destinos/${destinationId}`]}>
      <Routes>
        <Route path="/destinos/:id" element={<DestinationDetailPage />} />
      </Routes>
    </MemoryRouter>
  );
}

describe('DestinationDetailPage', () => {
  test('carga el detalle, vuelos y hoteles, y actualiza el resumen al seleccionar y deseleccionar', async () => {
    const user = userEvent.setup();
    renderDetailRoute('tokio');

    expect(screen.getByText('Cargando opciones de viaje...')).toBeInTheDocument();

    // Datos REST del destino
    expect(await screen.findByRole('heading', { name: 'Tokio, Japón' })).toBeInTheDocument();
    expect(screen.getByText('Templo Senso-ji')).toBeInTheDocument();

    // Datos GraphQL de vuelos y hoteles
    expect(screen.getByText('All Nippon Airways')).toBeInTheDocument();
    expect(screen.getByText('Shinjuku Granbell Hotel')).toBeInTheDocument();

    // Inicialmente no aparece el resumen
    expect(screen.queryByText('Resumen de tu viaje a Tokio')).not.toBeInTheDocument();

    // Seleccionar el primer vuelo disponible
    const flightButtons = screen.getAllByRole('button', { name: 'Seleccionar vuelo' });
    await user.click(flightButtons[0]);

    expect(screen.getByText('Resumen de tu viaje a Tokio')).toBeInTheDocument();
    expect(screen.getByText('Vuelo: All Nippon Airways ($1380 USD)')).toBeInTheDocument();
    expect(screen.getByText('Hotel: Sin seleccionar')).toBeInTheDocument();

    // Seleccionar el primer hotel disponible
    const hotelButtons = screen.getAllByRole('button', { name: 'Seleccionar hotel' });
    await user.click(hotelButtons[0]);

    expect(screen.getByText('Hotel: Shinjuku Granbell Hotel ($165 USD / noche)')).toBeInTheDocument();

    // Deseleccionar vuelo y hotel oculta nuevamente el resumen
    await user.click(screen.getByRole('button', { name: 'Vuelo seleccionado' }));
    await user.click(screen.getByRole('button', { name: 'Hotel seleccionado' }));

    expect(screen.queryByText('Resumen de tu viaje a Tokio')).not.toBeInTheDocument();
  });

  test('muestra mensajes vacíos cuando un destino no tiene vuelos ni hoteles registrados', async () => {
    server.use(
      graphql.query('GetTravelOptions', () =>
        HttpResponse.json({
          data: {
            flights: [],
            hotels: [],
          },
        })
      )
    );

    renderDetailRoute('paris');

    expect(await screen.findByRole('heading', { name: 'París, Francia' })).toBeInTheDocument();
    expect(screen.getByText('No hay vuelos registrados para este destino.')).toBeInTheDocument();
    expect(screen.getByText('No hay hoteles registrados para este destino.')).toBeInTheDocument();
  });

  test('muestra mensaje de error y enlace de regreso cuando el destino no existe', async () => {
    renderDetailRoute('destino-invalido');

    expect(await screen.findByText('Destino no encontrado.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver a destinos' })).toHaveAttribute(
      'href',
      '/destinos'
    );
  });
});
