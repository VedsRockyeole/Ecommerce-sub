import {
  Dialog,
  DialogContent,
  DialogTitle,
  Typography,
  Button,
  Box,
  Rating,
  Chip,
  IconButton,
  Grid,
} from '@mui/material';
import { Close, AddShoppingCart } from '@mui/icons-material';
import type { Product } from '@shared/schema';
import { useCart } from '@/context/cart-context';

interface ProductModalProps {
  product: Product | null;
  open: boolean;
  onClose: () => void;
}

export function ProductModal({ product, open, onClose }: ProductModalProps) {
  const { addItem } = useCart();

  if (!product) return null;

  const handleAddToCart = () => {
    addItem(product);
    onClose();
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      maxWidth="md"
      fullWidth
      sx={{
        '& .MuiDialog-paper': {
          borderRadius: 2,
          maxHeight: '90vh',
        }
      }}
    >
      <DialogTitle sx={{ pb: 2, position: 'relative' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Chip 
            label={product.category.toUpperCase()} 
            size="small" 
            variant="outlined"
            sx={{ fontSize: '0.7rem' }}
          />
          <IconButton 
            onClick={onClose} 
            aria-label="Close modal"
            sx={{ 
              position: 'absolute',
              right: 8,
              top: 8,
              bgcolor: 'rgba(0,0,0,0.1)',
              '&:hover': {
                bgcolor: 'rgba(0,0,0,0.2)',
              }
            }}
          >
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent sx={{ pt: 0 }}>
        <Grid container spacing={4}>
          {/* Product Image */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              component="img"
              src={product.image}
              alt={product.title}
              sx={{
                width: '100%',
                maxHeight: 400,
                objectFit: 'contain',
                borderRadius: 2,
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: 'grey.50',
              }}
            />
          </Grid>
          
          {/* Product Details */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 600 }}>
                {product.title}
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Rating 
                  value={product.rating.rate} 
                  precision={0.1} 
                  readOnly 
                  sx={{ mr: 1 }}
                />
                <Typography variant="body2" color="text.secondary">
                  ({product.rating.count} reviews)
                </Typography>
              </Box>
              
              <Typography 
                variant="h4" 
                color="primary" 
                sx={{ fontWeight: 600, mb: 3 }}
              >
                ₹{(product.price * 83).toFixed(2)}
              </Typography>
              
              <Typography 
                variant="h6" 
                sx={{ fontWeight: 600, mb: 1, color: 'text.primary' }}
              >
                Product Description
              </Typography>
              
              <Typography 
                variant="body1" 
                paragraph 
                sx={{ 
                  lineHeight: 1.6, 
                  mb: 3,
                  flexGrow: 1,
                  color: 'text.secondary',
                  maxHeight: '200px',
                  overflow: 'auto',
                  pr: 1,
                }}
              >
                {product.description}
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 2, mt: 'auto' }}>
                <Button
                  variant="contained"
                  startIcon={<AddShoppingCart />}
                  onClick={handleAddToCart}
                  size="large"
                  sx={{ 
                    textTransform: 'none',
                    flex: 1,
                    py: 1.5,
                  }}
                >
                  Add to Cart
                </Button>
                <Button
                  variant="outlined"
                  onClick={onClose}
                  size="large"
                  sx={{ 
                    textTransform: 'none',
                    minWidth: 100,
                    py: 1.5,
                  }}
                >
                  Close
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </DialogContent>
    </Dialog>
  );
}
