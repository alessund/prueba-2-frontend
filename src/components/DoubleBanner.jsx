import React from "react";
import { Box } from "@mui/material";

const DoubleBanner = ({ banners }) => {
  return (
    <Box
      sx={{
        width: "90%",
        maxWidth: 1100,
        margin: "80px auto 40px auto",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        gap: 3,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {banners.map((banner, index) => (
        <a
          key={index}
          href={banner.href}
          target="_blank"
          rel="noopener noreferrer"
          style={{ flex: 1, textDecoration: "none" }}
        >
          <Box
            sx={{
              width: "100%",
              borderRadius: 2,
              overflow: "hidden",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
              backgroundColor: "#000", // Fondo oscuro
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              cursor: "pointer",
            }}
          >
            <img
              src={banner.imageSrc}
              alt={banner.altText || `Banner ${index + 1}`}
              style={{
                width: "100%",
                height: "auto",
                objectFit: "contain",
                display: "block",
              }}
            />
          </Box>
        </a>
      ))}
    </Box>
  );
};

export default DoubleBanner;