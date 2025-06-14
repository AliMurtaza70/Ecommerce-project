import { Box, Rating, Typography } from "@mui/material";
import React from "react";

const styles = {
  main: {
    display: "flex",
    gap: "40px",
    width: "100%",
    paddingBottom: "24px",
    borderBottom: "1px solid #E8ECEF",
  },
  aboutBox: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  userName: {
    fontSize: "20px",
    fontWeight: "500",
    fontFamily: "Poppins",
  },
  rating: {
    "& .MuiRating-iconFilled": {
      color: "black",
    },
    "& .MuiRating-iconHover": {
      color: "black",
    },
  },
  commentText: {
    color: "#353945",
    fontSize: "16px",
    fontFamily: "Poppins",
  },
  optionBox: {
    paddingTop: "8px",
    display: "flex",
    gap: "16px",
  },
  optionText: {
    fontWeight: "500",
    fontSize: "14px",
    fontFamily: "Poppins",
  },
};
export default function ReviewBox({ response }) {
  return (
    <Box sx={styles.main}>
      <Box>
        <img src={response.userProfileImg} />
      </Box>
      <Box sx={styles.aboutBox}>
        <Typography sx={styles.userName}>{response.userName}</Typography>
        <Rating
          size="medium"
          sx={styles.rating}
          value={response.rating}
          readOnly
        />
        <Typography sx={styles.commentText}>{response.comment}</Typography>
        <Box sx={styles.optionBox}>
          <Typography sx={styles.optionText}>Like</Typography>
          <Typography sx={styles.optionText}>Reply</Typography>
        </Box>
      </Box>
    </Box>
  );
}
