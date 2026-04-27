import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

const features = [
  {
    title: 'Fast & Free Shipping',
    desc: 'Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.',
    icon: '/truck.svg',
  },
  {
    title: 'Easy to Shop',
    desc: 'Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.',
    icon: '/bag.svg',
  },
  {
    title: '24/7 Support',
    desc: 'Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.',
    icon: '/support.svg',
  },
  {
    title: 'Hassle Free Returns',
    desc: 'Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.',
    icon: '/return.svg',
  },
];

export default function WhyChooseUs() {
  return (
    <Box sx={{ py: 15, bgcolor: '#ffffff' }}>
      <Container maxWidth="lg">
        <Grid container spacing={8} alignItems="center">
          <Grid item size={{ xs: 12, md: 6 }}>
            <Typography
              variant="h4"
              sx={{ fontWeight: 600, color: '#2f2f2f', mb: 2 }}
            >
              Why Choose Us
            </Typography>
            <Typography variant="body1" sx={{ color: '#6a6a6a', mb: 7 }}>
              Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet
              velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
            </Typography>

            <Grid container spacing={4}>
              {features.map((item, index) => (
                <Grid item size={{ xs: 12, sm: 6 }} key={index}>
                  <Box sx={{ mb: 2 }}>
                    <img
                      src={item.icon}
                      alt={item.title}
                      style={{ width: '40px', marginBottom: '15px' }}
                    />
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 700, color: '#2f2f2f', mb: 1 }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: '#6a6a6a', lineHeight: 1.6 }}
                    >
                      {item.desc}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>

          <Grid item size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                position: 'relative',
                mx: { xs: 'auto', md: 0 },
                maxWidth: { xs: '90%', md: '100%' },
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  width: { xs: '150px', md: '200px' },
                  height: { xs: '150px', md: '200px' },
                  bgcolor: '#dce5e4',
                  borderRadius: '20px',
                  top: -20,
                  left: -20,
                  zIndex: 0,
                },
              }}
            >
              <Box
                component="img"
                src="/why-choose-us-img.jpg"
                alt="Interior Design"
                sx={{
                  width: '100%',
                  borderRadius: '20px',
                  height: { xs: 'auto', md: '600px' },
                  position: 'relative',
                  zIndex: 1,
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
