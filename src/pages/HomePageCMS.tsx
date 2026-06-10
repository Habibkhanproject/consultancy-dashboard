import React, { useEffect, useState, ChangeEvent } from "react";
import { Box, Typography, Button, Alert, Snackbar } from "@mui/material";

import { db } from "../config/firebase";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

import NavbarCMS from "../components/Home page/NavbarCMS";
import HeroSectionCMS from "../components/Home page/HeroSectionCMS";

import type { AboutSectionData } from "../components/Home page/AboutSectionCMS";
import AboutSectionCMS from "../components/Home page/AboutSectionCMS";

import type { FlowSectionData } from "../components/Home page/FlowSectionCMS";
import FlowSectionCMS from "../components/Home page/FlowSectionCMS";

import type { MainSectionData } from "../components/Home page/MainSectionCMS";
import MainSectionCMS from "../components/Home page/MainSectionCMS";

import type { AccordionFaqData } from "../components/Home page/AccordionExpandDefaultCMS";
import AccordionExpandDefaultCMS from "../components/Home page/AccordionExpandDefaultCMS";

import type { JourneyboxData } from "../components/Home page/JourneyboxCMS";
import JourneyboxCMS from "../components/Home page/JourneyboxCMS";

/* =========================
   FIRESTORE PATHS
========================= */
const COL = "homepage";
const ref = (section: string) => doc(db, COL, section);

/* =========================
   EMPTY STATES
========================= */
const EMPTY_ABOUT: AboutSectionData = {
  headings: { sectionLabel: "", sectionHeading: "" },
  undergraduate: { title: "", description: "" },
  masters: { title: "", description: "" },
  phd: { title: "", description: "" },
  language: { title: "", description: "" },
};

const EMPTY_FLOW: FlowSectionData = {
  headings: { sectionLabel: "", sectionHeading: "" },
  steps: [
    { id: "1", title: "", subtitle: "" },
    { id: "2", title: "", subtitle: "" },
    { id: "3", title: "", subtitle: "" },
    { id: "4", title: "", subtitle: "" },
  ],
};

const EMPTY_MAIN: MainSectionData = {
  headings: { sectionLabel: "", sectionHeading: "" },
  testimonials: [
    { id: "1", name: "", role: "", desc: "", img: "" },
    { id: "2", name: "", role: "", desc: "", img: "" },
    { id: "3", name: "", role: "", desc: "", img: "" },
  ],
};

const EMPTY_FAQ: AccordionFaqData = {
  headings: { sectionLabel: "", sectionHeading: "" },
  faqs: [
    { id: "1", question: "", answer: "" },
    { id: "2", question: "", answer: "" },
    { id: "3", question: "", answer: "" },
  ],
};

const EMPTY_JOURNEY: JourneyboxData = {
  heading: "",
  description: "",
};

/* =========================
   TYPES
========================= */
interface NavbarForm {
  logoText: string;
}

interface HeroForm {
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
}

/* =========================
   SECTION SAVE BUTTON
========================= */
const SectionSaveButton: React.FC<{
  onSave: () => Promise<void>;
  loading: boolean;
  label?: string;
}> = ({ onSave, loading, label = "Save Section" }) => (
  <Box sx={{ mt: 2, display: "flex", justifyContent: "flex-end" }}>
    <Button
      variant="contained"
      size="small"
      onClick={onSave}
      disabled={loading}
      sx={{ borderRadius: 2, px: 3 }}
    >
      {loading ? "Saving..." : label}
    </Button>
  </Box>
);

/* =========================
   SECTION WRAPPER
========================= */
const SectionWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Box
    sx={{
      mb: 2,
      pb: 4,
      borderBottom: "2px dashed",
      borderColor: "divider",
    }}
  >
    {children}
  </Box>
);

