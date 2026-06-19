import React, { useState } from "react";
import {
  Container,
  Typography,
  Box,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ConfirmationNumberOutlinedIcon from "@mui/icons-material/ConfirmationNumberOutlined";
import HikingOutlinedIcon from "@mui/icons-material/HikingOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import HotelOutlinedIcon from "@mui/icons-material/HotelOutlined";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";
import HomeWorkOutlinedIcon from "@mui/icons-material/HomeWorkOutlined";

const faqTabs = [
  {
    id: "tours",
    label: "Tours Booking",
    icon: <ConfirmationNumberOutlinedIcon fontSize="small" />,
  },
  {
    id: "activities",
    label: "Activities",
    icon: <HikingOutlinedIcon fontSize="small" />,
  },
  {
    id: "destinations",
    label: "Destinations",
    icon: <PublicOutlinedIcon fontSize="small" />,
  },
  {
    id: "hotels",
    label: "Hotels Booking",
    icon: <HotelOutlinedIcon fontSize="small" />,
  },
  {
    id: "cars",
    label: "Rental Car",
    icon: <DirectionsCarOutlinedIcon fontSize="small" />,
  },
  {
    id: "property",
    label: "Property",
    icon: <HomeWorkOutlinedIcon fontSize="small" />,
  },
  {
    id: "tickets",
    label: "Tickets Booking",
    icon: <ConfirmationNumberOutlinedIcon fontSize="small" />,
  },
];

const faqItems = [
  {
    id: "panel1",
    num: "01",
    question: "How do I make a reservation on your website?",
    answer:
      "Provide step-by-step guidance on how users can browse and book travel arrangements on your platform, using clear terminology for observations, selection options, choosing types of accommodations, and completing the booking process. Mention any unique features or tools that can help users find the best deals.",
  },
  {
    id: "panel2",
    num: "02",
    question: "What documents do I need for my trip, and how do I obtain them?",
    answer:
      "Depending on your destination, you may need a passport, visa, or health certificates. You can check specific requirements on our portal or official government websites.",
  },
  {
    id: "panel3",
    num: "03",
    question:
      "In the event that I need to modify or cancel my reservation, what are the policies in place?",
    answer:
      "Cancellation and modification policies vary by vendor and booking class. Details are always listed before purchase and available in your dashboard.",
  },
  {
    id: "panel4",
    num: "04",
    question:
      "Can you specify the types of credit/debit cards, digital wallets, or other online payment methods accepted?",
    answer:
      "We accept major credit cards (Visa, MasterCard, Amex), PayPal, Apple Pay, and secure local bank transfers depending on your region.",
  },
  {
    id: "panel5",
    num: "05",
    question:
      "What are the working hours, and what can I expect in terms of response times?",
    answer:
      "Our automated system runs 24/7. Support agents typically reply within 15-30 minutes for urgent issues during normal business hours.",
  },
];

export default function FAQSection() {
  const [activeTab, setActiveTab] = useState("tours");
  const [expanded, setExpanded] = useState("panel1");

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Container
      maxWidth="md"
      sx={{
        py: 12,
        textAlign: "center",
        fontFamily: "sans-serif",
        background: "linear-gradient(to bottom, #ffffff, #f9fafb)",
      }}
    >
      <Typography
        variant="h3"
        sx={{
          fontWeight: 900,
          mb: 2,
          color: "#111827",
          letterSpacing: "-0.05em",
          fontSize: "2.25rem",
        }}
      >
        ❓ Frequently Asked Questions
      </Typography>
      <Typography
        variant="body1"
        sx={{ color: "#6b7280", fontWeight: 500, mb: 8, fontSize: "1rem" }}
      >
        You need to come at least once in your life
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 2,
          mb: 10,
          maxWidth: "800px",
          mx: "auto",
        }}
      >
        {faqTabs.map((tab) => (
          <Button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            variant="outlined"
            startIcon={tab.icon}
            sx={{
              borderRadius: "50px",
              textTransform: "none",
              fontWeight: 700,
              fontSize: "13px",
              px: 3,
              py: 1.2,
              borderColor: activeTab === tab.id ? "#111827" : "#e5e7eb",
              color: activeTab === tab.id ? "#ffffff" : "#6b7280",
              backgroundColor: activeTab === tab.id ? "#111827" : "transparent",
              transition: "all 0.3s ease",
              "&:hover": {
                borderColor: "#111827",
                backgroundColor: activeTab === tab.id ? "#111827" : "#f3f4f6",
                transform: "translateY(-2px)",
                boxShadow:
                  activeTab === tab.id ? "0 8px 16px rgba(0,0,0,0.1)" : "none",
              },
            }}
          >
            {tab.label}
          </Button>
        ))}
      </Box>

      <Box
        sx={{
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.08)",
          borderRadius: "28px",
          overflow: "hidden",
          background: "#ffffff",
        }}
      >
        {faqItems.map((item) => {
          const isCurrentExpanded = expanded === item.id;
          return (
            <Accordion
              key={item.id}
              expanded={isCurrentExpanded}
              onChange={handleChange(item.id)}
              disableGutters
              elevation={0}
              sx={{
                borderBottom: "1px solid #f3f4f6",
                backgroundColor: isCurrentExpanded ? "#f0f9ff" : "#ffffff",
                transition: "background-color 0.3s ease",
                "&:before": { display: "none" },
              }}
            >
              <AccordionSummary
                sx={{
                  px: 5,
                  py: 2.5,
                  "& .MuiAccordionSummary-content": { alignItems: "center" },
                  cursor: "pointer",
                  transition: "background-color 0.2s",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "20px",
                    fontWeight: 900,
                    color: "#111827",
                    mr: 4,
                    width: "30px",
                    textAlign: "left",
                  }}
                >
                  {item.num}
                </Typography>

                <Typography
                  sx={{
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "#111827",
                    textAlign: "left",
                    flexGrow: 1,
                    pr: 2,
                  }}
                >
                  {item.question}
                </Typography>

                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: "10px",
                    backgroundColor: isCurrentExpanded ? "#111827" : "#f3f4f6",
                    color: isCurrentExpanded ? "#ffffff" : "#111827",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.3s ease",
                    flexShrink: 0,
                  }}
                >
                  {isCurrentExpanded ? (
                    <RemoveIcon fontSize="small" />
                  ) : (
                    <AddIcon fontSize="small" />
                  )}
                </Box>
              </AccordionSummary>

              <AccordionDetails
                sx={{
                  px: 5,
                  pb: 5,
                  pl: "78px",
                  textAlign: "left",
                  backgroundColor: isCurrentExpanded ? "#f0f9ff" : "#ffffff",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "14px",
                    color: "#6b7280",
                    lineHeight: 1.8,
                    fontWeight: 500,
                    maxWidth: "700px",
                  }}
                >
                  {item.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          );
        })}
      </Box>
    </Container>
  );
}
