import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

export default function HeroSection() {
  return (
    <Box
      sx={{
        bgcolor: '#3b5d50',
        pt: { xs: 6, md: 8 },
        pb: { xs: 6, md: 12 },
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{ textAlign: { xs: 'center', md: 'left' } }}
          >
            <Typography
              variant="h1"
              sx={{
                fontSize: {
                  xs: '2.2rem',
                  sm: '3rem',
                  md: '3.5rem',
                  lg: '3.8rem',
                },
                fontWeight: 700,
                lineHeight: 1.2,
                color: '#fff',
                mb: 2,
              }}
            >
              Modern Interior <br /> Design Studio
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: '#a0b3ab',
                mb: 4,
                fontSize: '1.1rem',
                lineHeight: 1.6,
                maxWidth: { xs: '100%', md: '90%' },
              }}
            >
              Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet
              velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
            </Typography>

            <Box
              sx={{
                display: 'flex',
                gap: 2,
                justifyContent: { xs: 'center', md: 'flex-start' },
                flexWrap: 'wrap',
              }}
            >
              <Button
                variant="contained"
                sx={{
                  bgcolor: '#f9bf29',
                  color: '#2f2f2f',
                  borderRadius: 30,
                  px: { xs: 3, md: 4 },
                  py: 1.5,
                  fontWeight: 'bold',
                  textTransform: 'none',
                  '&:hover': { bgcolor: '#e5ab23' },
                }}
              >
                Shop Now
              </Button>
              <Button
                variant="outlined"
                sx={{
                  borderColor: '#a0b3ab',
                  color: '#ffffff',
                  borderRadius: 30,
                  px: { xs: 3, md: 4 },
                  py: 1.5,
                  fontWeight: 'bold',
                  textTransform: 'none',
                  '&:hover': {
                    borderColor: '#ffffff',
                    bgcolor: 'rgba(255,255,255,0.1)',
                  },
                }}
              >
                Explore
              </Button>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              component="img"
              src="/couch.png"
              alt="Modern Furniture"
              sx={{
                width: '100%',
                maxWidth: { xs: 400, md: 600 },
                display: 'block',
                margin: '0 auto',
                transform: {
                  xs: 'scale(1)',
                  md: 'scale(1.1) translateX(50px)',
                },
                transition: '0.3s ease-in-out',
              }}
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
