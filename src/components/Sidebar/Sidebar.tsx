import { Box, Button, Typography } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

export const SIDEBAR_WIDTH = 250;

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    { label: "Home", path: "/" },
    { label: "Users", path: "/users" },
    { label: "Settings", path: "/settings" },
  ];

  return (
    <Box
      sx={{
        width: SIDEBAR_WIDTH,
        minWidth: SIDEBAR_WIDTH,
        height: "100vh",
        position: "fixed",
        top: 0,
        left: 0,
        bgcolor: "#1976d2",
        color: "white",
        p: 2,
        overflowY: "auto",
        overflowX: "hidden",
        boxSizing: "border-box",
        zIndex: 1300,
      }}
    >
      {/* Header */}
      <Typography variant="h6" mb={2} sx={{ fontWeight: "bold" }}>
        Admin Panel
      </Typography>

      {/* Menu */}
      {menu.map((item) => {
        const isActive = location.pathname === item.path;

        return (
          <Button
            key={item.path}
            onClick={() => navigate(item.path)}
            sx={{
              color: isActive ? "#1976d2" : "white",
              backgroundColor: isActive ? "white" : "transparent",
              justifyContent: "flex-start",
              width: "100%",
              mb: 1,
              borderRadius: 1,
              "&:hover": {
                backgroundColor: isActive ? "white" : "rgba(255,255,255,0.2)",
              },
            }}
          >
            {item.label}
          </Button>
        );
      })}
    </Box>
  );
}