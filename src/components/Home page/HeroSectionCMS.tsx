import React, { ChangeEvent } from "react";
import {
  Paper,
  Typography,
  Divider,
  Grid,
  TextField,
} from "@mui/material";

interface HeroSectionCMSProps {
  badgeText: string;
  heading1: string;
  heading2: string;
  description: string;
  heroImage: string;

  stat1Number: string;
  stat1Label: string;

  stat2Number: string;
  stat2Label: string;

  stat3Number: string;
  stat3Label: string;

  onChange: (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
}

const HeroSectionCMS: React.FC<HeroSectionCMSProps> = ({
  badgeText,
  heading1,
  heading2,
  description,
  heroImage,
  stat1Number,
  stat1Label,
  stat2Number,
  stat2Label,
  stat3Number,
  stat3Label,
  onChange,
}) => {
  return (
    <Paper
      elevation={2}
      sx={{
        p: 3,
        borderRadius: 3,
        ml: "250px",
        width: "calc(100% - 250px)",
        boxSizing: "border-box",
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
        Hero Section
      </Typography>

      <Divider sx={{ mb: 3 }} />

      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Badge Text"
            name="badgeText"
            value={badgeText}
            onChange={onChange}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Heading 1"
            name="heading1"
            value={heading1}
            onChange={onChange}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Heading 2"
            name="heading2"
            value={heading2}
            onChange={onChange}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Description"
            name="description"
            value={description}
            onChange={onChange}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Hero Image URL"
            name="heroImage"
            value={heroImage}
            onChange={onChange}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Stat 1 Number"
            name="stat1Number"
            value={stat1Number}
            onChange={onChange}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Stat 1 Label"
            name="stat1Label"
            value={stat1Label}
            onChange={onChange}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Stat 2 Number"
            name="stat2Number"
            value={stat2Number}
            onChange={onChange}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Stat 2 Label"
            name="stat2Label"
            value={stat2Label}
            onChange={onChange}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Stat 3 Number"
            name="stat3Number"
            value={stat3Number}
            onChange={onChange}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Stat 3 Label"
            name="stat3Label"
            value={stat3Label}
            onChange={onChange}
          />
        </Grid>
      </Grid>
    </Paper>
  );
};

export default HeroSectionCMS;
