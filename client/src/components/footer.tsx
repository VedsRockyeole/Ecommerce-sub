import {
  Box,
  Container,
  Typography,
  Grid,
  Link,
  IconButton,
  Divider,
} from '@mui/material';
import {
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  Email,
  Phone,
  LocationOn,
} from '@mui/icons-material';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Box component="footer" sx={{ bgcolor: '#1a1a1a', color: 'white', mt: 8 }}>
      <Container maxWidth="lg">
        <Box sx={{ py: 6 }}>
          <Grid container spacing={4}>
            {/* Company Info */}
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Modern Store
              </Typography>
              <Typography variant="body2" sx={{ mb: 2, color: 'rgba(255,255,255,0.8)' }}>
                Discover amazing products from our curated collection. 
                Your trusted destination for quality shopping.
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <IconButton 
                  sx={{ color: 'white', '&:hover': { color: '#8b5cf6' } }}
                  aria-label="Facebook"
                >
                  <Facebook />
                </IconButton>
                <IconButton 
                  sx={{ color: 'white', '&:hover': { color: '#8b5cf6' } }}
                  aria-label="Twitter"
                >
                  <Twitter />
                </IconButton>
                <IconButton 
                  sx={{ color: 'white', '&:hover': { color: '#8b5cf6' } }}
                  aria-label="Instagram"
                >
                  <Instagram />
                </IconButton>
                <IconButton 
                  sx={{ color: 'white', '&:hover': { color: '#8b5cf6' } }}
                  aria-label="LinkedIn"
                >
                  <LinkedIn />
                </IconButton>
              </Box>
            </Grid>

            {/* Quick Links */}
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Quick Links
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Link 
                  href="#" 
                  color="inherit" 
                  sx={{ textDecoration: 'none', '&:hover': { color: '#8b5cf6' } }}
                >
                  About Us
                </Link>
                <Link 
                  href="#" 
                  color="inherit" 
                  sx={{ textDecoration: 'none', '&:hover': { color: '#8b5cf6' } }}
                >
                  Privacy Policy
                </Link>
                <Link 
                  href="#" 
                  color="inherit" 
                  sx={{ textDecoration: 'none', '&:hover': { color: '#8b5cf6' } }}
                >
                  Terms of Service
                </Link>
                <Link 
                  href="#" 
                  color="inherit" 
                  sx={{ textDecoration: 'none', '&:hover': { color: '#8b5cf6' } }}
                >
                  Return Policy
                </Link>
                <Link 
                  href="#" 
                  color="inherit" 
                  sx={{ textDecoration: 'none', '&:hover': { color: '#8b5cf6' } }}
                >
                  FAQ
                </Link>
              </Box>
            </Grid>

            {/* Contact Info */}
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Contact Us
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Email sx={{ fontSize: 20, color: '#8b5cf6' }} />
                  <Typography variant="body2">
                    support@modernstore.com
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Phone sx={{ fontSize: 20, color: '#8b5cf6' }} />
                  <Typography variant="body2">
                    +1 (555) 123-4567
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <LocationOn sx={{ fontSize: 20, color: '#8b5cf6' }} />
                  <Typography variant="body2">
                    123 Commerce St, Business District
                  </Typography>
                </Box>
              </Box>
            </Grid>

            {/* Newsletter */}
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Stay Connected
              </Typography>
              <Typography variant="body2" sx={{ mb: 2, color: 'rgba(255,255,255,0.8)' }}>
                Subscribe to our newsletter for updates and exclusive offers.
              </Typography>
              <Typography variant="body2" sx={{ color: '#8b5cf6', fontWeight: 500 }}>
                Keep visiting our website for the latest products and deals!
              </Typography>
            </Grid>
          </Grid>
        </Box>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.2)' }} />
        
        <Box sx={{ py: 3, textAlign: 'center' }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
            © {currentYear} Modern Store. All rights reserved. | 
            Secure payments powered by trusted gateways
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}