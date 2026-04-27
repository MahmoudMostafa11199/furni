import { useState } from 'react';
import {
  AppBar,
  Box,
  Container,
  Link,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { title: 'Home', href: '#' },
    { title: 'Shop', href: '#' },
    { title: 'About us', href: '#' },
    { title: 'Services', href: '#' },
    { title: 'Blog', href: '#' },
    { title: 'Contact us', href: '#' },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navLinkStyle = {
    color: '#ffffff',
    textTransform: 'none',
    textDecoration: 'none',
    px: 1,
    pb: 1,
    mx: 1,
    fontSize: '0.9rem',
    borderBottom: '3px solid transparent',
    transition: '0.3s',
    '&:hover': {
      borderBottom: '3px solid #f9bf29',
      opacity: 1,
    },
  };

  const drawer = (
    <Box
      onClick={handleDrawerToggle}
      sx={{
        textAlign: 'center',
        bgcolor: '#3b5d50',
        height: '100%',
        color: '#fff',
      }}
    >
      <Typography variant="h6" sx={{ my: 2, fontWeight: 700 }}>
        Furni
      </Typography>
      <List>
        {navLinks.map((item) => (
          <ListItem key={item.title} disablePadding>
            <ListItemButton sx={{ textAlign: 'center' }} href={item.href}>
              <ListItemText primary={item.title} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="static" elevation={0} sx={{ bgcolor: '#3b5d50' }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters>
            {/* Logo */}
            <Typography
              variant="h5"
              component="a"
              href="#"
              sx={{
                flexGrow: 1,
                fontWeight: 700,
                color: '#fff',
                textDecoration: 'none',
              }}
            >
              Furni.
            </Typography>

            {/* Desktop Links */}
            <Box
              sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}
            >
              <Box sx={{ display: 'flex', mr: 4 }}>
                {navLinks.map((link, index) => (
                  <Link
                    key={link.title}
                    href={link.href}
                    sx={{
                      ...navLinkStyle,
                      opacity: index === 0 ? 1 : 0.7,
                      borderBottom:
                        index === 0
                          ? '3px solid #f9bf29'
                          : '3px solid transparent',
                    }}
                  >
                    {link.title}
                  </Link>
                ))}
              </Box>

              {/* Icons */}
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Link href="#">
                  <img src="/user.svg" alt="user" style={{ width: '20px' }} />
                </Link>
                <Link href="#">
                  <img src="/cart.svg" alt="cart" style={{ width: '20px' }} />
                </Link>
              </Box>
            </Box>

            {/* Mobile Menu Icon */}
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ display: { md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Drawer Component */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: 240,
            bgcolor: '#3b5d50',
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
}
