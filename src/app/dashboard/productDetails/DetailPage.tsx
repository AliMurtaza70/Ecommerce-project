import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Button,
  Container,
  FormControl,
  IconButton,
  InputBase,
  MenuItem,
  Rating,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import Navbar from "../../../components/navbar/Navbar.tsx";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ReviewBox from "../components/reviewBox/ReviewBox.tsx";
import NewsLetter from "../NewsLetter.tsx";
import Footer from "../Footer.tsx";
import { useCart } from "../../../context/CartContext.tsx";

const styles = {
  top: {
    width: "100%",
    display: "flex",
    height: "calc(100vh - 60px)",
    gap: "60px",
    paddingTop: "20px",
    boxSizing: "border-box",
  },
  container: {
    maxWidth: { lg: "1120px" },
    margin: "auto",
    padding: "0 !important",
    height: "auto",
  },
  imgBox: {
    display: "flex",
    width: "48%",
    height: "100%",
  },
  sideContent: {
    width: "50%",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  sideContentFirst: {
    display: "flex",
    flexDirection: "column",
    paddingBottom: "24px",
    gap: "16px",
  },
  rating: {
    "& .MuiRating-iconFilled": {
      color: "black",
    },
    "& .MuiRating-iconHover": {
      color: "black",
    },
  },
  ratingBox: {
    display: "flex",
    gap: "10px",
  },
  reviewText: {
    fontSize: "14px",
    fontFamily: "Poppins",
  },
  titleText: {
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    fontSize: "36px",
    fontFamily: "Poppins",
  },
  aboutText: {
    fontSize: "16px",
    color: "#6C7275",
    fontFamily: "Poppins",
  },
  priceBox: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
  },
  currentPrice: {
    fontSize: "26px",
    fontFamily: "Poppins",
  },
  oldPrice: {
    fontSize: "20px",
    fontFamily: "Poppins",
    color: "#6C7275",
    textDecoration: "line-through",
  },
  offer: {
    fontSize: "16px",
    fontFamily: "Poppins",
  },
  offerBox: {
    display: "flex",
    gap: "12px",
    flexDirection: "column",
  },
  dateBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  offerTime: {
    width: "60px",
    height: "60px",
    textAlign: "center",
    backgroundColor: "#F3F5F7",
  },
  date: {
    fontSize: "34px",
    fontFamily: "Poppins",
  },
  aboutDate: {
    fontSize: "12px",
    fontFamily: "Poppins",
  },
  boxes: {
    display: "flex",
    gap: "20px",
  },
  measurementsText: {
    fontSize: "16px",
    fontFamily: "Poppins",
    color: "#6C7275",
  },
  size: {
    fontFamily: "Poppins",
    fontSize: "20px",
  },
  counterBox: {
    display: "flex",
    gap: "24px",
    alignItems: "center",
  },
  counter: {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: "8px",
    height: "52px",
  },
  favouriteButton: {
    py: "9.5px",
    borderColor: "black",
    color: "black",
    textTransform: "none",
    fontSize: "18px",
    fontFamily: "Poppins",
    fontWeight: "500",
    letterSpacing: "-0.4px",
  },
  cartButton: {
    backgroundColor: "black",
    color: "white",
    textTransform: "none",
    borderRadius: "8px",
    py: "14px",
  },
  customerReviews: {
    fontSize: "28px",
    letterSpacing: "-0.6px",
    fontFamily: "Poppins",
    fontWeight: "500",
  },
  second: {
    py: "60px",
    display: "flex",
    flexDirection: "column",
  },
  addReviewBox: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  textFieldButton: {
    backgroundColor: "black",
    color: "white",
    width: "176px",
    textTransform: "none",
    py: "10px",
    borderRadius: "20px",
    position: "absolute",
    right: "16px",
    top: "16px",
  },
  reviewHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    paddingTop: "50px",
  },
  formControl: {
    borderRadius: "8px",
    "& .MuiSelect-select": {
      padding: "12px 16px",
    },
  },
  commentBox: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    paddingTop: "40px",
  },
  reviewsToggleButton: {
    minWidth: "auto",
    width: "188px",
    margin: "0 auto",
    border: "1px solid black",
    borderRadius: "50px",
    color: "black",
    textTransform: "none",
    py: "10px",
  },
};

