
import React, { useState } from 'react';
import { 
  TextField, 
  Button, 
  Box, 
  InputAdornment,
  IconButton,
  Fade,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  Search as SearchIcon,
  Clear as ClearIcon,
  Tune as FilterIcon
} from '@mui/icons-material';

interface SearchInputProps {
  searchQuery: string;
  onSearchChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onSearchSubmit: () => void;
  placeholder?: string;
  showFilters?: boolean;
  onFiltersClick?: () => void;
}

const SearchInput = ({ 
  searchQuery, 
  onSearchChange, 
  onSearchSubmit, 
  placeholder = "Search products...",
  showFilters = false,
  onFiltersClick
}: SearchInputProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [isFocused, setIsFocused] = useState(false);

  const handleClear = () => {
    const event = {
      target: { value: '' }
    } as React.ChangeEvent<HTMLInputElement>;
    onSearchChange(event);
  };

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: 1,
        width: '100%',
        maxWidth: 600,
        margin: '0 auto',
        p: 1,
        borderRadius: 4,
        backgroundColor: isFocused ? 'background.paper' : 'transparent',
        transition: 'all 0.3s ease',
        boxShadow: isFocused ? 2 : 0,
      }}
    >
      <TextField
        fullWidth
        label={placeholder}
        variant="outlined"
        value={searchQuery}
        onChange={onSearchChange}
        onKeyDown={(e) => e.key === 'Enter' && onSearchSubmit()}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon 
                color={isFocused ? "primary" : "action"} 
                sx={{ transition: 'color 0.3s ease' }}
              />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              <Fade in={searchQuery.length > 0}>
                <IconButton
                  aria-label="clear search"
                  onClick={handleClear}
                  edge="end"
                >
                  <ClearIcon />
                </IconButton>
              </Fade>
            </InputAdornment>
          ),
          sx: {
            borderRadius: 3,
            backgroundColor: 'background.paper',
            transition: 'all 0.3s ease',
            '&:hover': {
              boxShadow: 1,
            },
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: isFocused ? 'primary.main' : 'grey.300',
            }
          }
        }}
        sx={{
          '& .MuiInputLabel-root': {
            color: isFocused ? 'primary.main' : 'grey.500',
            transition: 'color 0.3s ease',
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: 'primary.main',
          }
        }}
      />
      
      <Button 
        variant="contained" 
        color="primary" 
        onClick={onSearchSubmit}
        sx={{ 
          borderRadius: 3,
          px: 3,
          py: 1,
          minWidth: 'auto',
          display: isMobile ? 'none' : 'inline-flex',
          boxShadow: `0 4px 12px ${theme.palette.primary.main}30`,
          '&:hover': {
            boxShadow: `0 6px 14px ${theme.palette.primary.main}50`,
            transform: 'translateY(-1px)',
          },
          transition: 'all 0.3s ease',
        }}
      >
        Search
      </Button>
      
      {showFilters && (
        <IconButton
          color="primary"
          onClick={onFiltersClick}
          sx={{
            backgroundColor: 'background.paper',
            borderRadius: 2,
            p: 1.5,
            boxShadow: 1,
            '&:hover': {
              backgroundColor: 'primary.light',
              color: 'white',
            }
          }}
        >
          <FilterIcon />
        </IconButton>
      )}
    </Box>
  );
};

export default SearchInput;