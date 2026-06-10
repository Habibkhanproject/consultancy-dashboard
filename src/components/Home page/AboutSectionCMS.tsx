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
import SchoolIcon from "@mui/icons-material/School";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import GroupsIcon from "@mui/icons-material/Groups";
import LanguageIcon from "@mui/icons-material/Language";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import TitleIcon from "@mui/icons-material/Title";

/* =========================
   TYPES
========================= */

export interface AboutSectionHeadings {
  sectionLabel: string;
  sectionHeading: string;
}

export interface UndergraduateCard {
  title: string;
  description: string;
}

export interface MastersCard {
  title: string;
  description: string;
}

export interface PhDCard {
  title: string;
  description: string;
}

export interface LanguageCard {
  title: string;
  description: string;
}

export interface AboutSectionData {
  headings: AboutSectionHeadings;
  undergraduate: UndergraduateCard;
  masters: MastersCard;
  phd: PhDCard;
  language: LanguageCard;
}

interface AboutSectionCMSProps {
  data: AboutSectionData;
  onChange: (data: AboutSectionData) => void;
}

/* =========================
   HELPERS
========================= */

const SubSection: React.FC<{
  icon: React.ReactNode;
  label: string;
  chipColor?: "primary" | "default" | "secondary";
  children: React.ReactNode;
}> = ({ icon, label, chipColor = "default", children }) => (
  <Paper
    elevation={0}
    sx={{
      p: 2.5,
      mb: 3,
      borderRadius: 3,
      border: "1px solid",
      borderColor: "divider",
      backgroundColor: "#fafafa",
    }}
  >
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
      {icon}
      <Chip label={label} color={chipColor} size="small" sx={{ fontWeight: 700, letterSpacing: 0.5 }} />
    </Box>
    {children}
  </Paper>
);

/* =========================
   COMPONENT
========================= */
const AboutSectionCMS: React.FC<AboutSectionCMSProps> = ({ data, onChange }) => {

  const update = <K extends keyof AboutSectionData>(
    key: K,
    partial: Partial<AboutSectionData[K]>
  ) => {
    onChange({
      ...data,
      [key]: { ...data[key], ...partial },
    });
  };

  return (
    <Box sx={{ mt: 5, ml: "250px" }}>

      {/* ── CMS SECTION HEADER ─────────────────────── */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
        <MenuBookIcon sx={{ color: "primary.main" }} />
        <Typography variant="h6" fontWeight="bold">
          Academic Programs Section
        </Typography>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Manage the section headings and all 4 program cards (Undergraduate,
        Master's, PhD/MPhil, Language Courses).
      </Typography>
      <Divider sx={{ mb: 3 }} />

      {/* ── 1. SECTION HEADINGS ────────────────────── */}
      <SubSection
        icon={<TitleIcon fontSize="small" sx={{ color: "text.secondary" }} />}
        label="SECTION HEADINGS"
      >
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              size="small"
              label="Section Label (small blue text)"
              placeholder="e.g. DIVERSE OPPORTUNITIES"
              value={data.headings.sectionLabel}
              onChange={(e) =>
                update("headings", { sectionLabel: e.target.value })
              }
              helperText="Uppercase label shown above the main heading"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              size="small"
              label="Section Heading (large bold text)"
              placeholder="e.g. Academic Programs We Cover"
              value={data.headings.sectionHeading}
              onChange={(e) =>
                update("headings", { sectionHeading: e.target.value })
              }
              helperText="Main bold title of the section"
            />
          </Grid>
        </Grid>
      </SubSection>

      {/* ── 2. UNDERGRADUATE ───────────────────────── */}
      <SubSection
        icon={<SchoolIcon sx={{ color: "#4dabff" }} />}
        label="UNDERGRADUATE (BS) — Left Dark Card"
        chipColor="primary"
      >
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              size="small"
              label="Card Title"
              placeholder="e.g. Undergraduate (BS)"
              value={data.undergraduate.title}
              onChange={(e) =>
                update("undergraduate", { title: e.target.value })
              }
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              size="small"
              label="Description"
              placeholder="e.g. Embark on your academic journey..."
              value={data.undergraduate.description}
              onChange={(e) =>
                update("undergraduate", { description: e.target.value })
              }
              multiline
              rows={3}
            />
          </Grid>
        </Grid>
      </SubSection>

      {/* ── 3. MASTER'S ────────────────────────────── */}
      <SubSection
        icon={<WorkspacePremiumIcon sx={{ color: "#1976d2" }} />}
        label="MASTER'S — Top Right Card"
      >
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              size="small"
              label="Card Title"
              placeholder="e.g. Master's"
              value={data.masters.title}
              onChange={(e) => update("masters", { title: e.target.value })}
            />
          </Grid>
          <Grid item xs={12} sm={8}>
            <TextField
              fullWidth
              size="small"
              label="Description"
              placeholder="e.g. Specialized research and professional..."
              value={data.masters.description}
              onChange={(e) =>
                update("masters", { description: e.target.value })
              }
              multiline
              rows={2}
            />
          </Grid>
        </Grid>
      </SubSection>

      {/* ── 4. PHD / MPHIL ─────────────────────────── */}
      <SubSection
        icon={<GroupsIcon sx={{ color: "#1976d2" }} />}
        label="PHD / MPHIL — Top Right Card"
      >
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              size="small"
              label="Card Title"
              placeholder="e.g. PhD / MPhil"
              value={data.phd.title}
              onChange={(e) => update("phd", { title: e.target.value })}
            />
          </Grid>
          <Grid item xs={12} sm={8}>
            <TextField
              fullWidth
              size="small"
              label="Description"
              placeholder="e.g. Advanced research positions..."
              value={data.phd.description}
              onChange={(e) => update("phd", { description: e.target.value })}
              multiline
              rows={2}
            />
          </Grid>
        </Grid>
      </SubSection>

      {/* ── 5. LANGUAGE COURSES ────────────────────── */}
      <SubSection
        icon={<LanguageIcon sx={{ color: "#fff" }} />}
        label="LANGUAGE COURSES — Bottom Blue Banner"
        chipColor="secondary"
      >
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              size="small"
              label="Card Title"
              placeholder="e.g. Language Courses"
              value={data.language.title}
              onChange={(e) => update("language", { title: e.target.value })}
            />
          </Grid>
          <Grid item xs={12} sm={8}>
            <TextField
              fullWidth
              size="small"
              label="Description"
              placeholder="e.g. Expert preparation for IELTS, TOEFL..."
              value={data.language.description}
              onChange={(e) =>
                update("language", { description: e.target.value })
              }
              multiline
              rows={2}
            />
          </Grid>
        </Grid>
      </SubSection>

    </Box>
  );
};

export default AboutSectionCMS;
