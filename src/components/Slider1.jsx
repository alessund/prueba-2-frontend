import React, { useState, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { Box, Modal } from "@mui/material";

import carousel3 from "../assets/carousel3.jpeg";
import carousel4 from "../assets/carousel4.jpeg";
import carousel5 from "../assets/carousel5.jpeg";
import carousel6 from "../assets/carousel6.jpeg";
import carousel7 from "../assets/carousel7.jpeg";
import carousel8 from "../assets/carousel8.jpeg";

const images = [
  { src: carousel3, alt: "Imagen 3" },
  { src: carousel4, alt: "Imagen 4" },
  { src: carousel5, alt: "Imagen 5" },
  { src: carousel6, alt: "Imagen 6" },
  { src: carousel7, alt: "Imagen 7" },
  { src: carousel8, alt: "Imagen 8" },
];

const Slider1 = () => {
  const [containerHeight, setContainerHeight] = useState(0);
  const [openModal, setOpenModal] = useState(false);
  const [selectedImg, setSelectedImg] = useState(null);
  const imgRef = useRef(null);

  const handleImageLoad = () => {
    if (imgRef.current) {
      setContainerHeight(
        imgRef.current.naturalHeight * (imgRef.current.clientWidth / imgRef.current.naturalWidth)
      );
    }
  };

  const handleOpenModal = (img) => {
    setSelectedImg(img);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedImg(null);
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <>
      <div style={{ width: "70%", maxWidth: 1000, margin: "40px auto" }}>
        <Slider {...settings}>
          {images.map((img, index) => (
            <div key={index} style={{ height: containerHeight || "auto" }}>
              <img
                ref={index === 0 ? imgRef : null} // referencia solo en la primera imagen para calcular alto
                src={img.src}
                alt={img.alt}
                onLoad={handleImageLoad}
                onClick={() => handleOpenModal(img)}
                style={{
                  width: "100%",
                  height: "auto",
                  objectFit: "contain",
                  display: "block",
                  margin: "0 auto",
                  cursor: "pointer", // para que se note que se puede clickear
                }}
              />
            </div>
          ))}
        </Slider>
      </div>

      {/* Modal para mostrar imagen ampliada */}
      <Modal
        open={openModal}
        onClose={handleCloseModal}
        closeAfterTransition
        BackdropProps={{ style: { backgroundColor: "rgba(0, 0, 0, 0.8)" } }}
      >
        <Box
          onClick={handleCloseModal}
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
            outline: "none",
            cursor: "pointer",
          }}
        >
          {selectedImg && (
            <img
              src={selectedImg.src}
              alt={selectedImg.alt}
              style={{
                maxWidth: "90%",
                maxHeight: "90%",
                borderRadius: 8,
                boxShadow: "0 0 20px rgba(0,0,0,0.5)",
              }}
            />
          )}
        </Box>
      </Modal>
    </>
  );
};

export default Slider1;
