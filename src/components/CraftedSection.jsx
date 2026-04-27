import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

const products = [
  { id: 1, name: 'Nordic Chair', price: '$50.00', image: '/product-1.png' },
  { id: 2, name: 'Kruzo Aero Chair', price: '$78.00', image: '/product-2.png' },
  { id: 3, name: 'Ergonomic Chair', price: '$43.00', image: '/product-3.png' },
];

export default function CraftedSection() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: '#ffffff' }}>
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 5 }} alignItems="center">
          <Grid
            size={{ xs: 12, md: 3 }}
            sx={{ textAlign: { xs: 'center', md: 'left' } }}
          >
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '1.8rem', md: '2.2rem' },
                fontWeight: 600,
                color: '#2f2f2f',
                mb: 2,
                lineHeight: 1.3,
              }}
            >
              Crafted with <br /> excellent material.
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: '0.9rem',
                color: '#6a6a6a',
                mb: 4,
                lineHeight: 1.8,
                maxWidth: { xs: '100%', sm: '80%', md: '100%' },
                mx: 'auto',
              }}
            >
              Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet
              velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
            </Typography>
            <Button
              variant="contained"
              sx={{
                bgcolor: '#2f2f2f',
                color: '#ffffff',
                borderRadius: 30,
                px: 5,
                py: 1.5,
                fontWeight: 'bold',
                textTransform: 'none',
                '&:hover': { bgcolor: '#1a1a1a' },
              }}
            >
              Explore
            </Button>
          </Grid>

          <Grid size={{ xs: 12, md: 9 }}>
            <Grid container spacing={3}>
              {products.map((product) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product.id}>
                  <Box
                    sx={{
                      textAlign: 'center',
                      p: 2,
                      cursor: 'pointer',
                      transition: '0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-10px)',
                        '& .add-btn': { opacity: 1, bottom: '20px' },
                      },
                    }}
                  >
                    <Box
                      component="img"
                      src={product.image}
                      alt={product.name}
                      sx={{
                        width: '100%',
                        maxWidth: { xs: '200px', md: '250px' },
                        height: 'auto',
                        display: 'block',
                        margin: '0 auto',
                        mb: 3,
                      }}
                    />
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 600,
                        color: '#2f2f2f',
                        fontSize: '1.1rem',
                        mb: 1,
                      }}
                    >
                      {product.name}
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{
                        fontWeight: 800,
                        color: '#2f2f2f',
                        fontSize: '1.2rem',
                      }}
                    >
                      {product.price}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
