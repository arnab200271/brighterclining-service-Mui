import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import { Link } from "react-router-dom";
import { supabase } from "../Components/SupbaseClient";
import "../Css/Style.css";

const pages = ["Home", "About us", "Services",];
const logo = "img/logo.png";

const Header = () => {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [scrolled, setScrolled] = React.useState(false);
  const [user, setUser] = React.useState(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [bookings, setBookings] = React.useState([]);
  const [showBookings, setShowBookings] = React.useState(false);

  React.useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));
    if (loggedUser) setUser(loggedUser);
  }, []);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleOpenNavMenu = (event) => setAnchorElNav(event.currentTarget);
  const handleCloseNavMenu = () => setAnchorElNav(null);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setDrawerOpen(false);
    window.location.href = "/";
  };

  const handleMyBookings = async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .eq("email", user.email)
      .order("booking_date", { ascending: false });

    if (error) {
      console.error(error);
      alert("Error fetching bookings");
    } else {
      setBookings(data);
      setShowBookings(true);
    }
  };

  
  const filteredPages = React.useMemo(() => {
    if (!user) return pages; 
    return user.role === "admin"
      ? pages.filter((p) => p !== "Services")
      : pages;
  }, [user]);

  return (
    <>
      <AppBar
        position="fixed"
        elevation={scrolled ? 4 : 0}
        sx={{
          padding: "10px",
          bgcolor: scrolled ? "rgba(10,37,64,0.9)" : "transparent",
          transition: "0.3s ease-in-out",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            {/* Logo */}
            <Typography
              variant="h6"
              noWrap
              component={Link}
              to="/"
              sx={{
                mr: 2,
                display: { xs: "none", md: "flex" },
                fontWeight: 700,
                color: "inherit",
                textDecoration: "none",
              }}
            >
              <img src={logo} alt="Logo" style={{ height: "40px" }} />
            </Typography>

            {/* Mobile Menu */}
            <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
              <IconButton
                size="large"
                onClick={handleOpenNavMenu}
                color="inherit"
              >
                <MenuIcon />
              </IconButton>
              <Menu
                anchorEl={anchorElNav}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                transformOrigin={{ vertical: "top", horizontal: "left" }}
              >
                {filteredPages.map((page) => {
                  let path = "/";
                  if (page === "About us") path = "/about";
                  else if (page === "Services") path = "/service";
                  else if (page === "Blog") path = "/blog";
                  return (
                    <MenuItem key={page} onClick={handleCloseNavMenu}>
                      <Typography
                        component={Link}
                        to={path}
                        sx={{ textDecoration: "none", color: "black" }}
                      >
                        {page}
                      </Typography>
                    </MenuItem>
                  );
                })}
              </Menu>
            </Box>

            {/* Desktop Menu */}
            <Box
              sx={{
                flexGrow: 0,
                ml: "auto",
                display: { xs: "none", md: "flex" },
              }}
            >
              {filteredPages.map((page) => {
                let path = "/";
                if (page === "About us") path = "/about";
                else if (page === "Services") path = "/service";
               
                return (
                  <Button
                    key={page}
                    component={Link}
                    to={path}
                    sx={{
                      my: 2,
                      color: "white",
                      display: "block",
                      fontSize: "17px",
                      margin: "0 15px",
                    }}
                  >
                    {page}
                  </Button>
                );
              })}

              {!user ? (
                <Button
                  component={Link}
                  to="/login"
                  sx={{
                    ml: 3,
                    color: "white",
                    backgroundColor: "#1976d2",
                    "&:hover": { backgroundColor: "#1565c0" },
                    borderRadius: "10px",
                    px: 3,
                  }}
                >
                  Login
                </Button>
              ) : (
                <Button
                  onClick={() => setDrawerOpen(true)}
                  sx={{
                    ml: 3,
                    color: "white",
                    backgroundColor: "#32aaff",
                    "&:hover": { backgroundColor: "#2196f3" },
                    borderRadius: "10px",
                    px: 3,
                  }}
                >
                  Profile
                </Button>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

    
      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <div style={{ width: 300, padding: 20 }}>
          <Typography variant="h6" gutterBottom>
            Profile
          </Typography>
          <Typography>
            <b>Name:</b> {user?.name}
          </Typography>
          <Typography>
            <b>Email:</b> {user?.email}
          </Typography>
          <Typography>
            <b>Username:</b> {user?.username}
          </Typography>

          
          {user?.role === "admin" ? (
            <Button
              variant="contained"
              sx={{ mt: 3 }}
              component={Link}
              to="/admin"
            >
              Go to Admin Panel
            </Button>
          ) : (
            <Button
              variant="contained"
              sx={{ mt: 3 }}
              onClick={handleMyBookings}
            >
              My Bookings
            </Button>
          )}

          
          {showBookings && bookings.length === 0 && (
            <Typography>No bookings found</Typography>
          )}

          {showBookings && bookings.length > 0 && (
            <List>
              {bookings.map((b) => (
                <ListItem key={b.id} divider>
                  <ListItemText
                    primary={`Service ID: ${b.service_id}`}
                    secondary={`Booking Date: ${b.booking_date}`}
                  />
                </ListItem>
              ))}
            </List>
          )}

          <Button
            variant="contained"
            color="error"
            sx={{ mt: 3 , marginLeft:"5px" }}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </div>
      </Drawer>
    </>
  );
};

export default Header;