/* =========================
   COMPONENT
========================= */
const HomePageCMS: React.FC = () => {

  const [saving, setSaving] = useState<Record<string, boolean>>({});
  const [toast, setToast] = useState<{ open: boolean; msg: string }>({ open: false, msg: "" });

  const startSave = (key: string) => setSaving((p) => ({ ...p, [key]: true }));
  const endSave   = (key: string) => setSaving((p) => ({ ...p, [key]: false }));
  const showToast = (msg: string) => setToast({ open: true, msg });

  const [navbar, setNavbar] = useState<NavbarForm>({ logoText: "" });

  const [hero, setHero] = useState<HeroForm>({
    badgeText: "", heading1: "", heading2: "", description: "",
    heroImage: "",
    stat1Number: "", stat1Label: "",
    stat2Number: "", stat2Label: "",
    stat3Number: "", stat3Label: "",
  });

  const [aboutSection,   setAboutSection]   = useState<AboutSectionData>(EMPTY_ABOUT);
  const [flowSection,    setFlowSection]    = useState<FlowSectionData>(EMPTY_FLOW);
  const [mainSection,    setMainSection]    = useState<MainSectionData>(EMPTY_MAIN);
  const [faqSection,     setFaqSection]     = useState<AccordionFaqData>(EMPTY_FAQ);
  const [journeySection, setJourneySection] = useState<JourneyboxData>(EMPTY_JOURNEY);

  /* =========================
     INPUT HELPERS
  ========================= */
  const navbarChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (!name) return;
    setNavbar((p) => ({ ...p, [name]: value ?? "" }));
  };

  const heroChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (!name) return;
    setHero((p) => ({ ...p, [name]: value ?? "" }));  //If a is not null and not undefined, use a.
  };

  /* =========================
     FETCH
  ========================= */
  useEffect(() => {
    const fetchAll = async () => {
      try {
        // navbar
        const navSnap = await getDoc(ref("navbar"));
        if (navSnap.exists()) {
          const d = navSnap.data()?.data ?? {};
          setNavbar({ logoText: d.logoText ?? "" }) ;
        }

        // hero
        const heroSnap = await getDoc(ref("hero"));
        if (heroSnap.exists()) {
          const d = heroSnap.data()?.data ?? {};
          setHero({
            badgeText:   d.badgeText   ?? "",
            heading1:    d.heading1    ?? "",
            heading2:    d.heading2    ?? "",
            description: d.description ?? "",
            heroImage:   d.heroImage   ?? "",
            stat1Number: d.stat1Number ?? "",
            stat1Label:  d.stat1Label  ?? "",
            stat2Number: d.stat2Number ?? "",
            stat2Label:  d.stat2Label  ?? "",
            stat3Number: d.stat3Number ?? "",
            stat3Label:  d.stat3Label  ?? "",
          });
        }

        // about
        const aboutSnap = await getDoc(ref("about"));
        if (aboutSnap.exists()) {
          const d = aboutSnap.data()?.data ?? {};
          setAboutSection({
            headings: {
              sectionLabel:   d.headings?.sectionLabel   ?? "",
              sectionHeading: d.headings?.sectionHeading ?? "",
            },
            undergraduate: {
              title:       d.undergraduate?.title       ?? "",
              description: d.undergraduate?.description ?? "",
            },
            masters:  { title: d.masters?.title  ?? "", description: d.masters?.description  ?? "" },
            phd:      { title: d.phd?.title      ?? "", description: d.phd?.description      ?? "" },
            language: { title: d.language?.title ?? "", description: d.language?.description ?? "" },
          });
        }

        // flow
        const flowSnap = await getDoc(ref("flow"));
        if (flowSnap.exists()) {
          const d = flowSnap.data()?.data ?? {};
          setFlowSection({
            headings: {
              sectionLabel:   d.headings?.sectionLabel   ?? "",
              sectionHeading: d.headings?.sectionHeading ?? "",
            },
            steps: Array.isArray(d.steps) ? d.steps : EMPTY_FLOW.steps,
          });
        }

        // testimonials
        const testSnap = await getDoc(ref("testimonials"));
        if (testSnap.exists()) {
          const d = testSnap.data()?.data ?? {};
          setMainSection({
            headings: {
              sectionLabel:   d.headings?.sectionLabel   ?? "",
              sectionHeading: d.headings?.sectionHeading ?? "",
            },
            testimonials: Array.isArray(d.cards) ? d.cards : EMPTY_MAIN.testimonials,
          });
        }

        // faq
        const faqSnap = await getDoc(ref("faq"));
        if (faqSnap.exists()) {
          const d = faqSnap.data()?.data ?? {};
          setFaqSection({
            headings: {
              sectionLabel:   d.headings?.sectionLabel   ?? "",
              sectionHeading: d.headings?.sectionHeading ?? "",
            },
            faqs: Array.isArray(d.items) ? d.items : EMPTY_FAQ.faqs,
          });
        }

        // journey
        const journeySnap = await getDoc(ref("journey"));
        if (journeySnap.exists()) {
          const d = journeySnap.data()?.data ?? {};
          setJourneySection({
            heading:     d.heading     ?? "",
            description: d.description ?? "",
          });
        }

      } catch (err) {
        console.error("Fetch error:", err);
      }
    };

    fetchAll();
  }, []);

  /* =========================
     SECTION SAVERS
  ========================= */

  const saveNavbar = async () => {
    startSave("navbar");
    try {
      await setDoc(ref("navbar"), {
        data: { logoText: navbar.logoText ?? "" },
        updatedAt: serverTimestamp(),
      });
      showToast("Navbar saved ✓");
    } catch (e) { console.error(e); }
    finally { endSave("navbar"); }
  };

  const saveHero = async () => {
    startSave("hero");
    try {
      await setDoc(ref("hero"), {
        data: {
          badgeText:   hero.badgeText   ?? "",
          heading1:    hero.heading1    ?? "",
          heading2:    hero.heading2    ?? "",
          description: hero.description ?? "",
          heroImage:   hero.heroImage   ?? "",
          stat1Number: hero.stat1Number ?? "",
          stat1Label:  hero.stat1Label  ?? "",
          stat2Number: hero.stat2Number ?? "",
          stat2Label:  hero.stat2Label  ?? "",
          stat3Number: hero.stat3Number ?? "",
          stat3Label:  hero.stat3Label  ?? "",
        },
        updatedAt: serverTimestamp(),
      });
      showToast("Hero Section saved ✓");
    } catch (e) { console.error(e); }
    finally { endSave("hero"); }
  };

  const saveAbout = async () => {
    startSave("about");
    try {
      await setDoc(ref("about"), {
        data: {
          headings: {
            sectionLabel:   aboutSection.headings.sectionLabel   ?? "",
            sectionHeading: aboutSection.headings.sectionHeading ?? "",
          },
          undergraduate: {
            title:       aboutSection.undergraduate.title       ?? "",
            description: aboutSection.undergraduate.description ?? "",
          },
          masters:  { title: aboutSection.masters.title  ?? "", description: aboutSection.masters.description  ?? "" },
          phd:      { title: aboutSection.phd.title      ?? "", description: aboutSection.phd.description      ?? "" },
          language: { title: aboutSection.language.title ?? "", description: aboutSection.language.description ?? "" },
        },
        updatedAt: serverTimestamp(),
      });
      showToast("Academic Programs saved ✓");
    } catch (e) { console.error(e); }
    finally { endSave("about"); }
  };

  const saveFlow = async () => {
    startSave("flow");
    try {
      await setDoc(ref("flow"), {
        data: {
          headings: {
            sectionLabel:   flowSection.headings.sectionLabel   ?? "",
            sectionHeading: flowSection.headings.sectionHeading ?? "",
          },
          steps: flowSection.steps.map((s) => ({
            id: s.id, title: s.title ?? "", subtitle: s.subtitle ?? "",
          })),
        },
        updatedAt: serverTimestamp(),
      });
      showToast("Services Flow saved ✓");
    } catch (e) { console.error(e); }
    finally { endSave("flow"); }
  };

  const saveTestimonials = async () => {
    startSave("testimonials");
    try {
      await setDoc(ref("testimonials"), {
        data: {
          headings: {
            sectionLabel:   mainSection.headings.sectionLabel   ?? "",
            sectionHeading: mainSection.headings.sectionHeading ?? "",
          },
          cards: mainSection.testimonials.map((t) => ({
            id: t.id, name: t.name ?? "", role: t.role ?? "", desc: t.desc ?? "", img: t.img ?? "",
          })),
        },
        updatedAt: serverTimestamp(),
      });
      showToast("Testimonials saved ✓");
    } catch (e) { console.error(e); }
    finally { endSave("testimonials"); }
  };

  const saveFaq = async () => {
    startSave("faq");
    try {
      await setDoc(ref("faq"), {
        data: {
          headings: {
            sectionLabel:   faqSection.headings.sectionLabel   ?? "",
            sectionHeading: faqSection.headings.sectionHeading ?? "",
          },
          items: faqSection.faqs.map((f) => ({
            id: f.id, question: f.question ?? "", answer: f.answer ?? "",
          })),
        },
        updatedAt: serverTimestamp(),
      });
      showToast("FAQ saved ✓");
    } catch (e) { console.error(e); }
    finally { endSave("faq"); }
  };

  const saveJourney = async () => {
    startSave("journey");
    try {
      await setDoc(ref("journey"), {
        data: {
          heading:     journeySection.heading     ?? "",
          description: journeySection.description ?? "",
        },
        updatedAt: serverTimestamp(),
      });
      showToast("Journey CTA saved ✓");
    } catch (e) { console.error(e); }
    finally { endSave("journey"); }
  };

  /* =========================
     SAVE ALL
  ========================= */
  const saveAll = async () => {
    startSave("all");
    try {
      await Promise.all([
        saveNavbar(), saveHero(),
        saveAbout(), saveFlow(), saveTestimonials(),
        saveFaq(), saveJourney(),
      ]);
      showToast("All sections saved ✓");
    } catch (e) { console.error(e); }
    finally { endSave("all"); }
  };

  /* =========================
     UI
  ========================= */
  return (
    <Box sx={{ p: 3 }}>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 4,
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Typography variant="h4" fontWeight="bold" >
          Home Page CMS
        </Typography>
        <Button
          variant="contained"
          color="success"
          onClick={saveAll}
          disabled={saving["all"]}
          sx={{ borderRadius: 2, px: 4, fontWeight: 700 }}
        >
          {saving["all"] ? "Saving All..." : "💾 Save All Sections"}
        </Button>
      </Box>

      {/* ── NAVBAR ─────────────────────────────────── */}
      <SectionWrapper>
        <NavbarCMS logoText={navbar.logoText} onChange={navbarChange} />
        <SectionSaveButton onSave={saveNavbar} loading={!!saving["navbar"]} label="Save Navbar" />
      </SectionWrapper>

      {/* ── HERO SECTION ───────────────────────────── */}
      <SectionWrapper>
        <HeroSectionCMS
          badgeText={hero.badgeText}
          heading1={hero.heading1}
          heading2={hero.heading2}
          description={hero.description}
          heroImage={hero.heroImage}
          stat1Number={hero.stat1Number}
          stat1Label={hero.stat1Label}
          stat2Number={hero.stat2Number}
          stat2Label={hero.stat2Label}
          stat3Number={hero.stat3Number}
          stat3Label={hero.stat3Label}
          onChange={heroChange}
        />
        <SectionSaveButton onSave={saveHero} loading={!!saving["hero"]} label="Save Hero Section" />
      </SectionWrapper>

      {/* ── ABOUT / ACADEMIC PROGRAMS ──────────────── */}
      <SectionWrapper>
        <AboutSectionCMS data={aboutSection} onChange={setAboutSection} />
        <SectionSaveButton onSave={saveAbout} loading={!!saving["about"]} label="Save Academic Programs" />
      </SectionWrapper>

      {/* ── SERVICES FLOW ──────────────────────────── */}
      <SectionWrapper>
        <FlowSectionCMS data={flowSection} onChange={setFlowSection} />
        <SectionSaveButton onSave={saveFlow} loading={!!saving["flow"]} label="Save Services Flow" />
      </SectionWrapper>

      {/* ── TESTIMONIALS ───────────────────────────── */}
      <SectionWrapper>
        <MainSectionCMS data={mainSection} onChange={setMainSection} />
        <SectionSaveButton onSave={saveTestimonials} loading={!!saving["testimonials"]} label="Save Testimonials" />
      </SectionWrapper>

      {/* ── FAQ / ACCORDION ────────────────────────── */}
      <SectionWrapper>
        <AccordionExpandDefaultCMS data={faqSection} onChange={setFaqSection} />
        <SectionSaveButton onSave={saveFaq} loading={!!saving["faq"]} label="Save FAQ" />
      </SectionWrapper>

      {/* ── JOURNEY CTA ────────────────────────────── */}
      <SectionWrapper>
        <JourneyboxCMS data={journeySection} onChange={setJourneySection} />
        <SectionSaveButton onSave={saveJourney} loading={!!saving["journey"]} label="Save Journey CTA" />
      </SectionWrapper>

      {/* ── BOTTOM SAVE ALL ────────────────────────── */}
      <Box sx={{ mt: 2, display: "flex", justifyContent: "flex-end" }}>
        <Button
          variant="contained"
          color="success"
          onClick={saveAll}
          disabled={saving["all"]}
          sx={{ borderRadius: 2, px: 4, fontWeight: 700 }}
        >
          {saving["all"] ? "Saving All..." : "💾 Save All Sections"}
        </Button>
      </Box>

      {/* ── TOAST ──────────────────────────────────── */}
      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast({ open: false, msg: "" })}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={() => setToast({ open: false, msg: "" })}
          severity="success"
          variant="filled"
          sx={{ borderRadius: 2 }}
        >
          {toast.msg}
        </Alert>
      </Snackbar>

    </Box>
  );
};

export default HomePageCMS;
