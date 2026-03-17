import { useState } from 'react';
import { Box, TextField, Button, Typography, Alert, Link } from '@mui/material';
import { useRouter } from 'next/router';
import axios from 'axios';

const API_BASE = 'http://localhost:7017/api';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await axios.post(
        `${API_BASE}/users`,
        { email, password },
        {
          headers: {
            'Content-Type': 'application/ld+json',
            Accept: 'application/ld+json',
          },
        }
      );

      setLoading(false);
      router.push('/'); // Redirect to home page after registration
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to register');
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
        p: 2,
      }}
    >
      <Box
        sx={{
          width: 400,
          p: 4,
          borderRadius: 2,
          backgroundColor: 'white',
          boxShadow: 3,
        }}
      >
        <Typography variant="h5" gutterBottom textAlign="center">
          Register
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            label="Email"
            type="email"
            fullWidth
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            sx={{ mb: 2 }}
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            disabled={loading}
          >
            {loading ? 'Registering...' : 'Register'}
          </Button>
        </form>

        <Box sx={{ mt: 2, textAlign: 'center' }}>
          <Typography variant="body2" sx={{ mb: 1 }}>
            Already have an account?{' '}
            <Link
              component="button"
              variant="body2"
              onClick={() => router.push('/login')}
            >
              Login here
            </Link>
          </Typography>
          <Button
            variant="outlined"
            size="small"
            onClick={() => router.push('/')}
          >
            Go to Home
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
