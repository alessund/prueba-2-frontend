import React, { useState, useEffect, useRef } from "react";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

import carousel1 from "../assets/carousel1.jpg";
import carousel2 from "../assets/carousel2.jpg";

const images = [
  { src: carousel1, alt: "Imagen 1" },
  { src: carousel2, alt: "Imagen 2" },
];

const Carousel = () => {
  const [containerHeight, setContainerHeight] = useState(0);
  const imgRef = useRef(null);

  // Ajustar la altura del contenedor según la altura natural de la imagen actual
  const handleImageLoad = () => {
    if (imgRef.current) {
      setContainerHeight(imgRef.current.naturalHeight * (imgRef.current.clientWidth / imgRef.current.naturalWidth));
    }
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
    <div style={{ width: "70%", maxWidth: 1000, margin: "40px auto" }}>
      <Slider {...settings}>
        {images.map((img, index) => (
          <div key={index} style={{ height: containerHeight || "auto" }}>
            <img
              ref={index === 0 ? imgRef : null} // referencia solo en la primera imagen para calcular alto
              src={img.src}
              alt={img.alt}
              onLoad={handleImageLoad}
              style={{
                width: "100%",
                height: "auto",
                objectFit: "contain",
                display: "block",
                margin: "0 auto",
              }}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Carousel;
