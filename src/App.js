import { Box, Typography } from "@mui/material";

import Header from "./components/Header";
import Banner from "./components/Banner";
import Carousel from "./components/Carousel";
import Form from "./components/Form";
import Text from "./components/Text";
import banner1 from "./assets/banner1.jpg";
import banner2 from "./assets/banner2.jpg";
import banner3 from "./assets/banner3.jpg";
import youtube from "./assets/youtube.png";
import Slider1 from "./components/Slider1";
import Footer from "./components/Footer";
import Youtube from "./components/Youtube";
import DoubleBanner from "./components/DoubleBanner";
import vertical1 from "./assets/vertical1.jpg";
import vertical2 from "./assets/vertical2.jpg";
import "@fontsource/poppins/400.css"; // peso normal
import "@fontsource/poppins/600.css"; // semi-bold
import "@fontsource/poppins/700.css"; // bold

function App() {
  return (
    <>
      <Header />
      <Box sx={{ height: "64px" }} />
      <Box sx={{ mt: 4, textAlign: "center", px: 2 }}>
        <Typography
          variant="h3"
          component="h1"
          color="primary"
          sx={{
            fontWeight: 700,
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          Municipalidad de Cholchol
        </Typography>
      </Box>
      <Banner
        imageSrc={banner1}
        altText="Banner 1"
        href="https://portalweb.insico.cl/Cholchol/Permisos"
      />
      <br />
      <Carousel />
      <Box sx={{ mt: 4 }}>
        <Form />
      </Box>
      <Banner
        imageSrc={banner2}
        altText="Banner 2"
        href="https://drive.google.com/file/d/1NEEAZ_T_WdTQlczh8NvInEhCHJyocs6j/view?usp=drive_link"
      />
      <Banner
        imageSrc={banner3}
        altText="Banner 3"
        href="https://drive.google.com/file/d/1NeBv7SBU8gVhH1tM7bzE0j3O9qCDc1-n/view"
      />
      <Slider1 />
      <br />
      <Text />
      <br />
      <DoubleBanner
  banners={[
    {
      imageSrc: vertical1,
      altText: "Banner vertical 1",
    },
    {
      imageSrc: vertical2,
      altText: "Banner vertical 2",
      href: "https://sigi.ind.cl/actividades/116037",
    },
  ]}
/>
      <Youtube
        imageSrc={youtube}
        altText="Banner institucional"
        href="https://ejemplo.com/tu-link"
      />
      <br />
      <Footer />
    </>
  );
}

export default App;
