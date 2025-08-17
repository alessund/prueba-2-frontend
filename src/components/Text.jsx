import React from "react";
import { Box, Typography, Paper } from "@mui/material";

const Text = () => {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        width: "100%",
        maxWidth: 1200,
        mx: "auto",
        mt: 6,
        mb: 6,
        boxSizing: "border-box",
        px: 2,
      }}
    >
      <Box
        sx={{
          display: "flex",
          width: "100%",
          gap: "5%",
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        {/* Caja 1 */}
        <Paper
          elevation={3}
          sx={{
            flex: 1,
            p: 3,
            minHeight: 200,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            bgcolor: "background.paper",
            textAlign: "center",
            borderBottom: "none",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            wordBreak: "break-word",
            overflowWrap: "break-word",
          }}
        >
          <Typography variant="h6" color="primary" sx={{ fontWeight: "bold", mb: 2 }}>
            Apoyo municipal, 100 jóvenes de Cholchol son beneficiados con becas para sus estudios superiores
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ textAlign: "justify" }}>
            El Municipio de Cholchol, liderado por el alcalde Álvaro Labraña junto al Concejo municipal,
            a través de su Programa de Becas Municipales, benefició este año 2025 a 100 estudiantes de educación
            superior, reafirmando su compromiso con el acceso equitativo a la educación y el apoyo al desarrollo académico
            de jóvenes de la comuna. Esta iniciativa busca aliviar la carga económica de las familias y fomentar la continuidad
            de estudios en instituciones técnico-profesionales y universitarias.
          </Typography>
        </Paper>

        {/* Caja 2 */}
        <Paper
          elevation={3}
          sx={{
            flex: 1,
            p: 3,
            minHeight: 200,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            bgcolor: "background.paper",
            textAlign: "center",
            borderBottom: "none",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            wordBreak: "break-word",
            overflowWrap: "break-word",
          }}
        >
          <Typography variant="h6" color="primary" sx={{ fontWeight: "bold", mb: 2 }}>
            Municipio reconoce a dirigentes sociales que lucharon para que CholChol sea Comuna
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ textAlign: "justify" }}>
            Por primera vez en la historia de la comuna el municipio, liderado por el alcalde, Álvaro Labraña, rindió homenaje a los vecinos que trabajaron
            durante años para lograr que Cholchol fuera un territorio autónomo y se independizara de Nueva Imperial en el año 2004.
            En una emotiva ceremonia el municipio de Cholchol, encabezado por el alcalde, Álvaro Labraña, rindió homenaje a los vecinos y dirigentes sociales,
            que, con su compromiso y esfuerzo, formaron parte fundamental del proceso que permitió la creación de la comuna hace más de dos décadas.
            El significativo evento que se llevó a cabo en dependencias del edificio municipal reunió a diversas autoridades, entre ellas, los senadores,
            José García Ruminot y Jaime Quintana, la directora del Fosis, Tamara Torres, los concejales, Bernardita Viscarra, Ismel Cayul, Andrés Navarrete
            y Gonzalo Troppa, además de los representantes de organizaciones sociales y vecinos, quienes reconocieron, el legado de aquellos líderes que formaron
            parte del Comité “Pro-Restitución de la Comuna de Cholchol” quienes lucharon por la autonomía administrativa de la zona.
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
};

export default Text;

