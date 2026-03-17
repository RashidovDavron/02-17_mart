import { useEffect, useState } from 'react';
import { getUserInfo } from '../api/api';
import { Box, Typography, CircularProgress, Alert } from '@mui/material';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      setError('No access token found');
      setLoading(false);
      return;
    }

    getUserInfo(token)
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ mt: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        maxWidth: 600,
        mx: 'auto',
        mt: 4,
        p: 3,
        border: '1px solid #ccc',
        borderRadius: 2,
      }}
    >
      <Typography variant="h4" gutterBottom>
        User Profile
      </Typography>
      <Typography variant="body1" gutterBottom>
        <strong>Email:</strong> {user.email}
      </Typography>
      <Typography variant="body1" gutterBottom>
        <strong>Roles:</strong> {user.roles.join(', ')}
      </Typography>
      <Typography variant="body1" gutterBottom>
        <strong>Created At:</strong> {new Date(user.createdAt).toLocaleString()}
      </Typography>
      {user.updatedAt && (
        <Typography variant="body1" gutterBottom>
          <strong>Updated At:</strong>{' '}
          {new Date(user.updatedAt).toLocaleString()}
        </Typography>
      )}
    </Box>
  );
}
