import { useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Box,
  CircularProgress,
  Alert,
  Toolbar,
  TextField,
  InputAdornment,
  Chip,
  Button
} from '@mui/material';
import { Search, FilterList } from '@mui/icons-material';
import { AppBarComponent } from '@/components/app-bar';
import { ProductCard } from '@/components/product-card';
import { CartDrawer } from '@/components/cart-drawer';
import { ProductModal } from '@/components/product-modal';
import { useProducts } from '@/hooks/use-products';
import type { Product } from '@shared/schema';

export default function Home() {
  const { data: products, isLoading, error } = useProducts();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  // Get unique categories
  const categories = ['All Categories', ...(products ? Array.from(new Set(products.map(p => p.category))) : [])];

  // Filter products based on search and category
  const filteredProducts = products?.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All Categories' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }) || [];

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  return (
    <>
      <AppBarComponent />
      <Toolbar /> {/* Spacer for fixed AppBar */}
      
      {/* Hero Section */}
      <Box className="hero-section">
        <Container maxWidth="lg">
          <Box className="hero-content">
            <Typography 
              variant="h2" 
              component="h1" 
              gutterBottom
              sx={{ fontWeight: 700, mb: 2 }}
            >
              Discover Amazing Products
            </Typography>
            <Typography 
              variant="h5" 
              sx={{ mb: 4, opacity: 0.9, fontWeight: 300 }}
            >
              Shop the latest and greatest products from our curated collection
            </Typography>
            <Button
              variant="contained"
              size="large"
              sx={{
                bgcolor: 'white',
                color: 'primary.main',
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
                textTransform: 'none',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.9)',
                }
              }}
              onClick={() => {
                document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Start Shopping
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Search and Filter Section */}
      <Box className="search-section">
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* Search Bar */}
            <TextField
              fullWidth
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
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

            {/* Category Filters */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
              <FilterList sx={{ color: 'text.secondary', mr: 1 }} />
              {categories.map((category) => (
                <Chip
                  key={category}
                  label={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`category-chip ${selectedCategory === category ? 'active' : ''}`}
                  variant={selectedCategory === category ? 'filled' : 'outlined'}
                  sx={{
                    textTransform: 'capitalize',
                    '&:hover': {
                      backgroundColor: selectedCategory === category ? 'primary.dark' : 'primary.light',
                      color: selectedCategory === category ? 'white' : 'primary.main',
                    }
                  }}
                />
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 4 }} id="products-section">

        {/* Loading State */}
        {isLoading && (
          <Box 
            sx={{ 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center',
              minHeight: 200 
            }}
          >
            <CircularProgress size={48} className="loading-spinner" />
          </Box>
        )}

        {/* Error State */}
        {error && (
          <Box sx={{ mb: 4 }}>
            <Alert severity="error" sx={{ maxWidth: 600, mx: 'auto' }}>
              Failed to load products. Please check your internet connection and try again.
              {error instanceof Error && (
                <Typography variant="body2" sx={{ mt: 1 }}>
                  Error: {error.message}
                </Typography>
              )}
            </Alert>
          </Box>
        )}

        {/* Results Summary */}
        {!isLoading && !error && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" color="text.primary">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'} 
              {selectedCategory !== 'All Categories' && ` in ${selectedCategory}`}
              {searchTerm && ` matching "${searchTerm}"`}
            </Typography>
          </Box>
        )}

        {/* Products Grid */}
        {filteredProducts && filteredProducts.length > 0 && (
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 3 }}>
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id}
                product={product} 
                onViewDetails={handleViewDetails}
              />
            ))}
          </Box>
        )}

        {/* Empty State */}
        {filteredProducts && filteredProducts.length === 0 && !isLoading && products && products.length > 0 && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No products found
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Try adjusting your search or filter criteria
            </Typography>
            <Button
              variant="outlined"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All Categories');
              }}
              sx={{ mt: 2, textTransform: 'none' }}
            >
              Clear Filters
            </Button>
          </Box>
        )}

        {/* No Products at All */}
        {products && products.length === 0 && !isLoading && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              No products available
            </Typography>
          </Box>
        )}
      </Container>

      <CartDrawer />
      <ProductModal 
        product={selectedProduct}
        open={!!selectedProduct}
        onClose={handleCloseModal}
      />
    </>
  );
}
