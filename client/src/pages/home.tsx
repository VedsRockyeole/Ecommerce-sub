import { useState, useEffect } from 'react';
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
import { Search, FilterList, Star } from '@mui/icons-material';
import { AppBarComponent } from '@/components/app-bar';
import { ProductCard } from '@/components/product-card';
import { CartDrawer } from '@/components/cart-drawer';
import { ProductModal } from '@/components/product-modal';
import { PriceFilter } from '@/components/price-filter';
import { PaymentSection } from '@/components/payment-section';
import { Footer } from '@/components/footer';
import { useProducts } from '@/hooks/use-products';
import type { Product } from '@shared/schema';

export default function Home() {
  const { data: products, isLoading, error } = useProducts();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedRating, setSelectedRating] = useState(0);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);

  // Get unique categories and price range
  const categories = ['All Categories', ...(products ? Array.from(new Set(products.map(p => p.category))) : [])];
  const minPrice = products ? Math.floor(Math.min(...products.map(p => p.price))) : 0;
  const maxPrice = products ? Math.ceil(Math.max(...products.map(p => p.price))) : 1000;

  // Filter products based on search, category, rating, and price
  const filteredProducts = products?.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All Categories' || product.category === selectedCategory;
    const matchesRating = selectedRating === 0 || product.rating.rate >= selectedRating;
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    return matchesSearch && matchesCategory && matchesRating && matchesPrice;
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

  const handleRatingChange = (rating: number) => {
    setSelectedRating(selectedRating === rating ? 0 : rating);
  };

  const handlePriceChange = (min: number, max: number) => {
    setPriceRange([min, max]);
  };

  // Initialize price range when products load
  useEffect(() => {
    if (products && products.length > 0 && priceRange[1] === 1000) {
      const newMinPrice = Math.floor(Math.min(...products.map(p => p.price)));
      const newMaxPrice = Math.ceil(Math.max(...products.map(p => p.price)));
      setPriceRange([newMinPrice, newMaxPrice]);
    }
  }, [products]); // Remove priceRange from deps to prevent infinite loop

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
                bgcolor: 'black',
                color: 'white',
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
                textTransform: 'none',
                '&:hover': {
                  bgcolor: 'rgba(0,0,0,0.8)',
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
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center', mb: 2 }}>
              <FilterList sx={{ color: 'text.secondary', mr: 1 }} />
              <Typography variant="body2" sx={{ mr: 1, fontWeight: 500 }}>Categories:</Typography>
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

            {/* Rating Filters */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
              <Star sx={{ color: 'text.secondary', mr: 1 }} />
              <Typography variant="body2" sx={{ mr: 1, fontWeight: 500 }}>Minimum Rating:</Typography>
              {[4, 3, 2, 1].map((rating) => (
                <Chip
                  key={rating}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <span>{rating}</span>
                      <Star sx={{ fontSize: 16 }} />
                      <span>& up</span>
                    </Box>
                  }
                  onClick={() => handleRatingChange(rating)}
                  variant={selectedRating === rating ? 'filled' : 'outlined'}
                  sx={{
                    '&:hover': {
                      backgroundColor: selectedRating === rating ? 'primary.dark' : 'primary.light',
                      color: selectedRating === rating ? 'white' : 'primary.main',
                    }
                  }}
                />
              ))}
              {selectedRating > 0 && (
                <Chip
                  label="Clear"
                  onClick={() => setSelectedRating(0)}
                  variant="outlined"
                  size="small"
                  sx={{ ml: 1 }}
                />
              )}
            </Box>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 4 }} id="products-section">
        {/* Price Filter */}
        {products && products.length > 0 && (
          <PriceFilter
            onPriceChange={handlePriceChange}
            minPrice={minPrice}
            maxPrice={maxPrice}
          />
        )}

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
              {selectedRating > 0 && ` rated ${selectedRating}+ stars`}
              {searchTerm && ` matching "${searchTerm}"`}
              {(priceRange[0] > minPrice || priceRange[1] < maxPrice) && 
                ` in price range ₹${(priceRange[0] * 83).toFixed(0)} - ₹${(priceRange[1] * 83).toFixed(0)}`}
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
                setSelectedRating(0);
                setPriceRange([minPrice, maxPrice]);
              }}
              sx={{ mt: 2, textTransform: 'none' }}
            >
              Clear All Filters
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

      <PaymentSection />
      <Footer />
      
      <CartDrawer />
      <ProductModal 
        product={selectedProduct}
        open={!!selectedProduct}
        onClose={handleCloseModal}
      />
    </>
  );
}
