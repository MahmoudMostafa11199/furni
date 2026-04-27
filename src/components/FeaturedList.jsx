import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';

const miniProducts = [
  {
    title: 'Nordic Chair',
    desc: 'Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio quis.',
    img: '/product-1.png',
  },
  {
    title: 'Kruzo Aero Chair',
    desc: 'Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio quis.',
    img: '/product-2.png',
  },
  {
    title: 'Ergonomic Chair',
    desc: 'Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio quis.',
    img: '/product-3.png',
  },
];

export default function FeaturedList() {
  return (
    <Box sx={{ py: 10, bgcolor: '#ffffff' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {miniProducts.map((item, index) => (
            <Grid item size={{ xs: 12, md: 4 }} key={index}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                <Box
                  sx={{
                    width: 120,
                    height: 120,
                    bgcolor: '#dce5e4',
                    borderRadius: '15px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    overflow: 'visible',
                    position: 'relative',
                  }}
                >
                  <Box
                    component="img"
                    src={item.img}
                    alt={item.title}
                    sx={{
                      width: '100px',
                      position: 'absolute',
                      top: '-20px',
                    }}
                  />
                </Box>

                <Box>
                  <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 700, color: '#2f2f2f' }}
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: '#6a6a6a', my: 1, lineHeight: 1.5 }}
                  >
                    {item.desc}
                  </Typography>
                  <Link
                    href="#"
                    sx={{
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      color: '#2f2f2f',
                      textDecoration: 'none',
                      '&:hover': { opacity: 0.7 },
                    }}
                  >
                    Read More
                  </Link>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
