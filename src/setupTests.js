import '@testing-library/jest-dom';
import { server } from './mocks/server.js';

// Permite que los servicios usen fetch + MSW en el entorno de pruebas (Node/jsdom)
window.__MSW_NODE__ = true;

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
