import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Snackbar,
  Alert,
} from '@mui/material';

const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const Form = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: '',
  });

  const [errors, setErrors] = useState({
    nombre: false,
    email: false,
    mensaje: false,
  });

  const [touched, setTouched] = useState({
    nombre: false,
    email: false,
    mensaje: false,
  });

  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const validate = (fieldValues = formData) => {
    let temp = {};

    if ('nombre' in fieldValues) temp.nombre = fieldValues.nombre.trim() === '';

    if ('email' in fieldValues)
      temp.email =
        fieldValues.email.trim() === '' || !validateEmail(fieldValues.email);

    if ('mensaje' in fieldValues) temp.mensaje = fieldValues.mensaje.trim() === '';

    return temp;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      ...validate({ [name]: value }),
    });
  };

  const handleBlur = (e) => {
    const { name } = e.target;

    setTouched({
      ...touched,
      [name]: true,
    });

    setErrors({
      ...errors,
      ...validate(),
    });
  };

  const handleSnackbarClose = (_, reason) => {
    if (reason === 'clickaway') return;
    setSnackbarOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setTouched({
      nombre: true,
      email: true,
      mensaje: true,
    });

    const validationErrors = validate();

    setErrors(validationErrors);

    if (Object.values(validationErrors).some((x) => x === true)) {
      return;
    }

    // ✅ Mostrar Snackbar
    setSnackbarOpen(true);

    // Resetear formulario
    setFormData({ nombre: '', email: '', mensaje: '' });
    setTouched({ nombre: false, email: false, mensaje: false });
    setErrors({ nombre: false, email: false, mensaje: false });
  };

  return (
    <>
      <Paper
        elevation={6}
        sx={{
          maxWidth: 600,
          margin: '40px auto',
          padding: 4,
          borderRadius: 3,
          boxShadow: '0 8px 16px rgba(100, 181, 246, 0.3)',
          bgcolor: 'background.paper',
        }}
      >
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 3,
          }}
          noValidate
        >
          <Typography
            variant="h4"
            component="h2"
            textAlign="center"
            mb={2}
            color="primary"
          >
            Contáctanos
          </Typography>

          <TextField
            label="Nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.nombre && errors.nombre}
            helperText={
              touched.nombre && errors.nombre ? 'El nombre es obligatorio' : ''
            }
            required
            fullWidth
          />

          <TextField
            label="Correo electrónico"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.email && errors.email}
            helperText={
              touched.email && errors.email ? 'Ingresa un correo válido' : ''
            }
            required
            fullWidth
          />

          <TextField
            label="Mensaje"
            name="mensaje"
            value={formData.mensaje}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.mensaje && errors.mensaje}
            helperText={
              touched.mensaje && errors.mensaje ? 'El mensaje es obligatorio' : ''
            }
            required
            fullWidth
            multiline
            rows={5}
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            disabled={
              Object.values(errors).some((x) => x === true) ||
              Object.values(touched).some((t) => !t)
            }
            sx={{ mt: 1, borderRadius: 2 }}
          >
            Enviar
          </Button>
        </Box>
      </Paper>

      {/* ✅ Snackbar para notificación de éxito */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity="success"
          variant="filled"
          sx={{ width: '100%' }}
        >
          ¡Formulario enviado correctamente!
        </Alert>
      </Snackbar>
    </>
  );
};

export default Form;
