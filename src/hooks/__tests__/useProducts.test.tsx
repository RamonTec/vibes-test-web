import { renderHook } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useProducts } from '../useProducts';
import { rest } from 'msw';
import { setupServer } from 'msw/node';

const server = setupServer(
  rest.get('http://localhost:3001/products', (req, res, ctx) => {
    return res(
      ctx.json([
        { id: '1', name: 'Product A', price: 100 },
        { id: '2', name: 'Product B', price: 200 },
      ])
    );
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('useProducts', () => {
  it('fetches products successfully', async () => {
    const queryClient = new QueryClient();

    const { result, waitFor } = renderHook(() => useProducts(), {
      wrapper: ({ children }) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
      ),
    });

    await waitFor(() => result.current.isSuccess);

    expect(result.current.data).toHaveLength(2);
    expect(result.current.data?.[0].name).toBe('Product A');
  });
});
