import React from "react";
import { supabase } from "../../SupbaseClient";
import {
  TextField,
  Button,
  Container,
  Typography,
  Box,
  MenuItem,
  Select,
  InputLabel,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
const Registreform = () => {
  let navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm();
  const onSubmit = async (data) => {
    const { error } = await supabase.from("users").insert([
      {
        name: data.name,
        username: data.username,
        email: data.email,
        password: data.password,
        role:data.role
      },
    ]);

    if (error) {
      console.error("Registration Error:", error.message);
      alert("Registration failed! " + error.message);
    } else {
      alert("Registration successful!");
      reset();
      navigate("/login");
    }
  };
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "auto",
        padding: "100px 0 100px",
        backgroundColor: "#f6fbff",
      }}
    >
      <Container maxWidth="sm" sx={{ marginTop: "150px" }}>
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
            textAlign="center"
            sx={{ color: "white", fontSize: "45px" }}
          >
            Register
          </Typography>
          <form onSubmit={handleSubmit(onSubmit)}>
            <TextField
              fullWidth
              label="Name"
              margin="normal"
              {...register("name", { required: "Name is required" })}
              error={!!errors.name}
              helperText={errors.name?.message}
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
              label="Username"
              margin="normal"
              {...register("username", { required: "Username is required" })}
              error={!!errors.username}
              helperText={errors.username?.message}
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
            <Controller
              name="role"
              control={control}
              defaultValue="user"
              render={({ field }) => (
                <Select {...field} labelId="role-label" label="Role" sx={{border:"2px solid white " ,width:"100%",backgroundColor:"White"}}>
                  <MenuItem value="user">User</MenuItem>
                  <MenuItem value="admin">Admin</MenuItem>
                </Select>
              )}
            />
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                mt: 3,
                backgroundColor: "#1976d2",
                padding: "15px",
                borderRadius: "10px",
              }}
            >
              Register
            </Button>
            <Box sx={{ textAlign: "center", marginTop: "10px" }}>
              <Link style={{ color: "white", textDecoration: "none" }}>
                Alredy Have An Account?
              </Link>
              <br />
              <Link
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
                to="/login"
              >
                Log In
              </Link>
            </Box>
          </form>
        </Box>
      </Container>
    </div>
  );
};

export default Registreform;
