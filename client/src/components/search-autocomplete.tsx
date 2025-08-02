import { useState, useEffect, useRef } from 'react';
import {
  TextField,
  InputAdornment,
  Paper,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Box,
  Typography,
  Chip,
  ClickAwayListener,
} from '@mui/material';
import { Search, TrendingUp } from '@mui/icons-material';
import type { Product } from '@shared/schema';

interface SearchAutocompleteProps {
  products: Product[];
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onProductSelect: (product: Product) => void;
}

export function SearchAutocomplete({ 
  products, 
  searchTerm, 
  onSearchChange, 
  onProductSelect 
}: SearchAutocompleteProps) {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<{
    products: Product[];
    keywords: string[];
  }>({ products: [], keywords: [] });
  
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchTerm.length >= 2) {
      generateSuggestions(searchTerm);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  }, [searchTerm, products]);

  const generateSuggestions = (query: string) => {
    const lowerQuery = query.toLowerCase();
    
    // Find matching products
    const matchingProducts = products.filter(product => 
      product.title.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery)
    ).slice(0, 3);
    
    // Generate keyword suggestions
    const allWords = new Set<string>();
    
    products.forEach(product => {
      const words = [
        ...product.title.toLowerCase().split(/\s+/),
        ...product.description.toLowerCase().split(/\s+/),
        ...product.category.toLowerCase().split(/\s+/)
      ];
      
      words.forEach(word => {
        if (word.length >= 3 && word.includes(lowerQuery) && word !== lowerQuery) {
          allWords.add(word);
        }
      });
    });
    
    const categories = Array.from(new Set(products.map(p => p.category.toLowerCase())));
    categories.forEach(category => {
      if (category.includes(lowerQuery) && category !== lowerQuery) {
        allWords.add(category);
      }
    });
    
    const keywordSuggestions = Array.from(allWords)
      .filter(word => word.startsWith(lowerQuery))
      .slice(0, 5);
    
    setSuggestions({
      products: matchingProducts,
      keywords: keywordSuggestions
    });
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    onSearchChange(value);
  };

  const handleProductClick = (product: Product) => {
    onProductSelect(product);
    setShowSuggestions(false);
    onSearchChange(product.title);
  };

  const handleKeywordClick = (keyword: string) => {
    onSearchChange(keyword);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const handleClickAway = () => {
    setShowSuggestions(false);
  };

  const handleInputFocus = () => {
    if (searchTerm.length >= 2) {
      setShowSuggestions(true);
    }
  };

  return (
    <ClickAwayListener onClickAway={handleClickAway}>
      <Box sx={{ position: 'relative', width: '100%' }}>
        <TextField
          ref={inputRef}
          fullWidth
          placeholder="Search products, categories, or keywords..."
          value={searchTerm}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search sx={{ color: 'text.secondary' }} />
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
              bgcolor: 'background.paper',
            }
          }}
        />
        
        {showSuggestions && (suggestions.products.length > 0 || suggestions.keywords.length > 0) && (
          <Paper
            elevation={4}
            sx={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              zIndex: 1000,
              maxHeight: 400,
              overflow: 'auto',
              mt: 1,
            }}
          >
            {/* Product Suggestions */}
            {suggestions.products.length > 0 && (
              <>
                <Box sx={{ p: 2, pb: 1 }}>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 600 }}>
                    Products
                  </Typography>
                </Box>
                <List sx={{ py: 0 }}>
                  {suggestions.products.map((product) => (
                    <ListItem key={product.id} disablePadding>
                      <ListItemButton
                        onClick={() => handleProductClick(product)}
                        sx={{
                          '&:hover': {
                            bgcolor: 'action.hover',
                          }
                        }}
                      >
                        <Box
                          component="img"
                          src={product.image}
                          alt={product.title}
                          sx={{
                            width: 40,
                            height: 40,
                            objectFit: 'cover',
                            borderRadius: 1,
                            mr: 2,
                          }}
                        />
                        <ListItemText
                          primary={
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                              {product.title.length > 50 
                                ? `${product.title.substring(0, 50)}...` 
                                : product.title}
                            </Typography>
                          }
                          secondary={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                              <Chip 
                                label={product.category} 
                                size="small" 
                                variant="outlined"
                                sx={{ fontSize: '0.7rem', height: 20 }}
                              />
                              <Typography variant="body2" color="primary" sx={{ fontWeight: 600 }}>
                                ₹{(product.price * 83).toFixed(0)}
                              </Typography>
                            </Box>
                          }
                        />
                      </ListItemButton>
                    </ListItem>
                  ))}
                </List>
              </>
            )}
            
            {/* Keyword Suggestions */}
            {suggestions.keywords.length > 0 && (
              <>
                <Box sx={{ p: 2, pb: 1 }}>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 600 }}>
                    <TrendingUp sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                    Suggested Keywords
                  </Typography>
                </Box>
                <List sx={{ py: 0, pb: 1 }}>
                  {suggestions.keywords.map((keyword, index) => (
                    <ListItem key={index} disablePadding>
                      <ListItemButton
                        onClick={() => handleKeywordClick(keyword)}
                        sx={{
                          py: 1,
                          '&:hover': {
                            bgcolor: 'action.hover',
                          }
                        }}
                      >
                        <Search sx={{ fontSize: 16, mr: 2, color: 'text.secondary' }} />
                        <ListItemText
                          primary={
                            <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                              {keyword}
                            </Typography>
                          }
                        />
                      </ListItemButton>
                    </ListItem>
                  ))}
                </List>
              </>
            )}
          </Paper>
        )}
      </Box>
    </ClickAwayListener>
  );
}