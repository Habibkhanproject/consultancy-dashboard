import React, { ChangeEvent } from "react";
import { Paper, Typography, Divider, TextField } from "@mui/material";

interface NavbarCMSProps {
  logoText: string;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

const NavbarCMS: React.FC<NavbarCMSProps> = ({ logoText, onChange }) => {
  return (
    <Paper elevation={2} sx={{ p: 3, mb: 3, borderRadius: 3,  ml: "250px", }}>
      <Typography variant="h6" sx={{ fontWeight: "bold" }}>
        Navbar Settings
      </Typography>

      <Divider sx={{ my: 2 }} />

      <TextField
        fullWidth
        label="Logo Text"
        name="logoText"
        value={logoText}
        onChange={onChange}
        placeholder="Enter website logo text"
      />
    </Paper>
  );
};

export default NavbarCMS;