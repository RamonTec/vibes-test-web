
import { setupServer } from 'msw/node';
import { rest } from 'msw';

export const server = setupServer(
  rest.get('http://localhost:3001/products', (req, res, ctx) => {
    return res(
      ctx.json([
        { id: '1', name: 'Product A', price: 100 },
        { id: '2', name: 'Product B', price: 200 },
        { id: '3', name: 'Product C', price: 300 },
        { id: '4', name: 'Product D', price: 400 },
      ])
    );
  })
);

// Configurar MSW
beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
