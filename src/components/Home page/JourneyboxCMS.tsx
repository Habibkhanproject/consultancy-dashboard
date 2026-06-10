import React from "react";
import {
  Box,
  Typography,
  TextField,
  Paper,
  Grid,
  Divider,
  Chip,
  Button,
  Stack,
} from "@mui/material";

/* =========================
   TYPES
========================= */

export interface JourneyboxData {
  heading: string;
  description: string;
}

interface JourneyboxCMSProps {
  data: JourneyboxData;
  onChange: (data: JourneyboxData) => void;
}

/* =========================
   COMPONENT
========================= */
const JourneyboxCMS: React.FC<JourneyboxCMSProps> = ({ data, onChange }) => {

  const update = (partial: Partial<JourneyboxData>) => {
    onChange({ ...data, ...partial });
  };

  return (
    <Box sx={{ mt: 5, ml: "250px" }}>

      {/* ── CMS SECTION HEADER ─────────────────────── */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
        <Box
          sx={{
            width: 26,
            height: 26,
            borderRadius: "50%",
            backgroundColor: "#0058be",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 14,
            color: "#fff",
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          ✦
        </Box>
        <Typography variant="h6" fontWeight="bold">
          Journey CTA Section
        </Typography>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Manage the heading and description paragraph for the "Ready to Start
        Your Journey?" banner.
      </Typography>
      <Divider sx={{ mb: 3 }} />

      {/* ── FIELDS PANEL ───────────────────────────── */}
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          mb: 4,
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          backgroundColor: "#fafafa",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
          <Box
            sx={{
              fontSize: 14,
              fontWeight: 900,
              color: "text.secondary",
              width: 20,
              textAlign: "center",
            }}
          >
            T
          </Box>
          <Chip
            label="CONTENT FIELDS"
            size="small"
            sx={{ fontWeight: 700, letterSpacing: 0.5 }}
          />
        </Box>

        <Grid container spacing={2}>
          {/* Heading */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              size="small"
              label="Heading"
              placeholder="e.g. Ready to Start Your Journey?"
              value={data.heading}
              onChange={(e) => update({ heading: e.target.value })}
              helperText="Large bold title displayed at the top of the banner"
            />
          </Grid>

          {/* Description */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              size="small"
              label="Description"
              placeholder="e.g. Don't let financial barriers stop your academic growth..."
              value={data.description}
              onChange={(e) => update({ description: e.target.value })}
              multiline
              rows={3}
              helperText="Paragraph shown below the heading"
            />
          </Grid>
        </Grid>
      </Paper>

      {/* ── LIVE PREVIEW ───────────────────────────── */}
      {(data.heading || data.description) && (
        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: 3,
            border: "1px dashed #0058be88",
            backgroundColor: "#f5f7ff",
            textAlign: "center",
          }}
        >
          <Typography
            variant="caption"
            color="text.disabled"
            sx={{ display: "block", mb: 2, letterSpacing: 1 }}
          >
            ↑ LIVE PREVIEW
          </Typography>

          {/* Heading preview */}
          <Typography
            sx={{ fontSize: { xs: "18px", sm: "24px" }, fontWeight: 700, mb: 1.5 }}
          >
            {data.heading || "Ready to Start Your Journey?"}
          </Typography>

          {/* Description preview */}
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 3, maxWidth: 600, mx: "auto", lineHeight: 1.7 }}
          >
            {data.description ||
              "Don't let financial barriers stop your academic growth. Join the thousands of students already studying at their dream destinations."}
          </Typography>

          {/* Buttons preview — hardcoded */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent="center"
            alignItems="center"
          >
            <Button
              variant="contained"
              size="small"
              sx={{
                backgroundColor: "#0058be",
                borderRadius: "10px",
                textTransform: "none",
                px: 3,
                py: 1,
                fontWeight: 700,
                fontSize: "14px",
                pointerEvents: "none",
                "&:hover": { backgroundColor: "#0058be" },
              }}
            >
              Free Consultation
            </Button>
            <Button
              variant="outlined"
              size="small"
              sx={{
                borderColor: "#0058be",
                color: "#0058be",
                borderRadius: "10px",
                textTransform: "none",
                px: 3,
                py: 1,
                fontWeight: 700,
                fontSize: "14px",
                pointerEvents: "none",
              }}
            >
              Download Brochure
            </Button>
          </Stack>
        </Paper>
      )}

    </Box>
  );
};

export default JourneyboxCMS;
