import { useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Box,
  CircularProgress,
  Alert,
  Toolbar,
} from '@mui/material';
import { AppBarComponent } from '@/components/app-bar';
import { ProductCard } from '@/components/product-card';
import { CartDrawer } from '@/components/cart-drawer';
import { ProductModal } from '@/components/product-modal';
import { useProducts } from '@/hooks/use-products';
import type { Product } from '@shared/schema';

export default function Home() {
  const { data: products, isLoading, error } = useProducts();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  return (
    <>
      <AppBarComponent />
      <Toolbar /> {/* Spacer for fixed AppBar */}
      
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Hero Section */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography 
            variant="h3" 
            component="h1" 
            gutterBottom
            sx={{ fontWeight: 400, color: 'text.primary' }}
          >
            Discover Local Favorites
          </Typography>
          <Typography 
            variant="h6" 
            color="text.secondary"
            sx={{ maxWidth: 600, mx: 'auto', lineHeight: 1.6 }}
          >
            Find personalized recommendations from local businesses based on your preferences 
            and discover amazing products tailored just for you.
          </Typography>
        </Box>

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

        {/* Products Grid */}
        {products && products.length > 0 && (
          <Grid container spacing={3}>
            {products.map((product) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                <ProductCard 
                  product={product} 
                  onViewDetails={handleViewDetails}
                />
              </Grid>
            ))}
          </Grid>
        )}

        {/* Empty State */}
        {products && products.length === 0 && !isLoading && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              No products found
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
