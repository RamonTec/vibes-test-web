'use client'

import { useState } from 'react';
import { Box, Button, CircularProgress, Typography, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import { useProducts } from '../hooks/useProducts';
import { ProductList } from '@/components/ProductsList';
import SearchInput from '@/components/SearchInput';

export const ProductsView = () => {
  const [searchQuery, setSearchQuery] = useState<string>(''); 
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [sort, setSort] = useState<string>('name');
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');

  const { data: productsData, isLoading, error } = useProducts({
    searchQuery,
    page,
    limit,
    sort,
    order,
  });

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handleSearchSubmit = () => {
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleSortChange = (event: { target: { value: string } }) => {
    setSort(event.target.value);
  };

  const handleOrderChange = (event: { target: { value: string } }) => {
    setOrder(event.target.value as 'asc' | 'desc');
  };

  const handleLimitChange = (event: { target: { value: string } }) => {
    setLimit(Number(event.target.value));
    setPage(1);
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error instanceof Error) {
    return <Typography color="error" align="center">{error.message}</Typography>;
  }

  return (
    <Box sx={{ padding: 2 }}>
      <SearchInput 
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
      />

      <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ marginBottom: 2 }}>
        <FormControl sx={{ width: 150, height: '40px' }}>
          <InputLabel>Sort By</InputLabel>
          <Select
            value={sort}
            onChange={handleSortChange}
            label="Sort By"
            sx={{ height: '40px' }}
          >
            <MenuItem value="name">Name</MenuItem>
            <MenuItem value="price">Price</MenuItem>
          </Select>
        </FormControl>

        <FormControl sx={{ width: 150, height: '40px' }}>
          <InputLabel>Order</InputLabel>
          <Select
            value={order}
            onChange={handleOrderChange}
            label="Order"
            sx={{ height: '40px' }}
          >
            <MenuItem value="asc">Ascend</MenuItem>
            <MenuItem value="desc">Descend</MenuItem>
          </Select>
        </FormControl>

        <FormControl sx={{ width: 150, height: '40px' }}>
          <InputLabel>Limit</InputLabel>
          <Select
            value={limit}
            onChange={handleLimitChange}
            label="Limit"
            sx={{ height: '40px' }}
          >
            <MenuItem value={5}>5</MenuItem>
            <MenuItem value={10}>10</MenuItem>
            <MenuItem value={15}>15</MenuItem>
            <MenuItem value={20}>20</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <ProductList products={productsData?.content || []} />

      <Box display="flex" justifyContent="center" marginTop={2}>
        <Button
          variant="outlined"
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 1}
        >
          Prev
        </Button>
        <Typography variant="h6" sx={{ marginX: 2 }}>
          Page {page}
        </Typography>
        <Button
          variant="outlined"
          onClick={() => handlePageChange(page + 1)}
          disabled={page === Math.ceil((productsData?.content?.length || 0) / limit)}
        >
          Next
        </Button>
      </Box>
    </Box>
  );
};
