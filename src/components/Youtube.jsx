import React from 'react';
import { Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';


const Youtube = ({ imageSrc, altText, href }) => {
    const theme = useTheme();

  return (
    <Box
      component="a"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      sx={{
        display: 'block',
        width: {
          xs: '80%',
          sm: '70%',
        },
        maxWidth: '1000px',
        mx: 'auto',
        py: 4,
        textAlign: 'center',
      }}
    >
      <Box
        sx={{
          backgroundColor: theme.palette.primary.main,
          p: 5, // padding interno para que la imagen no toque el borde
          borderRadius: 1,
        }}
      >
        <Box
          component="img"
          src={imageSrc}
          alt={altText}
          sx={{
            width: '100%',
            height: 'auto',
            display: 'block',
            borderRadius: 1,
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          }}
        />
      </Box>
    </Box>
  );
};

export default Youtube;