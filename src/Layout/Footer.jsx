import React from "react";
import { Box, Container, Grid, Typography, Link } from "@mui/material";

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: "#0a0f1c",
        color: "#fff",
        mt: 8,
        pt: 6,
        pb: 2,
        
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Column 1 */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Brighter Cleaning
            </Typography>
            <Typography variant="body2" sx={{ color: "gray" }}>
              We provide top-notch cleaning services to make your home and office shine.
            </Typography>
          </Grid>

          {/* Column 2 */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Quick Links
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Link href="#" underline="none" sx={{ color: "gray", "&:hover": { color: "#32aaff" } }}>Home</Link>
              <Link href="#" underline="none" sx={{ color: "gray", "&:hover": { color: "#32aaff" } }}>About Us</Link>
              <Link href="#" underline="none" sx={{ color: "gray", "&:hover": { color: "#32aaff" } }}>Services</Link>
              <Link href="#" underline="none" sx={{ color: "gray", "&:hover": { color: "#32aaff" } }}>Contact</Link>
            </Box>
          </Grid>

          {/* Column 3 */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Our Services
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Link href="#" underline="none" sx={{ color: "gray", "&:hover": { color: "#32aaff" } }}>Home Cleaning</Link>
              <Link href="#" underline="none" sx={{ color: "gray", "&:hover": { color: "#32aaff" } }}>Office Cleaning</Link>
              <Link href="#" underline="none" sx={{ color: "gray", "&:hover": { color: "#32aaff" } }}>Carpet Cleaning</Link>
              <Link href="#" underline="none" sx={{ color: "gray", "&:hover": { color: "#32aaff" } }}>Window Cleaning</Link>
            </Box>
          </Grid>

          {/* Column 4 */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Contact Us
            </Typography>
            <Typography variant="body2" sx={{ color: "gray" }}>
              📍 123 Cleaning St, New Delhi, India
            </Typography>
            <Typography variant="body2" sx={{ color: "gray" }}>
              📞 +91 98765 43210
            </Typography>
            <Typography variant="body2" sx={{ color: "gray" }}>
              ✉️ info@brightercleaning.com
            </Typography>
          </Grid>
        </Grid>
      </Container>

      {/* Copyright Bar */}
      <Box
        sx={{
          borderTop: "1px solid #333",
          textAlign: "center",
          mt: 4,
          pt: 2,
        }}
      >
        <Typography variant="body2" sx={{ color: "gray" }}>
          © {new Date().getFullYear()} Brighter Cleaning. All Rights Reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
