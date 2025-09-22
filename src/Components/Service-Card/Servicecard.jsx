import React from "react";
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
} from "@mui/material";
import CleaningServicesIcon from "@mui/icons-material/CleaningServices";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import "../../Css/Style.css";
import { Link } from "react-router-dom";
const services = [
  {
    id: 1,
    title: "Floor Cleaning",
    description: "Phasellus venenatis porta rhoncus. Integer et viverra felis.",
    icon: <CleaningServicesIcon sx={{ fontSize: "50px", color: "#2196f3" }} />,
  },
  {
    id: 2,
    title: "Gutter Cleaning",
    description: "Phasellus venenatis porta rhoncus. Integer et viverra felis.",
    icon: <HomeWorkIcon sx={{ fontSize: 50, color: "#2196f3" }} />,
  },
];
const Servicecard = () => {
  return (
    <div style={{ backgroundColor: "#f5fbff" }}>
      <Container
        sx={{
          py: 8,
          pt: 5,
          backgroundColor: "#ffffffff",
          borderRadius: "10px",
        }}
      >
        {/* Section Heading */}
        <Typography variant="h6" color="primary" gutterBottom>
          Services
        </Typography>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Why Will You Choose our Services?
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 4, maxWidth: "600px" }}
        >
          We provide reliable, professional cleaning with eco-friendly products,
          trained staff, and customized plans for spotless results.
        </Typography>
        <Link to='/service'>
          <Button
            sx={{
              mb: 6,
              borderRadius: "10px",
              padding: "18px",
              backgroundColor: "#042338",
              color: "white",
            }}
          >
            All Services
          </Button>
        </Link>
        {/* Cards Section */}
        <Grid container spacing={4}>
          {services.map((service) => (
            <Grid item key={service.id} xs={12} sm={6} md={4} size={6}>
              <Card
                sx={{
                  p: 2,
                  borderRadius: "20px",
                  boxShadow: 3,
                  textAlign: "center",
                  height: "100%",
                }}
              >
                <CardContent className="get-dservice-card">
                  <div style={{ marginBottom: "16px" }}>{service.icon}</div>
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    gutterBottom
                    sx={{ mb: 3 }}
                  >
                    {service.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    gutterBottom
                    sx={{ mb: 3 }}
                  >
                    {service.description}
                  </Typography>
                  <Link to='/service'>
                  <Button
                    sx={{
                      backgroundColor: "#e2f2fcff",
                      mb: 3,
                      padding: "15px",
                      color: "#2196f3",
                      fontWeight: "bold",
                      "&:hover": {
                        backgroundColor: "#2196f3",
                        color: "white",
                      },
                    }}
                  >
                    View Service
                  </Button>
                  </Link>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </div>
  );
};

export default Servicecard;
