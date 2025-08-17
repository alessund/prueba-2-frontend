
import { createTheme } from '@mui/material/styles';
import '@fontsource/poppins/400.css'; // peso normal
import '@fontsource/poppins/600.css'; // semibold
import '@fontsource/poppins/700.css'; // bold

const theme = createTheme({
  palette: {
    primary: {
      main: '#0D47A1', // azul fuerte (como el footer)
      contrastText: '#fff',
    },
    secondary: {
      main: '#64B5F6', // azul claro para acentos y botones secundarios
      contrastText: '#000',
    },
    background: {
      default: '#fafafa', // fondo suave y claro
      paper: '#fff',
    },
    text: {
      primary: '#212121',
      secondary: '#424242',
    },
  },
  typography: {
    fontFamily: "'Poppins', 'Roboto', 'Helvetica', 'Arial', sans-serif",
    h4: {
      fontWeight: 700,
    },
    h6: {
      fontWeight: 600,
    },
    body1: {
      fontWeight: 400,
      lineHeight: 1.6,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        },
      },
    },
  },
});

export default theme;
