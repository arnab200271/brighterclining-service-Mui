import React from "react";
import CssBaseline from "@mui/material/CssBaseline";

import "@fontsource/quicksand"; // Default weight 400
import "@fontsource/quicksand/500.css"; // Optional: specific weight
import "@fontsource/quicksand/700.css";

import {
  Container,
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
} from "@mui/material";
import "../Css/Style.css";
import Bookform from "./Booksection/Bookform";
import Servicecard from "./Service-Card/Servicecard";
import Testimonial from "./Testimonial/Testimonial";
import Newscard from "./NewsCard/Newscard";
import Aboutus from "./Aboutus/Aboutus";
import { Link } from "react-router-dom";
///Banner Image
const bannerimg = "img/banner-CckERI4M.png";
const bannershpe = "img/banner-shape-1.png";
const steps = [
  {
    number: "01",
    title: "Book Service",
    desc: "It is a long established fact that a reader will be distracted by the readable content of.",
  },
  {
    number: "02",
    title: "Cleaning Process",
    desc: "It is a long established fact that a reader will be distracted by the readable content of.",
  },
  {
    number: "03",
    title: "Payment",
    desc: "It is a long established fact that a reader will be distracted by the readable content of.",
  },
];
const Home = () => {
  return (
    <div>
      <Box className="banner-main">
        <Box className="bubel-1">
          <img src="img/bulbule-1.png" alt="" />
        </Box>
        <Container maxWidth="lg">
          <Grid
            container
            spacing={2}
            alignItems="center"
            sx={{
              p: "5",
            }}
          >
            <Grid item size={6}>
              <Box
                className="banner-left"
                sx={{
                  width: "100%",
                }}
              >
                <Box className="banner-top-para">
                  <Typography
                    variant="body1"
                    sx={{
                      backgroundColor: "#fee74a",
                      borderRadius: "10px",
                      color: "black",
                      p: 2,
                      fontFamily: "Quicksand, sans-serif",
                      fontWeight: "500",
                      textAlign: "center",
                      width: "291px",
                      marginBottom: "10px",
                    }}
                  >
                    We Provide All Cleaning Solution
                  </Typography>
                </Box>
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: "66px",
                    fontFamily: "Quicksand, sans-serif",
                    fontWeight: "500",
                    color: "white",
                  }}
                >
                  A Cleaner Home, A Brighter Day
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: "18px",
                    fontFamily: "Quicksand, sans-serif",
                    fontWeight: "300",
                    color: "white",
                    marginTop: "10px",
                  }}
                >
                  Transform your space with our experienced cleaning crew. Enjoy
                  eco-friendly, budget-friendly services tailored just for you!
                </Typography>
                <Link to= '/about'>
                <Button
                  sx={{
                    borderRadius: "10px",
                    padding: "15px 15px",
                    marginTop: "10px",
                    backgroundColor: "#32aaff",
                    color: "whitesmoke",
                    fontWeight: "bold",
                    cursor:"pointer",
                    zIndex:"1"
                  }}
                >
                  About Us
                </Button>
                </Link>
              </Box>
            </Grid>
            <Grid item size={6}>
              <img
                src={bannerimg}
                alt="...Loading banner img"
                className="banner-main-img"
              />
            </Grid>
          </Grid>
        </Container>
        <Box className="banner-shape">
          <img src={bannershpe} alt="" />
        </Box>
      </Box>
      {/* <====About Us====> */}
      <Aboutus/>
      {/* <=====Sevice Card=====> */}
      <Box
        className="services-card"
        sx={{ position: "relative", background: "#f6fbff" }}
      >
        <Container
          sx={{
            padding: "50px 0 50px",
          }}
        >
          <Box>
            <Typography
              variant="body1"
              component="p"
              sx={{
                color: "#32aaff",
                textAlign: "center",
                fontFamily: "Quicksand, sans-serif",
                fontWeight: "bold",
                fontSize: "22px",
              }}
            >
              Working Process
            </Typography>
            <Typography
              variant="h3"
              component="h3"
              sx={{
                color: "#141414ff",
                textAlign: "center",
                fontFamily: "Quicksand, sans-serif",
                fontWeight: "bold",
              }}
            >
              How we Works?
            </Typography>
          </Box>

          <Box sx={{ textAlign: "center", py: 6 }}>
            <Grid container spacing={3} justifyContent="center">
              {steps.map((step, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Card
                    sx={{
                      borderRadius: 4,
                      textAlign: "center",
                      p: 3,
                      background: index === 1 ? "#2196f3" : "#fff",
                      color: index === 1 ? "#fff" : "#000",
                      boxShadow: 3,
                      transition: "0.3s",
                      "&:hover": {
                        transform: "translateY(-8px)",
                        boxShadow: 6,
                      },
                    }}
                  >
                    <CardContent>
                      <Typography
                        variant="h3"
                        fontWeight="bold"
                        className="service-card-num"
                        
                      >
                        {step.number}
                      </Typography>
                      <Typography variant="h6" fontWeight="bold" gutterBottom>
                        {step.title}
                      </Typography>
                      <Typography variant="body2" gutterBottom>
                        {step.desc}
                      </Typography>
                      <Link to='/service'>
                      <Button
                       
                        sx={{
                          mt: 2,
                          borderRadius: 2,
                          px: 3,
                          color:"#028dffff",
                          padding:"15px 20px",
                          fontWeight:"bold",
                          backgroundColor:"#e5f4ff",
                          color: index === 1 ? "#000000ff" : "#2196f3",
                          borderColor: index === 1 ? "#fff" : "#2196f3",
                          "&:hover": {
                            background: index === 1 ? "#ffffffff" : "#2196f3",
                            color: index === 1 ? "#2196f3" : "#fff",
                          },
                        }}
                      >
                        View More →
                      </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
          {/* <=====Sevice Card=====>*/}
        </Container>
      </Box>
      {/* <====BookService Section=====> */}
       <Bookform/>
      {/* <====BookService Section=====> */}
      {/* <====ServicesCard=====> */}
       <Servicecard/>
      {/* <====ServicesCard=====> */}
      {/* <======Testimonial=======> */}
      <Testimonial/>
      {/* <======Testimonial=======> */}
      {/* <======BlogPost======> */}
      <Newscard/>
      {/* <======BlogPost======> */}
    </div>
  );
};

export default Home;
