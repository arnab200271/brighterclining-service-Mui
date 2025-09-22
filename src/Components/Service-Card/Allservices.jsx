import React, { useEffect, useState } from "react";
import { supabase } from "../SupbaseClient";
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  CardMedia,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const Allservices = () => {
  const [services, setServices] = useState([]);
  const [open, setOpen] = useState(false);
  const [subServices, setSubServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const featchServices = async () => {
      let { data, error } = await supabase.from("services").select("*");
      if (error) console.log("Error ocuard", error);
      else setServices(data);
    };
    featchServices();
  }, []);

  const handleReadMore = async (service) => {
    setSelectedService(service);
    setShowBookingForm(false);
    const { data, error } = await supabase
      .from("subservices")
      .select("*")
      .eq("service_id", service.id);
    if (error) console.log("Error fetching subservices", error);
    else setSubServices(data);
    setOpen(true);
  };

  const BookingForm = ({ selectedService, subServices, onClose }) => {
    const {
      register,
      handleSubmit,
      reset,
      formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
      const loggedInuser = JSON.parse(localStorage.getItem("user"));
      const sub_service_ids = subServices.map((sub) => sub.id);

      const { data:bookingData, error } = await supabase
        .from("bookings")
        .insert([
          {
            service_id: selectedService.id,
            sub_service_ids: JSON.stringify(sub_service_ids),
            name: data.name,
            email: loggedInuser.email,
            phone: data.phone,
            booking_date: data.booking_date,
          },
        ])
        .select()
        .single();

      if (error) {
        alert("Booking failed! Try again.");
        console.error(error);
      } else {
        alert("Booking Confirmed!");
        reset();
        onClose();
         navigate(`/review/${bookingData.id}`)
      }
    };

    return (
      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField
          fullWidth
          label="Your Name"
          margin="normal"
          {...register("name", { required: "Name is required" })}
          error={!!errors.name}
          helperText={errors.name?.message}
        />
        <TextField
          fullWidth
          label="Email"
          margin="normal"
          disabled
          defaultValue={JSON.parse(localStorage.getItem("user"))?.email || ""}
        />
        <TextField
          fullWidth
          label="Phone Number"
          margin="normal"
          {...register("phone", { required: "Phone is required" })}
          error={!!errors.phone}
          helperText={errors.phone?.message}
        />
        <TextField
          fullWidth
          type="date"
          label="Booking Date"
          margin="normal"
          InputLabelProps={{ shrink: true }}
          {...register("booking_date", {
            required: "Booking Date is required",
          })}
          error={!!errors.booking_date}
          helperText={errors.booking_date?.message}
        />
        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{ mt: 3, backgroundColor: "#4CAF50" }}
        >
          Confirm Booking
        </Button>
      </form>
    );
  };

  const handleBookClick = () => {
    const loggedInUser = JSON.parse(localStorage.getItem("user"));
    if (!loggedInUser) {
      localStorage.setItem("redirectAfterLogin", window.location.pathname);
      alert("Please login first to book a service");
      navigate("/login");
    } else {
      setShowBookingForm(true);
    }
  };

  return (
    <Container sx={{ py: 5 }}>
      <Grid
        container
        spacing={3}
        sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        {services.map((service) => (
          <Grid item key={service.id} xs={12} sm={6} md={4}>
            <Card
              sx={{
                borderRadius: "15px",
                boxShadow: 3,
                textAlign: "center",
                p: 2,
              }}
            >
              <CardMedia
                component="img"
                height="180"
                image={service.img}
                alt={service.title}
                style={{ objectFit: "cover" }}
              />
              <CardContent>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  {service.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {service.description}
                </Typography>
              </CardContent>
              <Button
                variant="contained"
                sx={{
                  borderRadius: "10px",
                  padding: "10px 10px",
                  backgroundColor: "#32aaff",
                  color: "whitesmoke",
                  fontWeight: "bold",
                  "&:hover": { backgroundColor: "#2196f3" },
                }}
                onClick={() => handleReadMore(service)}
              >
                Read More
              </Button>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog
        open={open}
        onClose={() => {
          setOpen(false);
          setShowBookingForm(false);
        }}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {selectedService?.title}
          <Button
            onClick={() => setOpen(false)}
            sx={{
              color: "red",
              fontWeight: "bold",
              textTransform: "none",
              fontSize: "14px",
            }}
          >
            ✖
          </Button>
        </DialogTitle>

        <DialogContent>
          {!showBookingForm ? (
            <>
              {subServices.length > 0 ? (
                subServices.map((sub) => (
                  <Card key={sub.id} sx={{ my: 2 }}>
                    <CardMedia
                      component="img"
                      height="150"
                      image={sub.image_url}
                      alt={sub.sub_service_name}
                      style={{ objectFit: "cover" }}
                    />
                    <CardContent>
                      <Typography variant="subtitle1" fontWeight="bold">
                        {sub.sub_service_name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {sub.description}
                      </Typography>
                      <Typography variant="body2" color="text.primary">
                        Charge: ${sub.charge_per_hour}/hr
                      </Typography>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Typography>No subservices found</Typography>
              )}
              <Button
                variant="contained"
                fullWidth
                sx={{
                  mt: 3,
                  borderRadius: "10px",
                  backgroundColor: "#4CAF50",
                  color: "white",
                }}
                onClick={handleBookClick}
              >
                Book Service
              </Button>
            </>
          ) : (
            <BookingForm
              selectedService={selectedService}
              subServices={subServices}
              onClose={() => {
                setOpen(false);
                setShowBookingForm(false);
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </Container>
  );
};

export default Allservices;
