import React from 'react';
import { Box, Typography } from '@mui/material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
        py: 4,
        px: 2,
        mt: 6,
      }}
    >
      <Box
        sx={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-around',
          alignItems: { xs: 'flex-start', sm: 'center' },
          gap: 2,
          textAlign: { xs: 'left', sm: 'center' },
        }}
      >
        <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
          José Joaquín Pérez 449, Cholchol
        </Typography>
        <Typography variant="body1">oficinadepartes@municholchol.cl</Typography>
        <Typography variant="body1">Teléfono: 452 734 200</Typography>
      </Box>
    </Box>
  );
};

export default Footer;