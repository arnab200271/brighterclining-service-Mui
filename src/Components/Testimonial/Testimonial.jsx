import React from 'react'
/* slick-carousel default styles */
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { Container, Box, Typography, Avatar, IconButton,Grid } from "@mui/material";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import "@fontsource/quicksand"; // Default weight 400
import "@fontsource/quicksand/500.css"; // Optional: specific weight
import "@fontsource/quicksand/700.css";
import "../../Css/Style.css"
const testimonials = [
  {
    id: 1,
    name: "Ryan Wilson",
    role: "CLIENT",
    feedback:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida.",

    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    id: 2,
    name: "Sophia Johnson",
    role: "CLIENT",
    feedback:
      "Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisisQuis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis",
    avatar: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    id: 3,
    name: "David Smith",
    role: "CLIENT",
    feedback:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisisQuis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis",
    avatar: "https://randomuser.me/api/portraits/men/3.jpg",
  },
];
const Testimonial = () => {
    let sliderRef = React.useRef(null);

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
  };

  return (
    <div>
      <Container sx={{ py: 10 }}>
                     
        <Typography variant='h3' component="h3" sx={{textAlign:"center", maxWidth:"500px", margin:"auto", marginBottom:"10px", fontFamily: "Quicksand, sans-serif"}}>
             We are Very Happy for
             Client’s Reviews.
        </Typography>
        <Grid container sx={{display:"flex",justifyContent:"space-around",alignItems:"center"}}>
        <Grid size={6}>
             <Slider ref={sliderRef} {...settings} className='testimonial-slider'>
        {testimonials.map((t) => (
          <Box
            key={t.id}
            sx={{
              display: "flex",
               borderRadius:4,
              backgroundColor:"black",
              alignItems: "center",
              flexDirection: { xs: "column", md: "row" },
             
              textAlign: { xs: "center", md: "left" },
            }}
          >
          
            {/* Right Side (Feedback Box) */}
            <Box
              sx={{
                flex: 1,
                backgroundColor: "#0a2540",
                color: "white",
                p: 4,
                borderRadius: 4,
                position: "relative",
                height:"400px",
                justifyContent:"center",
                alignItems:"center"
                
              }}
            >
              <FormatQuoteIcon
                sx={{
                  fontSize: 60,
                  color: "yellow",
                  position: "absolute",
                  top: -5,
                  left: 20,
                }}
              />
              <Typography variant="body1" sx={{ mb: 3,  marginTop:"60px"}}>
                {t.feedback}
              </Typography>
              <Typography variant="h6" fontWeight="bold">
                {t.name}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.7 }}>
                {t.role}
              </Typography>
              <FormatQuoteIcon
                sx={{
                  fontSize: 60,
                  color: "gray",
                  position: "absolute",
                  bottom: -10,
                  right: 20,
                }}
              />
            </Box>
          </Box>
        ))}
      </Slider>
        </Grid>
         <Grid size={6}  sx={{position:"relative", textAlign:"center"}}>
            <Box className='t-box1'>
                <img src="/img/pic1-fBHnfbLb.jpg" alt="" />
            </Box>
            <Box className='t-box2'>
                <img src="/img/pic1-fcOUDneU.jpg" alt="" />
            </Box>
            <Box className='t-box3'>
                <img src="/img/pic3-CieF7FRz.jpg" alt="" />
            </Box>
            <Box className='t-box4'>
                <img src="/img/pic4-BwfMMCTD.jpg" alt="" />
            </Box>
            <img src="/img/shape-v0o1CuEK.png" alt="" />
         </Grid>
     

      {/* Navigation Buttons */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 2,
          mt: 4,
        }}
      >
        <IconButton
          sx={{ background: "#2196f3", color: "white" }}
          onClick={() => sliderRef.current.slickPrev()}
        >
          <ArrowBackIosNewIcon />
        </IconButton>
        <IconButton
          sx={{ background: "#2196f3", color: "white" }}
          onClick={() => sliderRef.current.slickNext()}
        >
          <ArrowForwardIosIcon />
        </IconButton>
      </Box>
      </Grid>
    </Container>
    </div>
  )
}

export default Testimonial
