import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Rating,
  Box,
  Chip,
} from '@mui/material';
import { Visibility, AddShoppingCart } from '@mui/icons-material';
import type { Product } from '@shared/schema';
import { useCart } from '@/context/cart-context';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem(product);
  };

  const handleViewDetails = () => {
    onViewDetails(product);
  };

  return (
    <Card 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        cursor: 'pointer',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: 4,
        },
        transition: 'all 0.3s ease',
      }}
    >
      <CardMedia
        component="img"
        height="200"
        image={product.image}
        alt={product.title}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Chip 
          label={product.category.toUpperCase()} 
          size="small" 
          variant="outlined"
          sx={{ alignSelf: 'flex-start', mb: 1, fontSize: '0.7rem' }}
        />
        <Typography 
          gutterBottom 
          variant="h6" 
          component="h3"
          sx={{ 
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            fontSize: '1rem',
            fontWeight: 500,
            mb: 1,
          }}
        >
          {product.title}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Rating 
            value={product.rating.rate} 
            precision={0.1} 
            readOnly 
            size="small"
            sx={{ mr: 1 }}
          />
          <Typography variant="body2" color="text.secondary">
            ({product.rating.count})
          </Typography>
        </Box>
        <Typography 
          variant="h5" 
          color="primary" 
          sx={{ fontWeight: 500, mt: 'auto' }}
        >
          ₹{(product.price * 83).toFixed(2)}
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: 'space-between', p: 2 }}>
        <Button 
          size="small" 
          variant="outlined"
          startIcon={<Visibility />}
          onClick={handleViewDetails}
          sx={{ textTransform: 'none' }}
        >
          View Details
        </Button>
        <Button 
          size="small" 
          variant="contained"
          startIcon={<AddShoppingCart />}
          onClick={handleAddToCart}
          sx={{ textTransform: 'none' }}
        >
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
}
