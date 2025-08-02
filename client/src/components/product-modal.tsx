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
      maxWidth="sm"
      fullWidth
      sx={{
        '& .MuiDialog-paper': {
          borderRadius: 2,
        }
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box sx={{ flexGrow: 1, mr: 2 }}>
            <Chip 
              label={product.category.toUpperCase()} 
              size="small" 
              variant="outlined"
              sx={{ mb: 1, fontSize: '0.7rem' }}
            />
          </Box>
          <IconButton onClick={onClose} aria-label="Close modal">
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Box
          component="img"
          src={product.image}
          alt={product.title}
          sx={{
            width: '100%',
            maxHeight: 200,
            objectFit: 'cover',
            borderRadius: 1,
            mb: 2,
          }}
        />
        <Typography variant="h5" component="h2" gutterBottom>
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
          sx={{ fontWeight: 500, mb: 2 }}
        >
          ₹{(product.price * 83).toFixed(2)}
        </Typography>
        <Typography 
          variant="body1" 
          paragraph 
          sx={{ lineHeight: 1.6, mb: 3 }}
        >
          {product.description}
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddShoppingCart />}
          onClick={handleAddToCart}
          fullWidth
          size="large"
          sx={{ textTransform: 'none' }}
        >
          Add to Cart
        </Button>
      </DialogContent>
    </Dialog>
  );
}
