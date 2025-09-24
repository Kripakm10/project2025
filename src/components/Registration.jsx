import React, { useState } from 'react';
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

const Registration = () => {
  const [input, setInput] = useState({
    fullName: '',
    lastName: '',
    state: '',
    city: '',
    country: '',
    phoneNumber: '',
    email: '',
  });

  const inputHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { fullName, lastName, state, city, country, phoneNumber, email } = input;

    if (!fullName || !lastName || !state || !city || !country || !phoneNumber || !email) {
      alert('Please fill out all fields.');
      return;
    }

    console.log('Submitted Registration Data:', input);
    // You can add API call here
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
            maxWidth: 500,
            bgcolor: 'rgba(255, 255, 255, 0.95)',
            borderRadius: 4,
            boxShadow: 8,
            padding: 4,
          }}
        >
          <Typography variant="h4" gutterBottom align="center" color="primary">
            Smart City Registration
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
              name="fullName"
              value={input.fullName}
              onChange={inputHandler}
              margin="normal"
              variant="outlined"
            />
            <TextField
              fullWidth
              label="Last Name"
              name="lastName"
              value={input.lastName}
              onChange={inputHandler}
              margin="normal"
              variant="outlined"
            />
            <TextField
              fullWidth
              label="State"
              name="state"
              value={input.state}
              onChange={inputHandler}
              margin="normal"
              variant="outlined"
            />
            <TextField
              fullWidth
              label="City"
              name="city"
              value={input.city}
              onChange={inputHandler}
              margin="normal"
              variant="outlined"
            />
            <TextField
              fullWidth
              label="Country"
              name="country"
              value={input.country}
              onChange={inputHandler}
              margin="normal"
              variant="outlined"
            />
            <TextField
              fullWidth
              label="Phone Number"
              name="phoneNumber"
              value={input.phoneNumber}
              onChange={inputHandler}
              margin="normal"
              variant="outlined"
              type="tel"
            />
            <TextField
              fullWidth
              label="Email"
              name="email"
              value={input.email}
              onChange={inputHandler}
              margin="normal"
              variant="outlined"
              type="email"
            />

            <Button
              fullWidth
              type="submit"
              variant="contained"
              color="primary"
              sx={{ mt: 3, py: 1.5 }}
            >
              Register
            </Button>
          </form>

          <Typography
            variant="body2"
            align="center"
            sx={{ mt: 3, color: 'text.secondary' }}
          >
            
          </Typography>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default Registration;