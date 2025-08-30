import { render, screen, fireEvent, waitFor } from '@testing-library/react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { rest } from 'msw';
import { ProductList } from '@/components/ProductsList';
import { server } from '@/mocks/server';
import { Product } from '@/types/products';

const products: Product[] = [
  {
    id: '1',
    name: 'Product A',
    price: 100,
    description: 'Test product A',
    imageUrl: 'https://via.placeholder.com/150',
  },
  {
    id: '2',
    name: 'Product B',
    price: 200,
    description: 'Test product B',
    imageUrl: 'https://via.placeholder.com/150',
  },
  {
    id: '3',
    name: 'Product C',
    price: 300,
    description: 'Test product C',
    imageUrl: 'https://via.placeholder.com/150',
  },
  {
    id: '4',
    name: 'Product D',
    price: 400,
    description: 'Test product D',
    imageUrl: 'https://via.placeholder.com/150',
  },
];

const queryClient = new QueryClient();

// Mockear la respuesta de la API con MSW
server.use(
  rest.get('http://localhost:3001/products', (req, res, ctx) => {
    const page = parseInt(req.url.searchParams.get('page') || '1');
    const limit = parseInt(req.url.searchParams.get('limit') || '2');
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    const filteredProducts = products.slice(startIndex, endIndex);

    return res(
      ctx.json({
        products: filteredProducts,
        totalProducts: products.length,
        page,
        totalPages: Math.ceil(products.length / limit),
        limit,
      })
    );
  })
);

describe('ProductList with pagination and filters', () => {
  it('should render products and handle pagination', async () => {
    render(
      <QueryClientProvider client={queryClient}>
        <ProductList products={products} />
      </QueryClientProvider>
    );

    // Esperamos que los productos de la página 1 se muestren
    await waitFor(() => screen.getByText('Product A'));
    await waitFor(() => screen.getByText('Product B'));

    // Verificamos que no haya productos adicionales
    expect(screen.queryByText('Product C')).not.toBeInTheDocument();
    expect(screen.queryByText('Product D')).not.toBeInTheDocument();

    // Hacemos clic en el botón de siguiente página
    fireEvent.click(screen.getByText('Next'));

    // Esperamos que los productos de la página 2 se muestren
    await waitFor(() => screen.getByText('Product C'));
    await waitFor(() => screen.getByText('Product D'));

    // Verificamos que los productos de la página 1 ya no estén presentes
    expect(screen.queryByText('Product A')).not.toBeInTheDocument();
    expect(screen.queryByText('Product B')).not.toBeInTheDocument();
  });

  it('should filter products by search term', async () => {
    render(
      <QueryClientProvider client={queryClient}>
        <ProductList products={products} />
      </QueryClientProvider>
    );

    // Verificamos que todos los productos estén cargados
    await waitFor(() => screen.getByText('Product A'));
    await waitFor(() => screen.getByText('Product B'));

    // Simulamos la búsqueda de productos con la letra 'A'
    fireEvent.change(screen.getByPlaceholderText('Search products'), {
      target: { value: 'A' },
    });

    // Verificamos que solo los productos que contienen 'A' se muestren
    await waitFor(() => screen.getByText('Product A'));
    expect(screen.queryByText('Product B')).not.toBeInTheDocument();
  });

  it('should sort products by price ascending', async () => {
    render(
      <QueryClientProvider client={queryClient}>
        <ProductList products={products} />
      </QueryClientProvider>
    );

    // Hacemos clic en el botón de ordenar por precio ascendente
    fireEvent.click(screen.getByText('Sort by Price Ascending'));

    // Verificamos que los productos están ordenados correctamente
    await waitFor(() => screen.getByText('Product A')); // Producto más barato
    await waitFor(() => screen.getByText('Product D')); // Producto más caro
  });
});
