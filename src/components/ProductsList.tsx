'use client'

import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  IconButton,
  Fade,
} from '@mui/material';
import {
  AddShoppingCart,
  Visibility,
} from '@mui/icons-material';
import { Product } from '../types/products';
import { formatPrice } from '@/utils/formatCurrency';

interface IProductListProps {
  products: Product[];
}

export interface IProductCardProps {
  product: Product;
  hoveredProduct: string;
  setHoveredProduct: React.Dispatch<React.SetStateAction<string>>;
}

const ProductCard = ({ product, hoveredProduct, setHoveredProduct }: IProductCardProps) => {
  return (
    <Card
      sx={{
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 2,
        boxShadow: hoveredProduct === product.id ? 6 : 2,
        transition: 'all 0.3s ease',
        position: 'relative',
        '&:hover': { boxShadow: 6 },
      }}
      onMouseEnter={() => setHoveredProduct(product.id)}
      onMouseLeave={() => setHoveredProduct('')}
    >
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height="200px"
          width="200px"
          image={product.imageUrl}
          alt={product.name}
          sx={{
            transition: 'transform 0.5s ease',
            transform: hoveredProduct === product.id ? 'scale(1.05)' : 'scale(1)',
          }}
        />
        <Fade in={hoveredProduct === product.id}>
          <Box sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
            padding: 1,
            display: 'flex',
            justifyContent: 'center',
            gap: 1,
          }}>
            <IconButton sx={{ backgroundColor: 'primary.main', color: 'white' }} size="small">
              <Visibility fontSize="small" />
            </IconButton>
            <IconButton sx={{ backgroundColor: 'secondary.main', color: 'white' }} size="small">
              <AddShoppingCart fontSize="small" />
            </IconButton>
          </Box>
        </Fade>
      </Box>

      <CardContent sx={{ flexGrow: 1, p: 2 }}>
        <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', fontWeight: 'medium' }}>
          {product.category}
        </Typography>

        <Typography variant="h6" component="h3" sx={{
          fontWeight: 600,
          mt: 0.5,
          mb: 1,
          minHeight: '3.2rem',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          fontSize: '16px',
        }}>
          {product.name}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          minHeight: '2.8rem',
          mb: 1.5,
        }}>
          {product.description}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h6" color="primary" sx={{ fontWeight: 700, fontSize: '18px' }}>
            {formatPrice(product.price)}
          </Typography>

          {product.stock !== undefined && (
            <Chip
              label={product.stock > 0 ? `${product.stock} En stock` : 'Sin stock'}
              size="small"
              color={product.stock > 0 ? 'success' : 'default'}
              variant="filled"
              sx={{
                backgroundColor: product.stock > 0 ? '#4caf50' : '#9e9e9e',
                color: 'white',
                fontWeight: 600,
              }}
            />
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export const ProductList = ({ products }: IProductListProps) => {
  const [hoveredProduct, setHoveredProduct] = useState<string>('');

  return (
    <Box sx={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
      gap: '16px',
      margin: '0 auto',
      maxWidth: '1200px',
      padding: '20px',
    }}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          hoveredProduct={hoveredProduct}
          setHoveredProduct={setHoveredProduct}
        />
      ))}
    </Box>
  );
};
