import React from "react";
import {
  Box,
  Typography,
  TextField,
  Paper,
  Grid,
  Divider,
  Chip,
  IconButton,
  Button,
} from "@mui/material";

/* =========================
   TYPES
========================= */

export interface AccordionFaqHeadings {
  sectionLabel: string;
  sectionHeading: string;
}

export interface AccordionFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface AccordionFaqData {
  headings: AccordionFaqHeadings;
  faqs: AccordionFaqItem[];
}

interface AccordionExpandDefaultCMSProps {
  data: AccordionFaqData;
  onChange: (data: AccordionFaqData) => void;
}

/* =========================
   INLINE ICON REPLACEMENTS
   (no @mui/icons-material needed)
========================= */

/** "?" circle — replaces HelpOutlineIcon */
const HelpIcon: React.FC<{ color?: string }> = ({ color = "#1976d2" }) => (
  <Box
    sx={{
      width: 24,
      height: 24,
      borderRadius: "50%",
      border: `2px solid ${color}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 14,
      fontWeight: 700,
      color,
      flexShrink: 0,
      lineHeight: 1,
    }}
  >
    ?
  </Box>
);

/** "T" box — replaces TitleIcon */
const TIcon: React.FC = () => (
  <Box
    sx={{
      width: 20,
      height: 20,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 13,
      fontWeight: 900,
      color: "text.secondary",
      flexShrink: 0,
    }}
  >
    T
  </Box>
);

/** "∨" chevron — replaces ExpandMoreIcon */
const ChevronIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "#fff",
  size = 16,
}) => (
  <Box
    sx={{
      fontSize: size,
      color,
      lineHeight: 1,
      fontWeight: 700,
      display: "flex",
      alignItems: "center",
    }}
  >
    ∨
  </Box>
);

/** "✕" — replaces DeleteOutlineIcon */
const DeleteIcon: React.FC = () => (
  <Box sx={{ fontSize: 16, lineHeight: 1 }}>✕</Box>
);

/** "+" — replaces AddCircleOutlineIcon */
const AddIcon: React.FC = () => (
  <Box sx={{ fontSize: 18, fontWeight: 700, lineHeight: 1 }}>+</Box>
);

/* =========================
   COMPONENT
========================= */
const AccordionExpandDefaultCMS: React.FC<AccordionExpandDefaultCMSProps> = ({
  data,
  onChange,
}) => {
  const updateHeadings = (partial: Partial<AccordionFaqHeadings>) => {
    onChange({ ...data, headings: { ...data.headings, ...partial } });
  };

  const updateFaq = (index: number, partial: Partial<AccordionFaqItem>) => {
    const updated = data.faqs.map((faq, i) =>
      i === index ? { ...faq, ...partial } : faq
    );
    onChange({ ...data, faqs: updated });
  };

  const addFaq = () => {
    const newId = `faq_${Date.now()}`;
    onChange({
      ...data,
      faqs: [...data.faqs, { id: newId, question: "", answer: "" }],
    });
  };

  const removeFaq = (index: number) => {
    if (data.faqs.length <= 1) return;
    onChange({ ...data, faqs: data.faqs.filter((_, i) => i !== index) });
  };

  return (
    <Box sx={{ mt: 5 , ml:"250px"}}>

      {/* ── CMS SECTION HEADER ─────────────────────── */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
        <HelpIcon />
        <Typography variant="h6" fontWeight="bold">
          FAQ Section (Accordion)
        </Typography>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Manage the section headings and FAQ accordion items. You can add or
        remove questions dynamically.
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
          <TIcon />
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
              placeholder="e.g. COMMON QUESTIONS"
              value={data.headings.sectionLabel}
              onChange={(e) =>
                updateHeadings({ sectionLabel: e.target.value })
              }
              helperText="Uppercase label shown above the main heading"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              size="small"
              label="Section Heading (large bold text)"
              placeholder="e.g. Frequently Asked Questions"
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
              {data.headings.sectionLabel || "COMMON QUESTIONS"}
            </Typography>
            <Typography sx={{ fontSize: "22px", fontWeight: 700 }}>
              {data.headings.sectionHeading || "Frequently Asked Questions"}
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

      {/* ── 2. FAQ ITEMS ───────────────────────────── */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {data.faqs.map((faq, index) => (
          <Paper
            key={faq.id}
            elevation={2}
            sx={{
              p: 2.5,
              borderRadius: 3,
              border: "1.5px solid #1976d244",
              backgroundColor: "#f0f6ff",
              transition: "box-shadow 0.2s",
              "&:hover": { boxShadow: 5 },
            }}
          >
            {/* CARD HEADER */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 2,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    backgroundColor: "#1976d2",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <ChevronIcon />
                </Box>
                <Typography
                  variant="caption"
                  fontWeight={700}
                  sx={{
                    color: "#1976d2",
                    textTransform: "uppercase",
                    letterSpacing: 0.8,
                  }}
                >
                  FAQ {index + 1}
                </Typography>
              </Box>

              {/* Delete button */}
              <IconButton
                size="small"
                onClick={() => removeFaq(index)}
                disabled={data.faqs.length <= 1}
                sx={{
                  color:
                    data.faqs.length <= 1 ? "text.disabled" : "error.main",
                  "&:hover": {
                    backgroundColor:
                      data.faqs.length <= 1 ? "transparent" : "#fdecea",
                  },
                }}
                title="Remove this FAQ"
              >
                <DeleteIcon />
              </IconButton>
            </Box>

            {/* LIVE Q&A PREVIEW */}
            {faq.question && (
              <Box
                sx={{
                  mb: 2,
                  p: 1.5,
                  borderRadius: 2,
                  backgroundColor: "#fff",
                  border: "1px dashed #ccc",
                }}
              >
                <Typography
                  variant="body2"
                  fontWeight={600}
                  sx={{ fontSize: "0.9rem", color: "#0f172a", mb: 0.5 }}
                >
                  Q: {faq.question}
                </Typography>
                {faq.answer && (
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ lineHeight: 1.6 }}
                  >
                    A: {faq.answer}
                  </Typography>
                )}
              </Box>
            )}

            {/* FIELDS */}
            <TextField
              fullWidth
              size="small"
              label="Question"
              placeholder="e.g. What are the requirements for a full scholarship?"
              value={faq.question}
              onChange={(e) => updateFaq(index, { question: e.target.value })}
              sx={{ mb: 1.5 }}
            />
            <TextField
              fullWidth
              size="small"
              label="Answer"
              placeholder="e.g. Full scholarships typically require a strong academic record..."
              value={faq.answer}
              onChange={(e) => updateFaq(index, { answer: e.target.value })}
              multiline
              rows={3}
            />
          </Paper>
        ))}
      </Box>

      {/* ── ADD NEW FAQ BUTTON ─────────────────────── */}
      <Button
        variant="outlined"
        startIcon={<AddIcon />}
        onClick={addFaq}
        sx={{
          mt: 2.5,
          borderRadius: 3,
          borderStyle: "dashed",
          color: "#1976d2",
          borderColor: "#1976d2",
          "&:hover": { backgroundColor: "#e3f0fd", borderStyle: "dashed" },
        }}
      >
        Add New FAQ
      </Button>

    </Box>
  );
};

export default AccordionExpandDefaultCMS;
