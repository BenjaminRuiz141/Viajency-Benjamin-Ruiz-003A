import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Navbar from '../components/Navbar';
import DestinationCard from '../components/DestinationCard';
import FlightCard from '../components/FlightCard';
import HotelCard from '../components/HotelCard';

describe('Componentes de interfaz', () => {
  test('Navbar renderiza la marca y los enlaces principales', () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByRole('link', { name: 'Viajency' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Destinos' })).toHaveAttribute('href', '/destinos');
  });

  test('DestinationCard muestra el destino, sus actividades y enlace al detalle', () => {
    const destination = {
      id: 'tokio',
      name: 'Tokio',
      country: 'Japón',
      activities: ['Templo Senso-ji', 'Cruce de Shibuya'],
    };

    render(
      <MemoryRouter>
        <DestinationCard destination={destination} />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'Tokio' })).toBeInTheDocument();
    expect(screen.getByText('Japón')).toBeInTheDocument();
    expect(screen.getByText('Templo Senso-ji')).toBeInTheDocument();
    expect(screen.getByText('Cruce de Shibuya')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver vuelos y hoteles' })).toHaveAttribute(
      'href',
      '/destinos/tokio'
    );
  });

  test('FlightCard permite seleccionar un vuelo disponible y refleja estado seleccionado', async () => {
    const user = userEvent.setup();
    const onSelect = jest.fn();
    const flight = {
      id: 'fl-1',
      airline: 'LATAM Airlines',
      departureDate: '2026-12-12',
      returnDate: '2026-12-22',
      price: 1250,
      available: true,
    };

    const { rerender } = render(
      <FlightCard flight={flight} isSelected={false} onSelect={onSelect} />
    );

    expect(screen.getByText('LATAM Airlines')).toBeInTheDocument();
    expect(screen.getByText('Disponible')).toBeInTheDocument();
    expect(screen.getByText('$1250 USD')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Seleccionar vuelo' }));
    expect(onSelect).toHaveBeenCalledWith(flight);

    rerender(<FlightCard flight={flight} isSelected={true} onSelect={onSelect} />);
    expect(screen.getByRole('button', { name: 'Vuelo seleccionado' })).toBeInTheDocument();
  });

  test('FlightCard deshabilita el botón cuando el vuelo no está disponible', () => {
    const flight = {
      id: 'fl-3',
      airline: 'Japan Airlines',
      departureDate: '2026-12-15',
      returnDate: '2026-12-25',
      price: 1490,
      available: false,
    };

    render(<FlightCard flight={flight} isSelected={false} onSelect={jest.fn()} />);

    expect(screen.getByText('No disponible')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Seleccionar vuelo' })).toBeDisabled();
  });

  test('HotelCard permite seleccionar un hotel disponible y deshabilita si no hay cupo', async () => {
    const user = userEvent.setup();
    const onSelect = jest.fn();
    const availableHotel = {
      id: 'ht-1',
      name: 'Shinjuku Granbell Hotel',
      checkIn: '2026-12-11',
      checkOut: '2026-12-20',
      pricePerNight: 165,
      available: true,
    };

    const { rerender } = render(
      <HotelCard hotel={availableHotel} isSelected={false} onSelect={onSelect} />
    );

    expect(screen.getByText('Shinjuku Granbell Hotel')).toBeInTheDocument();
    expect(screen.getByText('$165 USD / noche')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Seleccionar hotel' }));
    expect(onSelect).toHaveBeenCalledWith(availableHotel);

    rerender(<HotelCard hotel={availableHotel} isSelected={true} onSelect={onSelect} />);
    expect(screen.getByRole('button', { name: 'Hotel seleccionado' })).toBeInTheDocument();

    rerender(
      <HotelCard
        hotel={{ ...availableHotel, available: false }}
        isSelected={false}
        onSelect={onSelect}
      />
    );
    expect(screen.getByText('No disponible')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Seleccionar hotel' })).toBeDisabled();
  });
});