export default function DetailPage() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [productData, setProductData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Loaded by id so a refresh or a shared link still works
    fetch("/data/products.json")
      .then((response) => response.json())
      .then((data) => {
        setProductData(data.products.find((item: any) => String(item.id) === id));
      })
      .catch((error) => console.error("Error loading product:", error))
      .finally(() => setIsLoading(false));
  }, [id]);
  const [value, setValue] = React.useState<number | null>(5);
  const [count, setCount] = useState(1);
  const [sortOption, setSortOption] = useState("Newest");
  const sortOptions = ["Newest", "Oldest", "Most Popular", "Highest Rated"];
  const [showAllReviews, setShowAllReviews] = useState(false);

  const toggleShowAllReviews = () => {
    setShowAllReviews((prev) => !prev);
  };

  const handleChange = (event) => {
    setSortOption(event.target.value);
  };

  const handleIncrement = () => setCount(count + 1);
  const handleDecrement = () => setCount(count > 1 ? count - 1 : 1);
  const dateData = [
    { id: 1, date: "02", about: "Days" },
    { id: 2, date: "12", about: "Hours" },
    { id: 3, date: "45", about: "Minutes" },
    { id: 4, date: "05", about: "Seconds" },
  ];
  if (isLoading) {
    return <Typography>Loading...</Typography>;
  }
  if (!productData) {
    return <Typography>Product not found</Typography>;
  }

  const handleAddToCart = () => {
    addItem({
      id: productData.id,
      title: productData.title,
      price: productData.price,
      img: productData.img,
      quantity: count,
    });
  };

  return (
    <>
      <Navbar />
      <Container sx={styles.container}>
        <Box sx={styles.top}>
          <Box sx={styles.imgBox}>
            <img
              src={productData.img}
              alt={productData.title}
              width="100%"
              height="max-content"
              style={{ objectFit: "cover" }}
            />
          </Box>
          <Box sx={styles.sideContent}>
            <Box sx={styles.sideContentFirst}>
              <Box sx={styles.ratingBox}>
                <Rating
                  size="medium"
                  sx={styles.rating}
                  value={value}
                  onChange={(event, newValue) => {
                    setValue(newValue);
                  }}
                />
                <Typography sx={styles.reviewText}>
                  {productData.responses.length} Reviews
                </Typography>
              </Box>
              <Typography sx={styles.titleText}>{productData.title}</Typography>
              <Typography sx={styles.aboutText}>{productData.about}</Typography>
              <Box sx={styles.priceBox}>
                <Typography sx={styles.currentPrice}>
                  ${productData.price}
                </Typography>
                <Typography sx={styles.oldPrice}>
                  ${productData.oldPrice}
                </Typography>
              </Box>
            </Box>
            <Box sx={styles.offerBox}>
              <Typography sx={styles.offer}>Offer expires in:</Typography>
              <Box sx={styles.boxes}>
                {dateData.map((date) => (
                  <Box sx={styles.dateBox} key={date.id}>
                    <Box sx={styles.offerTime}>
                      <Typography sx={styles.date}>{date.date}</Typography>
                    </Box>
                    <Typography sx={styles.aboutDate}>{date.about}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>
            <Box
              sx={{
                paddingTop: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <Typography sx={styles.measurementsText}>Measurements</Typography>
              <Typography sx={styles.size}>
                {productData.measurements}
              </Typography>
            </Box>
            <Box sx={styles.counterBox}>
              <Box sx={styles.counter}>
                <IconButton onClick={handleDecrement} disabled={count <= 1}>
                  <RemoveIcon />
                </IconButton>
                <InputBase
                  value={count}
                  inputProps={{
                    min: 1,
                    style: { textAlign: "center", width: 40 },
                  }}
                  onChange={(e) => setCount(Number(e.target.value))}
                />
                <IconButton onClick={handleIncrement}>
                  <AddIcon />
                </IconButton>
              </Box>
              <Button
                variant="outlined"
                fullWidth
                sx={styles.favouriteButton}
                startIcon={<FavoriteBorderIcon />}
              >
                Wishlist
              </Button>
            </Box>
            <Button
              variant="contained"
              sx={styles.cartButton}
              onClick={handleAddToCart}
            >
              Add to Cart
            </Button>
          </Box>
        </Box>
        <Box sx={styles.second}>
          <Box sx={styles.addReviewBox}>
            <Typography sx={styles.customerReviews}>
              Customer Reviews
            </Typography>
            <Box sx={styles.ratingBox}>
              <Rating
                size="medium"
                sx={styles.rating}
                value={value}
                onChange={(event, newValue) => {
                  setValue(newValue);
                }}
              />
              <Typography sx={styles.reviewText}>
                {productData.responses.length} Reviews
              </Typography>
            </Box>
            <Box
              sx={{
                position: "relative",
              }}
            >
              <TextField
                fullWidth
                InputProps={{
                  sx: {
                    py: "8px",
                    borderRadius: "16px",
                  },
                }}
              />
              <Button variant="contained" sx={styles.textFieldButton}>
                Write Review
              </Button>
            </Box>
          </Box>
          <Box sx={styles.reviewHeader}>
            <Typography sx={styles.customerReviews}>
              {productData.responses.length} Reviews
            </Typography>
            <Box width="200px">
              <FormControl fullWidth variant="outlined">
                <Select
                  value={sortOption}
                  onChange={handleChange}
                  sx={styles.formControl}
                >
                  {sortOptions.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
          </Box>
          <Box sx={styles.commentBox}>
            {(showAllReviews
              ? productData.responses
              : productData.responses.slice(0, 5)
            ).map((response) => (
              <ReviewBox key={response.userId} response={response} />
            ))}
            {!showAllReviews && productData.responses.length > 5 && (
              <Button
                variant="outlined"
                sx={styles.reviewsToggleButton}
                onClick={toggleShowAllReviews}
              >
                Show All
              </Button>
            )}
            {showAllReviews && (
              <Button
                variant="outlined"
                sx={styles.reviewsToggleButton}
                onClick={toggleShowAllReviews}
              >
                Show Less
              </Button>
            )}
          </Box>
        </Box>
      </Container>
      <NewsLetter />
      <Footer />
    </>
  );
}