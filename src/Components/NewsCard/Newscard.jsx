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
const blogPosts = [
  {
    id: 1,
    title: "Top Benefits of Hiring a Professional Cleaning",
    author: "John Deo",
    date: "21 Feb 2025",
    image: "/img/pic1-fBHnfbLb.jpg",
  },
  {
    id: 2,
    title: "How to Keep Your Home Clean and Organized",
    author: "Peter Packer",
    date: "20 Feb 2025",
    image: "/img/pic2-_u3A6MFK.jpg",
  },
  {
    id: 3,
    title: "Eco-Friendly Cleaning Tips for a Healthier",
    author: "Sonar Moyna",
    date: "19 Feb 2025",
    image: "/img/pic3-BbO2lYG4.jpg",
  },
];
const Newscard = () => {
  return (
    <div style={{backgroundColor:"#f6fbff"}}>
      <Container sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {blogPosts.map((post) => (
            <Grid item key={post.id} xs={12} sm={6} md={4} size={4}>
              <Card
                sx={{
                  borderRadius: "20px",
                  overflow: "hidden",
                  boxShadow: 3,
                  height: "100%",
                }}
              >
                
                <CardMedia
                  component="img"
                  height="200"
                  image={post.image}
                  alt={post.title}
                />

               
                <CardContent>
                
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                      mb: 2,
                    }}
                  >
                    <Avatar
                      src={`https://i.pravatar.cc/150?u=${post.author}`}
                    />
                    <Box>
                      <Typography variant="body2" fontWeight="bold">
                        {post.author}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {post.date}
                      </Typography>
                    </Box>
                  </Box>

                  
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    gutterBottom
                    sx={{ lineHeight: 1.3 }}
                  >
                    {post.title}
                  </Typography>

               
                  <Button
                    variant="outlined"
                    sx={{
                      borderRadius: "5px",
                      mt: 2,
                      padding: "8px",
                      border: "2px solid #32AAFF",
                      fontFamily: "Quicksand, sans-serif",
                      color: "#32AAFF",
                      display: "inline-block",
                      width: "150px",
                      height: "55px",
                      "&:hover": {
                        backgroundColor: "#2196f3",
                        color: "#fff",
                        borderColor: "#2196f3",
                      },
                    }}
                  >
                    View Post <ArrowForwardIcon className="blog-btn-icon" />
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </div>
  );
};

export default Newscard;
