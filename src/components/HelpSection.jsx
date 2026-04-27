import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

export default function HelpSection() {
  return (
    <Box sx={{ py: 15, bgcolor: '#ffffff' }}>
      <Container maxWidth="lg">
        <Grid container spacing={8} alignItems="center">
          <Grid item size={{ xs: 12, md: 7 }}>
            <Grid container spacing={2}>
              <Grid item size={{ xs: 8 }}>
                <Box
                  component="img"
                  src="/img-grid-1.jpg"
                  sx={{
                    width: '100%',
                    borderRadius: '20px',
                    display: 'block',
                  }}
                />
              </Grid>

              <Grid item size={{ xs: 4 }}>
                <Box
                  component="img"
                  src="/img-grid-2.jpg"
                  sx={{
                    width: '100%',
                    borderRadius: '20px',
                    mb: 2,
                    display: 'block',
                  }}
                />
                <Box
                  component="img"
                  src="/img-grid-3.jpg"
                  sx={{
                    width: '140%',
                    borderRadius: '20px',
                    display: 'block',
                    ml: -10,
                  }}
                />
              </Grid>
            </Grid>
          </Grid>

          <Grid item size={{ xs: 12, md: 5 }}>
            <Typography
              variant="h4"
              sx={{ fontWeight: 600, color: '#2f2f2f', mb: 3 }}
            >
              We Help You Make Modern Interior Design
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: '#6a6a6a', mb: 4, lineHeight: 1.8 }}
            >
              Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio
              quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam
              vulputate velit imperdiet dolor tempor tristique.
            </Typography>

            <Grid container spacing={2} sx={{ mb: 4 }}>
              {[1, 2, 3, 4].map((item) => (
                <Grid
                  item
                  size={{ xs: 12, sm: 6 }}
                  key={item}
                  sx={{ display: 'flex', alignItems: 'start', gap: 1 }}
                >
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      border: '2px solid #6a6a6a',
                      mt: '3px',
                      flexShrink: 0,
                    }}
                  />
                  <Typography variant="body2" sx={{ color: '#6a6a6a' }}>
                    Donec vitae odio quis nisl dapibus malesuada
                  </Typography>
                </Grid>
              ))}
            </Grid>

            <Button
              variant="contained"
              sx={{
                bgcolor: '#2f2f2f',
                color: '#ffffff',
                borderRadius: 30,
                px: 4,
                py: 1.5,
                textTransform: 'none',
                fontWeight: 'bold',
                '&:hover': { bgcolor: '#000' },
              }}
            >
              Explore
            </Button>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
