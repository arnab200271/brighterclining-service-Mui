import React from "react";
import { useForm } from "react-hook-form";
import { supabase } from "../SupbaseClient";
import { TextField, Button, Container, Typography, Box } from "@mui/material";
import { Link } from "react-router-dom";
const Login = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const onSubmit = async (data) => {
  const { data: user, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", data.email)
    .eq("password", data.password)
    .single();

  if (error || !user) {
    alert("Invalid email or password");
    console.error(error);
  } else {
    alert(`Login successful! Welcome ${user.name}`);
    localStorage.setItem("user", JSON.stringify(user));

  
    const redirectPath = localStorage.getItem("redirectAfterLogin");
    if (redirectPath) {
      localStorage.removeItem("redirectAfterLogin");
      window.location.href = redirectPath;
    } else {
      window.location.href = "/"; 
    }
  }
};

  return (
    <div
      style={{
        backgroundColor: "#f6fbff",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Container maxWidth="sm">
        <Box
          sx={{
            backgroundColor: "#0c2646",
            p: 4,
            borderRadius: "20px",
            boxShadow: "0px 4px 20px rgba(0,0,0,0.1)",
          }}
        >
          <Box sx={{ textAlign: "center" }}>
            <img src="/img/logo.png" alt="" />
          </Box>
          <Typography
            variant="h5"
            gutterBottom
            textAlign="center "
            sx={{ color: "white" }}
          >
            Login Here
          </Typography>
          <form onSubmit={handleSubmit(onSubmit)}>
            <TextField
              fullWidth
              label="Email"
              margin="normal"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
                  message: "Invalid email format",
                },
              })}
              error={!!errors.email}
              helperText={errors.email?.message}
              sx={{
                mb: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  backgroundColor: "white",
                },
              }}
            />
            <TextField
              fullWidth
              type="password"
              label="Password"
              margin="normal"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
              error={!!errors.password}
              helperText={errors.password?.message}
              sx={{
                mb: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  backgroundColor: "white",
                },
              }}
            />
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{ mt: 3, backgroundColor: "#1976d2",padding:"15px",borderRadius:"10px" }}
            >
              Login
            </Button>
          </form>
          <Box sx={{textAlign:"center",marginTop:"10px"}}>
          <Link to="/reg" style={{ color: "white", marginTop: "10px" }}>
            Do You Have Account? Register{" "}
          </Link><br/>
          <Link
            to="/reg"
            style={{
              color: "black",
              textDecoration: "none",
              display: "inline-block",
              padding: "15px",
              width: "270px",
              marginTop: "15px",
              borderRadius: "10px",
              backgroundColor: "white",
            }}
          >
            
            Register
          </Link>
          </Box>
        </Box>
      </Container>
    </div>
  );
};

export default Login;
