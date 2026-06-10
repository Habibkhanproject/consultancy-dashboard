import React from "react";
import {
  Box,
  Typography,
  TextField,
  Paper,
  Grid,
  Divider,
  Chip,
} from "@mui/material";
import ForumIcon from "@mui/icons-material/Forum";
import ArticleIcon from "@mui/icons-material/Article";
import SchoolIcon from "@mui/icons-material/School";
import AirplanemodeActiveIcon from "@mui/icons-material/AirplanemodeActive";
import MiscellaneousServicesIcon from "@mui/icons-material/MiscellaneousServices";
import TitleIcon from "@mui/icons-material/Title";

/* =========================
   TYPES
========================= */

/** The two section-level headings */
export interface FlowSectionHeadings {
  sectionLabel: string;   // Small blue text e.g. "OUR SERVICES"
  sectionHeading: string; // Large bold heading e.g. "What We Provide"
}

/** One step card in the flow */
export interface FlowStep {
  id: string;
  title: string;    // e.g. "Consultation"
  subtitle: string; // e.g. "Expert profile evaluation..."
}

/** Full FlowSection data shape — exported for HomePageCMS */
export interface FlowSectionData {
  headings: FlowSectionHeadings;
  steps: FlowStep[]; // always 4 steps
}

interface FlowSectionCMSProps {
  data: FlowSectionData;
  onChange: (data: FlowSectionData) => void;
}

/* =========================
   STEP META (icons + colours)
========================= */
const STEP_META: {
  icon: React.ReactNode;
  label: string;
  color: string;
  bg: string;
}[] = [
  {
    icon: <ForumIcon sx={{ fontSize: 28 }} />,
    label: "STEP 1 — Consultation",
    color: "#1976d2",
    bg: "#e3f0fd",
  },
  {
    icon: <ArticleIcon sx={{ fontSize: 28 }} />,
    label: "STEP 2 — Document Review",
    color: "#7b3fe4",
    bg: "#f0eafd",
  },
  {
    icon: <SchoolIcon sx={{ fontSize: 28 }} />,
    label: "STEP 3 — Admission",
    color: "#0f9b6e",
    bg: "#e3f7f1",
  },
  {
    icon: <AirplanemodeActiveIcon sx={{ fontSize: 28 }} />,
    label: "STEP 4 — Visa",
    color: "#d97706",
    bg: "#fef3e2",
  },
];

/* =========================
   COMPONENT
========================= */
const FlowSectionCMS: React.FC<FlowSectionCMSProps> = ({ data, onChange }) => {

  /** Update headings */
  const updateHeadings = (partial: Partial<FlowSectionHeadings>) => {
    onChange({ ...data, headings: { ...data.headings, ...partial } });
  };

  /** Update a single step by index */
  const updateStep = (index: number, partial: Partial<FlowStep>) => {
    const updated = data.steps.map((step, i) =>
      i === index ? { ...step, ...partial } : step
    );
    onChange({ ...data, steps: updated });
  };

  return (
    <Box sx={{ mt: 5 ,ml:"250px"}}>

      {/* ── CMS SECTION HEADER ─────────────────────── */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
        <MiscellaneousServicesIcon sx={{ color: "primary.main" }} />
        <Typography variant="h6" fontWeight="bold">
          Services Flow Section
        </Typography>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Manage the section headings and the 4 service step cards (Consultation,
        Document Review, Admission, Visa).
      </Typography>
      <Divider sx={{ mb: 3 }} />

      {/* ── 1. SECTION HEADINGS ────────────────────── */}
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
          <TitleIcon fontSize="small" sx={{ color: "text.secondary" }} />
          <Chip
            label="SECTION HEADINGS"
            size="small"
            sx={{ fontWeight: 700, letterSpacing: 0.5 }}
          />
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              size="small"
              label="Section Label (small blue text)"
              placeholder="e.g. OUR SERVICES"
              value={data.headings.sectionLabel}
              onChange={(e) => updateHeadings({ sectionLabel: e.target.value })}
              helperText="Uppercase label shown above the main heading"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              size="small"
              label="Section Heading (large bold text)"
              placeholder="e.g. What We Provide"
              value={data.headings.sectionHeading}
              onChange={(e) =>
                updateHeadings({ sectionHeading: e.target.value })
              }
              helperText="Main bold title of the section"
            />
          </Grid>
        </Grid>

        {/* Live preview */}
        {(data.headings.sectionLabel || data.headings.sectionHeading) && (
          <Box
            sx={{
              mt: 2.5,
              p: 2,
              borderRadius: 2,
              backgroundColor: "#fff",
              border: "1px dashed #ccc",
              textAlign: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                color: "#1976d2",
                fontWeight: 600,
                textTransform: "uppercase",
                mb: 0.5,
              }}
            >
              {data.headings.sectionLabel || "OUR SERVICES"}
            </Typography>
            <Typography sx={{ fontSize: "22px", fontWeight: 700 }}>
              {data.headings.sectionHeading || "What We Provide"}
            </Typography>
            <Typography
              variant="caption"
              color="text.disabled"
              sx={{ display: "block", mt: 0.5 }}
            >
              ↑ Live preview
            </Typography>
          </Box>
        )}
      </Paper>

      {/* ── 2. STEP CARDS ──────────────────────────── */}
      <Grid container spacing={3}>
        {data.steps.map((step, index) => {
          const meta = STEP_META[index];
          return (
            <Grid item xs={12} sm={6} md={3} key={step.id}>
              <Paper
                elevation={2}
                sx={{
                  p: 2.5,
                  borderRadius: 3,
                  border: "1.5px solid",
                  borderColor: meta.color + "44",
                  backgroundColor: meta.bg,
                  transition: "box-shadow 0.2s",
                  "&:hover": { boxShadow: 6 },
                }}
              >
                {/* STEP ICON + LABEL */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.2,
                    mb: 2,
                  }}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      backgroundColor: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: meta.color,
                      boxShadow: "0 2px 8px rgba(0,0,0,0.10)",
                      flexShrink: 0,
                    }}
                  >
                    {meta.icon}
                  </Box>
                  <Typography
                    variant="caption"
                    fontWeight={700}
                    sx={{
                      color: meta.color,
                      textTransform: "uppercase",
                      letterSpacing: 0.8,
                      lineHeight: 1.2,
                    }}
                  >
                    {meta.label}
                  </Typography>
                </Box>

                {/* FIELDS */}
                <TextField
                  fullWidth
                  size="small"
                  label="Title"
                  placeholder={`e.g. ${meta.label.split("— ")[1]}`}
                  value={step.title}
                  onChange={(e) => updateStep(index, { title: e.target.value })}
                  sx={{ mb: 1.5 }}
                />
                <TextField
                  fullWidth
                  size="small"
                  label="Subtitle / Description"
                  placeholder="e.g. Expert profile evaluation..."
                  value={step.subtitle}
                  onChange={(e) =>
                    updateStep(index, { subtitle: e.target.value })
                  }
                  multiline
                  rows={3}
                />
              </Paper>
            </Grid>
          );
        })}
      </Grid>

    </Box>
  );
};

export default FlowSectionCMS;
