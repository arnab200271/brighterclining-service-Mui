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
import Aboutus from './Aboutus';
import AboutusCard from './AboutusCard';
import TeamCards from './TeamCards';
import Testimonial from '../Testimonial/Testimonial';
const bannerimg = "img/banner-CckERI4M.png";
const bannershpe = "img/banner-shape-1.png";
const Aboutmain = () => {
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
                  About Us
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
                 Home <span></span> About Us
                </Button>
              </Box>
            </Grid>
            </Grid>
        </Container>
        <Box className="banner-shape">
          <img src={bannershpe} alt="" />
        </Box>
      </Box>
      {/* <======About Second Section======> */}
         <Aboutus/>
      {/* <======About Second Section======> */}
      {/* <=======Abou us Card Section=======> */}
        <AboutusCard/>
       {/* <=======Abou us Card Section=======> */}
       {/* <======Teams Card=======> */}
       <TeamCards/>
       {/* <======Teams Card=======> */}
       {/* <======TestiMonial========> */}
        <Testimonial/>
        {/* <======TestiMonial========> */}
    </div>
  )
}

export default Aboutmain
