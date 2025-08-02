import { 
  AppBar, 
  Toolbar, 
  Typography, 
  IconButton, 
  Badge,
  Container
} from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';
import { useCart } from '@/context/cart-context';

export function AppBarComponent() {
  const { toggleCart, totalItems } = useCart();

  return (
    <AppBar position="fixed" sx={{ zIndex: 1300 }}>
      <Container maxWidth="lg">
        <Toolbar>
          <Typography variant="h6" component="h1" sx={{ flexGrow: 1 }}>
            LocalDiscover
          </Typography>
          <IconButton
            color="inherit"
            onClick={toggleCart}
            aria-label={`Cart with ${totalItems} items`}
            sx={{ ml: 2 }}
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
