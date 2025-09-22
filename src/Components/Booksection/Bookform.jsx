import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  TextField,
  Container,
  Button,
  Typography,
  MenuItem,
} from "@mui/material";
import { supabase } from "../SupbaseClient";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const Bookform = () => {
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();
  const [services, setServices] = useState([]);

  // Fetch available services from Supabase
  useEffect(() => {
    const fetchServices = async () => {
      const { data, error } = await supabase.from("services").select("*");
      if (error) console.error(error);
      else setServices(data || []);
    };
    fetchServices();
  }, []);

  const onSubmit = async (data) => {
    const loggedInUser = JSON.parse(localStorage.getItem("user"));

    if (!loggedInUser) {
      alert("Please login first to book a service.");
      navigate("/login");
      return;
    }

    try {
      const { error, data: bookingData } = await supabase
        .from("bookings")
        .insert([
          {
            service_id: data.service_id, // required
            name: data.name,
            email: loggedInUser.email,
            phone: data.phone,
            booking_date: data.booking_date,
          },
        ])
        .select()
        .single();

      if (error) throw error;

      alert("Booking Confirmed!");
      reset();
      navigate(`/review/${bookingData.id}`);
    } catch (err) {
      console.error(err);
      alert("Booking failed! Try again.");
    }
  };

  return (
    <Box sx={{ backgroundColor: "#f5fbff", py: 8 }}>
      <Container
        sx={{ backgroundColor: "#ffff", borderRadius: "10px", padding: "20px" }}
      >
        <Grid container spacing={4} justifyContent="center" alignItems="center">
         
          <Grid item xs={12} md={5} size={6}>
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
                sx={{ color: "white", fontWeight: "bold", mb: 3 }}
              >
                Book Service
              </Typography>

              <form onSubmit={handleSubmit(onSubmit)}>
                

                
                <TextField
                  fullWidth
                  label="Your Name"
                  {...register("name", { required: true })}
                  sx={{
                    mb: 2,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                      backgroundColor: "white",
                    },
                  }}
                />

               
                <TextField
                  fullWidth
                  label="Phone Number"
                  {...register("phone", { required: true })}
                  sx={{
                    mb: 2,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                      backgroundColor: "white",
                    },
                  }}
                />

                
                <TextField
                  fullWidth
                  type="date"
                  {...register("booking_date", { required: true })}
                  sx={{
                    mb: 2,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                      backgroundColor: "white",
                    },
                  }}
                  InputLabelProps={{ shrink: true }}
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
                  Book Now
                </Button>
              </form>
            </Box>
          </Grid>

          
          <Grid item xs={12} md={5} textAlign="center" sx={{ position: "relative" }} size={6}>
            <img
              src="/img/mobile-Sgb1lnhD.png"
              alt=""
              style={{ width: "100%", maxWidth: "600px" }}
            />
            <Box sx={{ position: "absolute", top: "100px", right: "0" }}>
              <img
                src="/img/women-D7Kp60KR.png"
                alt="Booking Illustration"
                style={{ width: "100%", maxWidth: "200px" }}
                className="bookfrm-img"
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Bookform;
