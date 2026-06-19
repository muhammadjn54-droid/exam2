import React, { useState } from "react";
import {
  Box,
  Button,
  Container,
  Stack,
  IconButton,
  Typography,
  Link,
  Drawer,
} from "@mui/material";
import Section2 from "./Section2";
import BoltIcon from "@mui/icons-material/Bolt";
import LanguageIcon from "@mui/icons-material/Language";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import AppsIcon from "@mui/icons-material/Apps";
import CloseIcon from "@mui/icons-material/Close";
import logo from "./assets/Link (1).png";
import HeaderMenuDrop from "./Headers";
import Section from "./Section";
import Section3 from "./Section3";
import Section4 from "./Section4";
import Section5 from "./Section5";
import Section6 from "./Section6";
import Section7 from "./Section7";
// import Section8 from "./Section8";
import Section9 from "./Section9";
import Section10 from "./Section10";
import Section11 from "./Section11";
const navItems = [
  {
    label: "Home",
    hasDropdown: true,
    text1: "Home",
    text2: "About",
    text3: "Contact",
  },
  {
    label: "Tours",
    hasDropdown: true,
    text1: "Tours",
    text2: "About",
    text3: "Contact",
  },
  {
    label: "Destinations",
    hasDropdown: true,
    text1: "Destinations",
    text2: "About",
    text3: "Contact",
  },
  {
    label: "Activities",
    hasDropdown: true,
    text1: "Activities",
    text2: "About",
    text3: "Contact",
  },
  {
    label: "Hotel",
    hasDropdown: true,
    text1: "Hotel",
    text2: "About",
    text3: "Contact",
  },
  {
    label: "Rental",
    hasDropdown: true,
    text1: "Rental",
    text2: "About",
    text3: "Contact",
  },
  {
    label: "Tickets",
    hasDropdown: true,
    text1: "Tickets",
    text2: "About",
    text3: "Contact",
  },
  {
    label: "Pages",
    hasDropdown: true,
    text1: "Pages",
    text2: "About",
    text3: "Contact",
  },
  {
    label: "Blog",
    hasDropdown: true,
    text1: "Blog",
    text2: "About",
    text3: "Contact",
  },
  {
    label: "Contact",
    hasDropdown: false,
    text1: "lorem",
    text2: "lorem",
    text3: "lorem",
  },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleOpenMenu = () => setMobileMenuOpen(true);
  const handleCloseMenu = () => setMobileMenuOpen(false);

  return (
    <Box>
      <Box
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 1100,
          width: "100%",
          bgcolor: "#ffffff",
          borderBottom: "2px solid #e5e7eb",
          py: 2,
          boxShadow: "0 4px 12px -2px rgba(0, 0, 0, 0.05)",
          transition: "all 0.3s ease",
        }}
      >
        <Container
          maxWidth={false}
          sx={{
            maxWidth: "1890px",
            mx: "auto",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 3,
            }}
          >
            <Box
              component="img"
              src={logo}
              alt="Travila Logo"
              sx={{ height: 40 }}
            />
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                gap: "12px",
                flex: 1,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              {navItems.map((item) => (
                <HeaderMenuDrop
                  key={item.label}
                  label={item.label}
                  text1={item.text1}
                  text2={item.text2}
                  text3={item.text3}
                />
              ))}
            </Box>
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                gap: "14px",
              }}
            >
              <HeaderMenuDrop
                startIcon={<LanguageIcon sx={{ fontSize: 18 }} />}
                label="EN"
                text1="English"
                text2="Tajik"
                text3="Russian"
              />
              <HeaderMenuDrop label="USD" text1="USD" text2="EUR" text3="RUB" />
              <IconButton
                sx={{
                  bgcolor: "#f3f4f6",
                  width: 42,
                  height: 42,
                  "&:hover": {
                    bgcolor: "#e5e7eb",
                    transform: "scale(1.05)",
                  },
                  transition: "all 0.3s ease",
                }}
              >
                <LightModeOutlinedIcon
                  sx={{ color: "#111827", fontSize: "22px" }}
                />
              </IconButton>
              <Button
                sx={{
                  color: "#ffffff",
                  fontSize: "14px",
                  fontWeight: 700,
                  bgcolor: "#111827",
                  border: "2px solid #111827",
                  borderRadius: "50px",
                  padding: "8px 18px",
                  textTransform: "none",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    bgcolor: "#ffffff",
                    color: "#111827",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                🔐 Sign In
              </Button>
            </Box>
            <Box sx={{ display: { xs: "flex", md: "none" } }}>
              <IconButton
                onClick={handleOpenMenu}
                sx={{
                  bgcolor: "#f3f4f6",
                  "&:hover": {
                    bgcolor: "#e5e7eb",
                  },
                }}
              >
                <AppsIcon sx={{ color: "#111827", fontSize: 24 }} />
              </IconButton>
            </Box>
          </Box>
        </Container>
      </Box>

      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={handleCloseMenu}
        PaperProps={{
          sx: {
            width: { xs: "85%", md: "320px" },
            bgcolor: "#ffffff",
            p: 3,
            display: "flex",
            flexDirection: "column",
            borderLeft: "2px solid #e5e7eb",
          },
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          sx={{ mb: 4, justifyContent: "space-between" }}
        >
          <Typography sx={{ fontWeight: 700, fontSize: 16, color: "#111827" }}>
            Menu
          </Typography>
          <IconButton
            onClick={handleCloseMenu}
            sx={{
              color: "#111827",
              "&:hover": {
                bgcolor: "#f3f4f6",
              },
            }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <Stack
          spacing={1}
          sx={{
            mb: 4,
            overflowY: "auto",
            flexGrow: 1,
          }}
        >
          {navItems.map((item) => (
            <Button
              key={item.label}
              color="inherit"
              fullWidth
              sx={{
                justifyContent: "flex-start",
                textTransform: "none",
                fontWeight: 600,
                fontSize: "15px",
                color: "#111827",
                py: 1.2,
                px: 2,
                borderRadius: "8px",
                transition: "all 0.3s ease",
                "&:hover": {
                  bgcolor: "#f3f4f6",
                  color: "#000000",
                  transform: "translateX(4px)",
                },
              }}
              onClick={handleCloseMenu}
            >
              {item.label}
            </Button>
          ))}
        </Stack>
      </Drawer>

      <Section />

      <Section2 />

      <Section3 />
      <Section4 />
      <Section5 />
      <Section6 />
      <Section7 />
      {/* <Section8/> */}
      <Section9 />
      <Section10 />
      <Section11 />
    </Box>
  );
};

export default Header;
