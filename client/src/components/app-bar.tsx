import { 
  AppBar, 
  Toolbar, 
  Typography, 
  IconButton, 
  Badge,
  Container,
  Box
} from '@mui/material';
import { ShoppingCart, Storefront } from '@mui/icons-material';
import { useCart } from '@/context/cart-context';

export function AppBarComponent() {
  const { toggleCart, totalItems } = useCart();

  return (
    <AppBar position="fixed" sx={{ 
      zIndex: 1300,
      background: 'white',
      color: 'black',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <Container maxWidth="lg">
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <Storefront sx={{ mr: 1, color: 'primary.main' }} />
            <Typography variant="h6" component="h1" sx={{ color: 'primary.main', fontWeight: 600 }}>
              Modern Store
            </Typography>
          </Box>
          <IconButton
            onClick={toggleCart}
            aria-label={`Cart with ${totalItems} items`}
            sx={{ 
              ml: 2,
              background: 'primary.main',
              color: 'white',
              '&:hover': {
                background: 'primary.dark',
              }
            }}
          >
            <Badge badgeContent={totalItems} color="error" className="cart-badge">
              <ShoppingCart />
            </Badge>
          </IconButton>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
