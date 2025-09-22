import React from "react";
import { Box, Container, Grid, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
const Aboutus = () => {
  return (
    <div>
      <Box
        className="about-home"
        sx={{ position: "relative", background: "#f6fbff" }}
      >
        {" "}
        <Container maxWidth={false} sx={{ position: "relative" }}>
          {" "}
          <Grid
            container
            spacing={3}
            justifyContent="space-between"
            sx={{ p: "5" }}
          >
            {" "}
            <Grid item size={7}>
              {" "}
              <Grid
                container
                spacing={2}
                sx={{ p: "5" }}
                alignItems="center"
                justifyContent="center"
              >
                {" "}
                <Grid item size={6} textAlign="center">
                  {" "}
                  <img
                    src="img/about-pic-1.jpg"
                    alt=""
                    className="about-img-1"
                  />{" "}
                </Grid>{" "}
                <Grid item size={6}>
                  {" "}
                  <img
                    src="img/about-pic-2.jpg"
                    alt=""
                    className="about-img-2"
                  />{" "}
                </Grid>{" "}
              </Grid>{" "}
              <Grid container spacing={2} sx={{ p: "5", marginTop: "15px" }}>
                {" "}
                <Grid item size={5} textAlign="center">
                  {" "}
                  <img
                    src="img/about-pic-3.jpg"
                    alt=""
                    className="about-img-3"
                  />{" "}
                </Grid>{" "}
                <Grid item size={7}>
                  {" "}
                  <Box className="exp-box">
                    {" "}
                    <Typography
                      component="span"
                      sx={{
                        fontSize: "102px",
                        fontWeight: "bold",
                        fontFamily: "Quicksand, sans-serif",
                      }}
                    >
                      20
                    </Typography>
                    <br />
                    <Typography
                      component="span"
                      sx={{
                        fontSize: "22px",
                        fontWeight: "bold",
                        fontFamily: "Quicksand, sans-serif",
                      }}
                    >
                      Year Experience
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Grid>
            <Grid item size={5}>
              <Box>
                <Typography
                  component="body1"
                  sx={{
                    fontSize: "20px",
                    fontWeight: "bold",
                    fontFamily: "Quicksand, sans-serif",
                    color: "#32aaff",
                  }}
                >
                  {" "}
                  About Us
                </Typography>{" "}
                <Typography
                  component="h3"
                  sx={{
                    fontSize: "40px",
                    fontWeight: "bold",
                    fontFamily: "Quicksand, sans-serif",
                    lineHeight: "1.2em",
                    marginBottom: "10px",
                  }}
                >
                  {" "}
                  Our Journey to a Cleaner Tomorrow{" "}
                </Typography>{" "}
                <Typography
                  component="body1"
                  mt={4}
                  sx={{
                    fontSize: "14px",
                    fontWeight: "bold",
                    fontFamily: "Quicksand, sans-serif",
                    color: "#616060ff",
                  }}
                >
                  {" "}
                  Relax in a spotless space thanks to our expert team. Our
                  services are cost-effective, green, and customized for your
                  lifestyle.{" "}
                </Typography>{" "}
              </Box>{" "}
              <Box>
                {" "}
                <Grid Container mt={3}>
                  {" "}
                  <Grid
                    item
                    size={6}
                    sx={{
                      display: "flex",
                      alignContent: "center",
                      width: "100%",
                      padding: "10px",
                      gap: "10px",
                    }}
                  >
                    {" "}
                    <Box
                      sx={{
                        display: "flex",
                        alignContent: "center",
                        border: "1px solid #bdd3e3",
                        borderRadius: "10px",
                        padding: "8px",
                        width: "255px",
                      }}
                    >
                      {" "}
                      <img
                        src="img/team.svg"
                        alt=""
                        className="about-svg-img"
                      />{" "}
                      <Typography
                        component="body1"
                        sx={{ marginTop: "15px", marginLeft: "8px" }}
                      >
                        {" "}
                        Professional Team{" "}
                      </Typography>{" "}
                    </Box>{" "}
                    <Box>
                      {" "}
                      <Box
                        sx={{
                          display: "flex",
                          alignContent: "center",
                          border: "1px solid #bdd3e3",
                          borderRadius: "10px",
                          padding: "8px",
                          width: "255px",
                        }}
                      >
                        {" "}
                        <img
                          src="img/service.svg"
                          alt=""
                          className="about-svg-img"
                        />{" "}
                        <Typography
                          component="body1"
                          sx={{ marginTop: "15px", marginLeft: "8px" }}
                        >
                          {" "}
                          On Time Service{" "}
                        </Typography>{" "}
                      </Box>{" "}
                    </Box>{" "}
                  </Grid>{" "}
                  <Grid
                    item
                    size={6}
                    sx={{
                      display: "flex",
                      alignContent: "center",
                      width: "100%",
                      padding: "10px",
                      gap: "10px",
                    }}
                  >
                    {" "}
                    <Box
                      sx={{
                        display: "flex",
                        alignContent: "center",
                        border: "1px solid #bdd3e3",
                        borderRadius: "10px",
                        padding: "8px",
                        width: "255px",
                      }}
                    >
                      {" "}
                      <img
                        src="img/team.svg"
                        alt=""
                        className="about-svg-img"
                      />{" "}
                      <Typography
                        component="body1"
                        sx={{ marginTop: "15px", marginLeft: "8px" }}
                      >
                        {" "}
                        Transparent Pricing{" "}
                      </Typography>{" "}
                    </Box>{" "}
                    <Box>
                      {" "}
                      <Box
                        sx={{
                          display: "flex",
                          alignContent: "center",
                          border: "1px solid #bdd3e3",
                          borderRadius: "10px",
                          padding: "8px",
                          width: "255px",
                        }}
                      >
                        {" "}
                        <img
                          src="img/service.svg"
                          alt=""
                          className="about-svg-img"
                        />{" "}
                        <Typography
                          component="body1"
                          sx={{ marginTop: "15px", marginLeft: "8px" }}
                        >
                          {" "}
                          Eco Friendly{" "}
                        </Typography>{" "}
                      </Box>{" "}
                    </Box>{" "}
                  </Grid>{" "}
                  <Link to="/about">
                    <Button
                      sx={{
                        borderRadius: "10px",
                        padding: "15px 15px",
                        marginTop: "10px",
                        backgroundColor: "#32aaff",
                        color: "whitesmoke",
                        fontWeight: "bold",
                      }}
                    
                    >
                      {" "}
                      About Us{" "}
                    </Button>{" "}
                  </Link>
                </Grid>{" "}
              </Box>{" "}
            </Grid>{" "}
          </Grid>{" "}
        </Container>{" "}
      </Box>
    </div>
  );
};

export default Aboutus;
