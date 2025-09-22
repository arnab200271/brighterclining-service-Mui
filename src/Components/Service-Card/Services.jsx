import React from 'react'
import {
  Container,
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
} from "@mui/material";
import Allservices from './Allservices';
import AboutusCard from '../Aboutus/AboutusCard';
import Testimonial from '../Testimonial/Testimonial';

const bannershpe = "img/banner-shape-1.png";
const Services = () => {
  return (
    <div>
       <Box className="banner-main" sx={{height:"100vh"}}>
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
            <Grid item size={12}>
              <Box
                className="banner-left"
                sx={{
                  width: "100%",
                  textAlign:"center"
                }}
              >
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: "70px",
                    fontFamily: "Quicksand, sans-serif",
                    fontWeight: "500",
                    color: "white",
                    textAlign:"center",
                    color: "#ffffffff",
                  }}
                >
                  Services
                </Typography>
                
                <Button
                  sx={{
                    borderRadius: "10px",
                    padding: "15px 15px",
                    marginTop: "10px",
                    backgroundColor: "#fcf013ff",
                    color: "black",
                    fontWeight: "bold",
                    
                  }}
                >
                 Home <span></span> services
                </Button>
              </Box>
            </Grid>
            </Grid>
        </Container>
        <Box className="banner-shape">
          <img src={bannershpe} alt="" />
        </Box>
      </Box>
      {/* <=====All Services======> */}
      <Allservices/>
       {/* <=====All Services======> */}
       {/* <====Aboutus Crad for detalis =====> */}
        <AboutusCard/>
       {/* <====Aboutus Crad for detalis =====> */}
       {/* <===========TestiMonial==========> */}
       <Testimonial/>
          {/* <===========TestiMonial==========> */}
    </div>
  )
}

export default Services
