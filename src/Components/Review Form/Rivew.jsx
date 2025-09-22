import React from "react";
import {
  Box,
  Grid,
  TextField,
  Container,
  Button,
  Typography,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { supabase } from "../SupbaseClient";
import { useParams } from "react-router-dom";

const Review = ({ serviceId }) => {
    let {bookingId} = useParams()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const loggedInUser = JSON.parse(localStorage.getItem("user"));
    if (!loggedInUser) {
      alert("Please login to submit a review.");
      return;
    }

    const { error } = await supabase.from("reviews").insert([
      {
        customer_name: loggedInUser.name,
        email: loggedInUser.email,
        rating: data.rating,
        review_text: data.review_text,
        service_id: serviceId, 
        created_at: new Date(),
      },
    ]);

    if (error) {
      alert("Failed to submit review. Try again.");
      console.error(error);
    } else {
      alert("Review submitted successfully!");
      reset();
    }
  };

  return (
    <Box sx={{ backgroundColor: "#f5fbff", py: 8 }}>
      <Container
        sx={{
          backgroundColor: "#ffff",
          borderRadius: "10px",
          padding: "20px",
        }}
      >
        <Grid container spacing={4} justifyContent="center" alignItems="center">
          
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                backgroundColor: "#0c2646",
                p: 4,
                borderRadius: "20px",
                boxShadow: "0px 4px 20px rgba(0,0,0,0.1)",
              }}
            >
              <Typography
                variant="h5"
                sx={{ color: "white", fontWeight: "bold", mb: 3,textAlign:"center" }}
              >
                Submit Your Review
              </Typography>

              <form onSubmit={handleSubmit(onSubmit)}>
                
                <TextField
                  fullWidth
                  type="number"
                  label="Rating (1-5)"
                  variant="outlined"
                  inputProps={{ min: 1, max: 5 }}
                  sx={{
                    mb: 2,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                      backgroundColor: "white",
                    },
                  }}
                  {...register("rating", {
                    required: "Rating is required",
                    min: { value: 1, message: "Minimum rating is 1" },
                    max: { value: 5, message: "Maximum rating is 5" },
                  })}
                  error={!!errors.rating}
                  helperText={errors.rating?.message}
                />

                
                <TextField
                  fullWidth
                  label="Write your review"
                  multiline
                  rows={4}
                  variant="outlined"
                  sx={{
                    mb: 2,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                      backgroundColor: "white",
                    },
                  }}
                  {...register("review_text", {
                    required: "Review text is required",
                  })}
                  error={!!errors.review_text}
                  helperText={errors.review_text?.message}
                />

                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  sx={{
                    borderRadius: "10px",
                    fontWeight: "bold",
                    backgroundColor: "#32aaff",
                    py: 1.5,
                  }}
                >
                  Submit Review
                </Button>
              </form>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Review;
