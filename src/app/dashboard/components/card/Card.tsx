import { Box, Button, Rating, Typography } from "@mui/material";
import React from "react";
import { useNavigate } from "react-router-dom";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

const styles = {
  card: {
    display: "flex",
    gap: "12px",
    transition: "0.5s all linear",
  },
  imgBox: {
    position: "relative",
    overflow: "hidden",
    "&:hover .button": {
      bottom: "16px",
      opacity: 1,
    },
  },
  imgIcon: {
    position: "absolute",
    top: "16px",
    left: "16px",
    width: "67px",
    height: "24px",
    backgroundColor: "white",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: "16px",
    fontFamily: "Poppins",
  },
  contentBox: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  productName: {
    fontSize: "16px",
    fontFamily: "Poppins",
    fontWeight: "bold",
  },
  button: {
    bottom: "-60px",
    position: "absolute",
    width: "230px",
    height: "46px",
    backgroundColor: "black",
    color: "white",
    left: "16px",
    opacity: 0,
    transition: "bottom 0.5s ease, opacity 0.5s ease",
    textTransform: "none",
    borderRadius: "8px",
  },
  rating: {
    "& .MuiRating-iconFilled": {
      color: "black",
    },
    "& .MuiRating-iconHover": {
      color: "black",
    },
  },
  about: {
    display: "-webkit-box",
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    maxWidth: "230px",
    WebkitLineClamp: 4,
    whiteSpace: "normal",
    fontSize: "14px",
    color: "#6C7275",
    fontFamily: "Poppins",
  },
  buttonBox: {
    marginTop: "10px",
    display: "flex",
    flexDirection: "column",
  },
  varButton: {
    height: "46px",
    backgroundColor: "black",
    color: "white",
    opacity: 1,
    borderRadius: "8px",
    textTransform: "none",
  },
  favouriteButton: {
    border: "0.5px solid black",
    color: "black",
    textTransform: "none",
    fontSize: "18px",
    fontFamily: "Poppins",
    fontWeight: "500",
    letterSpacing: "-0.4px",
  },
};
export default function Card({ data, variant = "small", isHomePage }) {
  const navigate = useNavigate();
  const [value, setValue] = React.useState<number | null>(0);

  const handleNavigation = () => {
    if (isHomePage) {
      navigate(`/products`); // Navigate to products page if on home page
    } else {
      navigate(`/products/${data.id}`, { state: { productData: data } });
    }
  };

  return (
    <Box>
      <Box
        sx={{
          ...styles.card,
          flexDirection: variant === "medium" ? "row" : "column",
        }}
      >
        <Box sx={styles.imgBox}>
          {variant === "small" && (
            <Button
              sx={styles.button}
              variant="contained"
              className="button"
              onClick={handleNavigation}
            >
              {isHomePage ? "View All Products" : "View Detail"}
            </Button>
          )}
          <img src={data.img} alt="" />
          <Box sx={styles.imgIcon}>{data.imgIcon}</Box>
        </Box>
        <Box sx={styles.contentBox}>
          <Rating
            size="medium"
            sx={styles.rating}
            value={value}
            onChange={(event, newValue) => {
              setValue(newValue);
            }}
          />
          <Typography sx={{ ...styles.productName, lineHeight: "26px" }}>
            {data.title} <br />
            {data.desc}
          </Typography>
          {(variant === "medium" || variant === "large") && (
            <Typography sx={styles.about}>{data.about}</Typography>
          )}
          <Typography sx={styles.productName}>${data.price}</Typography>
          {(variant === "medium" || variant === "large") && (
            <Box sx={styles.buttonBox}>
              <Button
                sx={styles.varButton}
                variant="contained"
                className="button"
                onClick={handleNavigation}
              >
                View Details
              </Button>
              <Button
                variant="outlined"
                fullWidth
                sx={styles.favouriteButton}
                startIcon={<FavoriteBorderIcon />}
              >
                Wishlist
              </Button>{" "}
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}
