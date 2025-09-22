import React from "react";
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Avatar,
  Typography,
  Button,
  Box,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import "../../Css/Style.css";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
const blogPosts = [
  {
    id: 1,
    title: "Sophia Hayes",
    para: "Shine Masters",
    image: "/img/member1-De2Xg-GC.jpg",
  },
  {
    id: 2,
    title: "Ethan Roberts",
    para: "Cleaning Specialists",
    image: "/img/member2-DO52gTkX.jpg",
  },
  {
    id: 3,
    title: "Lucas Bennett",
    para: "Clean Crew",
    image: "/img/member3-CUZT9dQK.jpg",
  },
];
const TeamCards = () => {
  return (
    <div>
      <Container sx={{ py: 8,  textAlign:"center"}}>
         <Typography
                    variant="h1"
                    gutterBottom
                    sx={{ lineHeight: 1.3, color: "#32aaff" }}
                  >
                    Our Team
                  </Typography>
        <Grid container spacing={4}>
          {blogPosts.map((post) => (
            <Grid item key={post.id} xs={12} sm={6} md={4} size={4}>
              <Card
                sx={{
                  borderRadius: "20px",
                  boxShadow: 3,
                }}
                className="team-cards"
              >
                <Box className="team-img">
                  <img src={post.image} alt="" />
                </Box>

                {/* Content */}
                <CardContent sx={{ textAlign: "center" }}>
                  {/* Title */}
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    gutterBottom
                    sx={{ lineHeight: 1.3 }}
                  >
                    {post.title}
                  </Typography>
                  <Typography
                    variant="body1"
                    gutterBottom
                    sx={{ lineHeight: 1.3, color: "#32aaff" }}
                  >
                    {post.para}
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      gap: 2,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <FaFacebook
                      style={{
                        backgroundColor: "#32aaff",
                        color: "white",
                        fontSize: "30px",
                        cursor: "pointer",
                        padding: "5px",
                        borderRadius: "5px",
                      }}
                    />
                    <FaTwitter
                      style={{
                        backgroundColor: "#32aaff",
                        color: "white",
                        fontSize: "30px",
                        cursor: "pointer",
                        padding: "5px",
                        borderRadius: "5px",
                      }}
                    />
                    <FaInstagram
                      style={{
                        backgroundColor: "#32aaff",
                        color: "white",
                        fontSize: "30px",
                        cursor: "pointer",
                        padding:"5px",
                        borderRadius:"5px",
                      }}
                    />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </div>
  );
};

export default TeamCards;
