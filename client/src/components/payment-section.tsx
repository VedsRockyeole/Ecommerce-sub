import {
  Box,
  Typography,
  Paper,
  Grid,
  Chip,
} from '@mui/material';
import {
  CreditCard,
  AccountBalance,
  Security,
  VerifiedUser,
} from '@mui/icons-material';

export function PaymentSection() {
  const paymentMethods = [
    { name: 'Visa', icon: '💳' },
    { name: 'Mastercard', icon: '💳' },
    { name: 'American Express', icon: '💳' },
    { name: 'PayPal', icon: '🅿️' },
    { name: 'Apple Pay', icon: '🍎' },
    { name: 'Google Pay', icon: '🔵' },
  ];

  const securityFeatures = [
    { icon: Security, text: 'SSL Encrypted' },
    { icon: VerifiedUser, text: '100% Secure' },
    { icon: AccountBalance, text: 'Bank Level Security' },
    { icon: CreditCard, text: 'PCI Compliant' },
  ];

  return (
    <Box sx={{ py: 6, bgcolor: 'grey.50' }}>
      <Typography 
        variant="h4" 
        component="h2" 
        align="center" 
        gutterBottom
        sx={{ fontWeight: 600, mb: 4 }}
      >
        Secure Payment Options
      </Typography>
      
      <Grid container spacing={4} sx={{ maxWidth: 1200, mx: 'auto', px: 2 }}>
        {/* Payment Methods */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper elevation={2} sx={{ p: 4, height: '100%' }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
              Accepted Payment Methods
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              {paymentMethods.map((method) => (
                <Chip
                  key={method.name}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <span style={{ fontSize: '1.2em' }}>{method.icon}</span>
                      <span>{method.name}</span>
                    </Box>
                  }
                  variant="outlined"
                  sx={{ 
                    py: 2, 
                    px: 1,
                    fontSize: '0.9rem',
                    '&:hover': {
                      bgcolor: 'primary.light',
                      borderColor: 'primary.main',
                    }
                  }}
                />
              ))}
            </Box>
          </Paper>
        </Grid>

        {/* Security Features */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper elevation={2} sx={{ p: 4, height: '100%' }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
              Your Security is Our Priority
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {securityFeatures.map((feature, index) => (
                <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <feature.icon sx={{ color: 'primary.main', fontSize: 24 }} />
                  <Typography variant="body1">{feature.text}</Typography>
                </Box>
              ))}
            </Box>
            <Typography 
              variant="body2" 
              sx={{ mt: 3, color: 'text.secondary', lineHeight: 1.6 }}
            >
              All transactions are processed through industry-leading payment gateways 
              with bank-level encryption and fraud protection.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}