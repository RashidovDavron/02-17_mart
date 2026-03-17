import * as React from 'react';
import { useRouter } from 'next/router';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import AdbIcon from '@mui/icons-material/Adb';

import Jobs from './Jobs';
import AddJobs from './AddJobs';
import Profile from './Profile';
import AdminPage from './AdminPage';

import { getUserInfo } from '../api/api';

const allPages = ['Add Jobs', 'Profile', 'Admin'];

export default function ResponsiveDashboardAppBar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [activeComponent, setActiveComponent] = React.useState('Jobs');
  const [roles, setRoles] = React.useState([]);
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  const router = useRouter();

  // Fetch user info
  React.useEffect(() => {
    const fetchUserRoles = async () => {
      const token = localStorage.getItem('accessToken');
      if (!token) {
        setIsLoggedIn(false);
        setRoles([]);
        return;
      }

      try {
        const userData = await getUserInfo(token);
        const userRoles = userData.roles || [];
        setRoles(userRoles);
        setIsLoggedIn(true);
        localStorage.setItem('roles', JSON.stringify(userRoles));
      } catch (error) {
        console.error('Error fetching user info:', error);
        setRoles([]);
        setIsLoggedIn(false);
      }
    };

    fetchUserRoles();
  }, []);

  const handleOpenNavMenu = (event) => setAnchorElNav(event.currentTarget);
  const handleCloseNavMenu = () => setAnchorElNav(null);

  const handleOpenUserMenu = (event) => setAnchorElUser(event.currentTarget);
  const handleCloseUserMenu = () => setAnchorElUser(null);

  const handleNavClick = (page) => {
    setActiveComponent(page);
    handleCloseNavMenu();
  };

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('roles');
    setRoles([]);
    setIsLoggedIn(false);
    router.push('/login');
  };

  // Filter pages depending on roles
  const pages = isLoggedIn
    ? roles.includes('ROLE_ADMIN')
      ? allPages
      : allPages.filter((p) => p !== 'Admin')
    : [];

  const renderComponent = () => {
    switch (activeComponent) {
      case 'Jobs':
        return <Jobs />;
      case 'Add Jobs':
        return isLoggedIn ? <AddJobs /> : <Jobs />;
      case 'Profile':
        return isLoggedIn ? <Profile /> : <Jobs />;
      case 'Admin':
        return isLoggedIn && roles.includes('ROLE_ADMIN') ? (
          <AdminPage />
        ) : (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" color="error">
              Access Denied: You do not have permission to view this page.
            </Typography>
          </Box>
        );
      default:
        return <Jobs />;
    }
  };

  return (
    <>
      <AppBar position="static">
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <Typography
              variant="h6"
              noWrap
              sx={{
                mr: 2,
                display: { xs: 'none', md: 'flex' },
                fontFamily: 'monospace',
                fontWeight: 700,
                letterSpacing: '.3rem',
                color: 'inherit',
                textDecoration: 'none',
              }}
            >
              Jobs.uz
            </Typography>

            {/* Mobile Menu */}
            <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
              <IconButton
                size="large"
                aria-label="menu"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleOpenNavMenu}
                color="inherit"
              >
                <MenuIcon />
              </IconButton>
              <Menu
                id="menu-appbar"
                anchorEl={anchorElNav}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                keepMounted
                transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                sx={{ display: { xs: 'block', md: 'none' } }}
              >
                {pages.map((page) => (
                  <MenuItem key={page} onClick={() => handleNavClick(page)}>
                    <Typography textAlign="center">{page}</Typography>
                  </MenuItem>
                ))}
              </Menu>
            </Box>

            <AdbIcon sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }} />
            <Typography
              variant="h5"
              noWrap
              sx={{
                mr: 2,
                display: { xs: 'flex', md: 'none' },
                flexGrow: 1,
                fontFamily: 'monospace',
                fontWeight: 700,
                letterSpacing: '.3rem',
                color: 'inherit',
                textDecoration: 'none',
              }}
            >
              Jobs.uz
            </Typography>

            {/* Desktop Menu */}
            <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
              {/* Jobs har doim ko‘rinadi */}
              <Button
                onClick={() => handleNavClick('Jobs')}
                sx={{
                  my: 2,
                  color: 'white',
                  display: 'block',
                  textTransform: 'none',
                }}
              >
                Jobs
              </Button>

              {/* Login qilingan foydalanuvchi uchun qolgan sahifalar */}
              {pages.map((page) => (
                <Button
                  key={page}
                  onClick={() => handleNavClick(page)}
                  sx={{
                    my: 2,
                    color: 'white',
                    display: 'block',
                    textTransform: 'none',
                  }}
                >
                  {page}
                </Button>
              ))}
            </Box>

            {/* User Avatar or Login/Register buttons */}
            <Box sx={{ flexGrow: 0, display: 'flex', gap: 1 }}>
              {isLoggedIn ? (
                <Tooltip title="Open settings">
                  <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                    <Avatar
                      alt="User Avatar"
                      src="https://cdn-icons-png.freepik.com/512/12965/12965382.png"
                    />
                  </IconButton>
                </Tooltip>
              ) : (
                <>
                  <Button
                    color="inherit"
                    onClick={() => router.push('/login')}
                    sx={{ textTransform: 'none' }}
                  >
                    Login
                  </Button>
                  <Button
                    color="inherit"
                    onClick={() => router.push('/register')}
                    sx={{ textTransform: 'none' }}
                  >
                    Register
                  </Button>
                </>
              )}
              {/* Avatar menu */}
              {isLoggedIn && (
                <Menu
                  sx={{ mt: '45px' }}
                  id="menu-appbar-user"
                  anchorEl={anchorElUser}
                  anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                  keepMounted
                  transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                >
                  <MenuItem onClick={handleLogout}>
                    <Typography textAlign="center">Logout</Typography>
                  </MenuItem>
                </Menu>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Box sx={{ p: 3 }}>{renderComponent()}</Box>
    </>
  );
}
