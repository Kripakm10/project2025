import React, { useState } from 'react';
import axios from 'axios';
import {
  Box,
  Button,
  TextField,
  Typography,
  Link,
  createTheme,
  ThemeProvider,
  CssBaseline
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

// Define a custom theme for smart city branding
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#3949ab', // Indigo
    },
    secondary: {
      main: '#f50057', // Pink
    },
    background: {
      default: '#f4f6f8',
    },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
  },
});

const Login = () => {
  const [input, setInput] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const inputHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted data:', input);

    // Axios POST request
    axios.post('http://localhost:3000/api/', input)
      .then((response) => {
        console.log('Login success:', response.data);
        setSuccessMessage('Login successful!');
        setErrorMessage('');
        // TODO: You could redirect or store token here
      })
      .catch((error) => {
        console.error('Login error:', error);
        setErrorMessage('Login failed. Please check your credentials.');
        setSuccessMessage('');
      });
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          backgroundImage: `url('https://images.unsplash.com/photo-1549921296-3a6bde0f0d42?auto=format&fit=crop&w=1950&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 2,
        }}
      >
        <Box
          sx={{
            width: '100%',
            maxWidth: 420,
            bgcolor: 'rgba(255, 255, 255, 0.95)',
            borderRadius: 4,
            boxShadow: 8,
            padding: 4,
          }}
        >
          <Typography variant="h4" gutterBottom align="center" color="primary">
            Smart City Login
          </Typography>

          <Typography
            variant="subtitle1"
            align="center"
            sx={{ color: 'text.secondary', mb: 2 }}
          >
            Join the future of city management
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Full Name"
              variant="outlined"
              margin="normal"
              name="fullName" // ✅ Changed from fname
              onChange={inputHandler}
            />
            <TextField
              fullWidth
              label="Email"
              variant="outlined"
              margin="normal"
              name="email" // ✅ Changed from ename
              onChange={inputHandler}
            />
            <TextField
              fullWidth
              label="Password"
              variant="outlined"
              margin="normal"
              name="password"
              type="password"
              onChange={inputHandler}
            />

            <Button
              fullWidth
              variant="contained"
              color="primary"
              type="submit"
              sx={{ mt: 2, py: 1 }}
            >
              LOGIN
            </Button>
          </form>

          {/* ✅ Success & Error Messages */}
          {successMessage && (
            <Typography
              variant="body1"
              align="center"
              color="success.main"
              sx={{ mt: 2 }}
            >
              {successMessage}
            </Typography>
          )}
          {errorMessage && (
            <Typography
              variant="body1"
              align="center"
              color="error.main"
              sx={{ mt: 2 }}
            >
              {errorMessage}
            </Typography>
          )}

          <Typography
            variant="body2"
            align="center"
            sx={{ mt: 3, color: 'text.secondary' }}
          >
            Don't have an account?{' '}
            <Link component={RouterLink} to="/s" underline="hover" color="secondary">
              Signup here
            </Link>
          </Typography>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default Login;
