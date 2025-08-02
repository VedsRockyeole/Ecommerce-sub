import {
  Drawer,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Box,
  Button,
  Divider,
  ButtonGroup,
} from '@mui/material';
import { 
  Close, 
  Remove, 
  Add, 
  Delete,
  ShoppingCart as ShoppingCartIcon 
} from '@mui/icons-material';
import { useCart } from '@/context/cart-context';

export function CartDrawer() {
  const { 
    isOpen, 
    closeCart, 
    items, 
    totalPrice, 
    updateQuantity, 
    removeItem 
  } = useCart();

  const handleQuantityChange = (id: number, change: number) => {
    const item = items.find(item => item.id === id);
    if (item) {
      updateQuantity(id, item.quantity + change);
    }
  };

  return (
    <Drawer
      anchor="right"
      open={isOpen}
      onClose={closeCart}
      sx={{
        '& .MuiDrawer-paper': {
          width: { xs: '100%', sm: 400 },
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" component="h2">
            Shopping Cart
          </Typography>
          <IconButton onClick={closeCart} aria-label="Close cart">
            <Close />
          </IconButton>
        </Box>
      </Box>

      <Box sx={{ flexGrow: 1, overflow: 'auto' }}>
        {items.length === 0 ? (
          <Box 
            sx={{ 
              display: 'flex', 
              flexDirection: 'column',
              alignItems: 'center', 
              justifyContent: 'center',
              height: '100%',
              p: 4,
              color: 'text.secondary'
            }}
          >
            <ShoppingCartIcon sx={{ fontSize: 48, mb: 2, color: 'action.disabled' }} />
            <Typography variant="body1" align="center">
              Your cart is empty
            </Typography>
          </Box>
        ) : (
          <List>
            {items.map((item) => (
              <ListItem key={item.id} sx={{ flexDirection: 'column', alignItems: 'stretch' }}>
                <Box sx={{ display: 'flex', width: '100%', mb: 1 }}>
                  <ListItemAvatar>
                    <Avatar 
                      src={item.image} 
                      alt={item.title}
                      variant="rounded"
                      sx={{ width: 60, height: 60 }}
                    />
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Typography 
                        variant="subtitle2" 
                        sx={{ 
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {item.title}
                      </Typography>
                    }
                    secondary={
                      <Typography variant="h6" color="primary" sx={{ fontWeight: 500 }}>
                        ₹{(item.price * 83).toFixed(2)}
                      </Typography>
                    }
                  />
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <ButtonGroup size="small" variant="outlined">
                    <IconButton 
                      onClick={() => handleQuantityChange(item.id, -1)}
                      aria-label="Decrease quantity"
                    >
                      <Remove />
                    </IconButton>
                    <Box sx={{ 
                      px: 2, 
                      py: 1, 
                      border: '1px solid',
                      borderColor: 'divider',
                      display: 'flex',
                      alignItems: 'center',
                      minWidth: 40,
                      justifyContent: 'center'
                    }}>
                      {item.quantity}
                    </Box>
                    <IconButton 
                      onClick={() => handleQuantityChange(item.id, 1)}
                      aria-label="Increase quantity"
                    >
                      <Add />
                    </IconButton>
                  </ButtonGroup>
                  <Button
                    size="small"
                    color="error"
                    startIcon={<Delete />}
                    onClick={() => removeItem(item.id)}
                    aria-label="Remove item"
                    sx={{ textTransform: 'none' }}
                  >
                    Remove
                  </Button>
                </Box>
                <Divider sx={{ mt: 2 }} />
              </ListItem>
            ))}
          </List>
        )}
      </Box>

      {items.length > 0 && (
        <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
          <Typography variant="h6" align="center" sx={{ mb: 2 }}>
            Total: ₹{(totalPrice * 83).toFixed(2)}
          </Typography>
          <Button
            variant="contained"
            color="success"
            fullWidth
            size="large"
            sx={{ textTransform: 'none' }}
          >
            Proceed to Checkout
          </Button>
        </Box>
      )}
    </Drawer>
  );
}
