import React, { useEffect, useState } from "react";
import { supabase } from "../SupbaseClient";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  CardMedia,
  TextField,
  Box,
} from "@mui/material";

const AdminPanel = () => {
  const [bookings, setBookings] = useState([]);

  const loggedInUser = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!loggedInUser || loggedInUser.role !== "admin") {
      alert("Access denied. Only admin can view this page.");
      window.location.href = "/";
      return;
    }
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    const { data, error } = await supabase
      .from("bookings")
      .select("*, reviews(*)")
      .order("booking_date", { ascending: false });
    if (error) console.error("Error fetching bookings:", error);
    else setBookings(data || []);
  };

  const handleRemoveBooking = async (id) => {
    const { error } = await supabase.from("bookings").delete().eq("id", id);

    if (error) {
      console.error("Error deleting booking:", error.message);
      alert("Could not delete booking");
    } else {
      setBookings((prev) => prev.filter((b) => b.id !== id));
    }
  };

  return (
    <div style={{ backgroundColor: "#0a2524" }}>
      <Container sx={{ py: 5 }}>
        <Typography
          variant="h4"
          gutterBottom
          sx={{ color: "white", textAlign: "center", marginTop: "20px" }}
        >
          Admin Panel
        </Typography>

       
        <Typography
          variant="h5"
          sx={{ mt: 4, mb: 2, color: "white", textAlign: "center" }}
        >
          All Bookings
        </Typography>
        <Grid
          container
          spacing={3}
          sx={{
            border: "2px solid white",
            padding: "40px",
            borderRadius: "10px",
          }}
        >
          {bookings.length === 0 && <Typography>No bookings found.</Typography>}
          {bookings.map((b) => (
            <Grid item xs={12} md={6} key={b.id} size={4}>
              <Card sx={{ p: 2 }}>
                <Typography>
                  <b>User:</b> {b.name} ({b.email})
                </Typography>
                <Typography>
                  <b>Service ID:</b> {b.service_id}
                </Typography>
                <Typography>
                  <b>Booking Date:</b> {b.booking_date}
                </Typography>

                {b.reviews && b.reviews.length > 0 && (
                  <div style={{ marginTop: "10px" }}>
                    <Typography variant="subtitle1">
                      <b>Reviews:</b>
                    </Typography>
                    {b.reviews.map((r) => (
                      <Card
                        key={r.id}
                        sx={{ p: 1, my: 1, backgroundColor: "#f5f5f5" }}
                      >
                        <Typography>
                          <b>{r.customer_name}:</b> {r.review_text} ({r.rating}
                          /5)
                        </Typography>
                      </Card>
                    ))}
                  </div>
                )}

                <Button
                  variant="contained"
                  color="error"
                  sx={{ mt: 2, color: "white" }}
                  onClick={() => handleRemoveBooking(b.id)}
                >
                  Remove Booking
                </Button>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </div>
  );
};

export default AdminPanel;
