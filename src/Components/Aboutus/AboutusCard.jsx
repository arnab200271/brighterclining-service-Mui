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
import "../../Css/Style.css";
const blogPosts = [
  {
    id: 1,
    numeric: "120",
    author: "Distance Clients",
    para: "We provide reliable cleaning services to clients in various locations.Customer satisfaction is our priority, ensuring spotless and quality cleaning",
  },
  {
    id: 2,
    numeric: "800",
    author: "Jobes Done",
    para: "Our team has successfully completed numerous cleaning projects.Customer satisfaction is our priority, ensuring spotless and quality cleaning",
  },
  {
    id: 3,
    numeric: "15",
    author: "Locations",
    para: "We offer professional cleaning services across multiple cities and areas.Customer satisfaction is our priority, ensuring spotless and quality cleaning",
  },
  {
    id: 4,
    numeric: "325",
    author: "Satisfied Clients",
    para: "Customer satisfaction is our priority, ensuring spotless and quality cleaning.Customer satisfaction is our priority, ensuring spotless",
  },
];
const AboutusCard = () => {
  return (
    <div style={{ backgroundColor: "#f6fbff" }}>
      <Container sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {blogPosts.map((post) => (
            <Grid item key={post.id} xs={12} sm={6} md={4} size={3} className="about-jobs-card">
              <Card
                sx={{
                  borderRadius: "20px",

                  boxShadow: 3,
                  padding: "10px",
                  position: "relative",
                }}
                
              >
                {/* Content */}
                <CardContent>
                  <Typography
                    variant="h4"
                    component="h4"
                    sx={{
                      color: "#32AAFF",
                      fontSize: "45px",
                      fontWeight: "800",
                      textAlign: "left",
                    }}
                  >
                    {post.numeric}
                  </Typography>
                  {/* Author Info */}

                  <Box>
                    <Typography
                      variant="body2"
                      fontWeight="bold"
                      sx={{ fontSize: "25px", mb: 3 }}
                    >
                      {post.author}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "495057",
                        lineHeight: "1.4em",
                        textAlign: "justify",
                      }}
                    >
                      {post.para}
                    </Typography>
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

export default AboutusCard;
