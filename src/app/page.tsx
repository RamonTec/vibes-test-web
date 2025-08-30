'use client';

import { ReactNode } from "react";
import { ThemeProvider, createTheme } from '@mui/material';
import { ProductsView } from '@/views/ProductsView';

export type ChildrenType = {
  children: ReactNode
}

const theme = createTheme();

const Layout = ({ children }: ChildrenType) => {
  return (
    <ThemeProvider theme={theme}>
      <ProductsView/>
    </ThemeProvider>
  )
}

export default Layout;