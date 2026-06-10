import React from "react";
import {
  Box,
  Typography,
  TextField,
  Paper,
  Grid,
  Divider,
  Chip,
  Avatar,
} from "@mui/material";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import TitleIcon from "@mui/icons-material/Title";
import StarIcon from "@mui/icons-material/Star";

/* =========================
   TYPES
========================= */

/** The two section-level headings */
export interface MainSectionHeadings {
  sectionLabel: string;   // Small blue text e.g. "SUCCESS STORIES"
  sectionHeading: string; // Large bold heading e.g. "Hear from our Scholars"
}

/** One testimonial card */
export interface TestimonialCard {
  id: string;
  name: string;    // e.g. "Zarak Khan"
  role: string;    // e.g. "Student Consultant"
  desc: string;    // testimonial paragraph
  img: string;     // avatar image URL
}

/** Full MainSection data shape — exported for HomePageCMS */
export interface MainSectionData {
  headings: MainSectionHeadings;
  testimonials: TestimonialCard[]; // 3 cards
}

interface MainSectionCMSProps {
  data: MainSectionData;
  onChange: (data: MainSectionData) => void;
}

/* =========================
   CARD ACCENT COLORS
========================= */
const CARD_COLORS = ["#1976d2", "#7b3fe4", "#0f9b6e"];
const CARD_BG     = ["#e3f0fd", "#f0eafd", "#e3f7f1"];

/* =========================
   STAR RATING PREVIEW
========================= */
const StarRating: React.FC = () => (
  <Box sx={{ display: "flex", gap: 0.3 }}>
    {[...Array(5)].map((_, i) => (
      <StarIcon key={i} sx={{ fontSize: 16, color: "#fbbf24" }} />
    ))}
  </Box>
);

/* =========================
   COMPONENT
========================= */
const MainSectionCMS: React.FC<MainSectionCMSProps> = ({ data, onChange }) => {

  /** Update headings */
  const updateHeadings = (partial: Partial<MainSectionHeadings>) => {
    onChange({ ...data, headings: { ...data.headings, ...partial } });
  };

  /** Update a single testimonial by index */
  const updateCard = (index: number, partial: Partial<TestimonialCard>) => {
    const updated = data.testimonials.map((card, i) =>
      i === index ? { ...card, ...partial } : card
    );
    onChange({ ...data, testimonials: updated });
  };

  return (
    <Box sx={{ mt: 5 , ml:"250px"}}>

      {/* ── CMS SECTION HEADER ─────────────────────── */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
        <FormatQuoteIcon sx={{ color: "primary.main" }} />
        <Typography variant="h6" fontWeight="bold">
          Testimonials Section (Success Stories)
        </Typography>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Manage the section headings and the 3 testimonial cards shown on the
        homepage.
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
              placeholder="e.g. SUCCESS STORIES"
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
              placeholder="e.g. Hear from our Scholars"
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
              {data.headings.sectionLabel || "SUCCESS STORIES"}
            </Typography>
            <Typography sx={{ fontSize: "22px", fontWeight: 700 }}>
              {data.headings.sectionHeading || "Hear from our Scholars"}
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

      {/* ── 2. TESTIMONIAL CARDS ───────────────────── */}
      <Grid container spacing={3}>
        {data.testimonials.map((card, index) => {
          const accent = CARD_COLORS[index] ?? "#1976d2";
          const bg     = CARD_BG[index]     ?? "#e3f0fd";

          return (
            <Grid item xs={12} md={4} key={card.id}>
              <Paper
                elevation={2}
                sx={{
                  p: 2.5,
                  borderRadius: 3,
                  border: "1.5px solid",
                  borderColor: accent + "44",
                  backgroundColor: bg,
                  transition: "box-shadow 0.2s",
                  "&:hover": { boxShadow: 6 },
                }}
              >
                {/* CARD HEADER */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                  <FormatQuoteIcon sx={{ color: accent, fontSize: 22 }} />
                  <Typography
                    variant="caption"
                    fontWeight={700}
                    sx={{
                      color: accent,
                      textTransform: "uppercase",
                      letterSpacing: 0.8,
                    }}
                  >
                    Testimonial {index + 1}
                  </Typography>
                </Box>

                {/* AVATAR PREVIEW */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    mb: 2,
                    p: 1.5,
                    borderRadius: 2,
                    backgroundColor: "#fff",
                    border: "1px dashed #ccc",
                  }}
                >
                  <Avatar
                    src={card.img}
                    sx={{ width: 44, height: 44, border: `2px solid ${accent}` }}
                  >
                    {card.name ? card.name[0] : "?"}
                  </Avatar>
                  <Box>
                    <Typography variant="body2" fontWeight={700}>
                      {card.name || "Name"}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {card.role || "Role"}
                    </Typography>
                    <Box sx={{ mt: 0.3 }}>
                      <StarRating />
                    </Box>
                  </Box>
                </Box>

                {/* FIELDS */}
                <TextField
                  fullWidth
                  size="small"
                  label="Name"
                  placeholder="e.g. Zarak Khan"
                  value={card.name}
                  onChange={(e) => updateCard(index, { name: e.target.value })}
                  sx={{ mb: 1.5 }}
                />

                <TextField
                  fullWidth
                  size="small"
                  label="Role"
                  placeholder="e.g. Student Consultant"
                  value={card.role}
                  onChange={(e) => updateCard(index, { role: e.target.value })}
                  sx={{ mb: 1.5 }}
                />

                <TextField
                  fullWidth
                  size="small"
                  label="Testimonial Text"
                  placeholder="e.g. The team made my dream of studying in Germany a reality..."
                  value={card.desc}
                  onChange={(e) => updateCard(index, { desc: e.target.value })}
                  multiline
                  rows={3}
                  sx={{ mb: 1.5 }}
                />

                <TextField
                  fullWidth
                  size="small"
                  label="Avatar Image URL"
                  placeholder="https://i.pravatar.cc/150?img=7"
                  value={card.img}
                  onChange={(e) => updateCard(index, { img: e.target.value })}
                  helperText="Paste a public image URL or leave blank for initials avatar"
                />
              </Paper>
            </Grid>
          );
        })}
      </Grid>

    </Box>
  );
};

export default MainSectionCMS;
