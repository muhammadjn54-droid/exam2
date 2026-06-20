import React, { useState } from "react";
import {
  Box,
  Button,
  Container,
  Stack,
  IconButton,
  Typography,
  Drawer,
} from "@mui/material";
import Section2 from "./Section2";
import LanguageIcon from "@mui/icons-material/Language";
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
import Section9 from "./Section9";
import Section10 from "./Section10";
import Section11 from "./Section11";

const navItems = [
  { label: "Home", items: ["Home", "About", "Contact"] },
  { label: "Tours", items: ["Tours", "About", "Contact"] },
  { label: "Destinations", items: ["Destinations", "About", "Contact"] },
  { label: "Activities", items: ["Activities", "About", "Contact"] },
  { label: "Hotel", items: ["Hotel", "About", "Contact"] },
  { label: "Rental", items: ["Rental", "About", "Contact"] },
  { label: "Tickets", items: ["Tickets", "About", "Contact"] },
  { label: "Pages", items: ["Pages", "About", "Contact"] },
  { label: "Blog", items: ["Blog", "About", "Contact"] },
  { label: "Contact", items: [] }, 
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleOpenMenu = () => setMobileMenuOpen(true);
  const handleCloseMenu = () => setMobileMenuOpen(false);

  return (
    // Теги асосӣ бояд position: "relative" дошта бошад, то sticky дар дохили он кор кунад
    <Box sx={{ position: "relative", minHeight: "100vh" }}>
      
      {/* ШАБАКАИ ЧАСПИДА (STICKY NAVBAR) */}
      <Box
        component="header"
        sx={{
          position: "sticky",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1200, // Зиёд кардани zIndex, то ки ягон Section аз болои шабака нагузарад
          width: "100%",
          bgcolor: "#ffffff",
          borderBottom: "2px solid #e5e7eb",
          py: 2,
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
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
              gap: 2,
            }}
          >
            {/* Логотип */}
            <Box
              component="img"
              src={logo}
              alt="Travila Logo"
              sx={{ height: 40 }}
            />

            {/* Меню дар як сатр ва марказ */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                gap: "8px",
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                flexWrap: "nowrap",
              }}
            >
              {navItems.map((item) => (
                <HeaderMenuDrop
                  key={item.label}
                  label={item.label}
                  items={item.items}
                />
              ))}
            </Box>

            {/* Тугмаҳои рост */}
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
                items={["English", "Tajik", "Russian"]}
              />
              <HeaderMenuDrop label="USD" items={["USD", "EUR", "RUB"]} />
              
              <IconButton
                sx={{
                  bgcolor: "#f3f4f6",
                  width: 42,
                  height: 42,
                  "&:hover": { bgcolor: "#e5e7eb", transform: "scale(1.05)" },
                  transition: "all 0.3s ease",
                }}
              >
                <LightModeOutlinedIcon sx={{ color: "#111827", fontSize: "22px" }} />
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
                  whiteSpace: "nowrap",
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

            {/* Бургер барои мобилӣ */}
            <Box sx={{ display: { xs: "flex", md: "none" } }}>
              <IconButton
                onClick={handleOpenMenu}
                sx={{
                  bgcolor: "#f3f4f6",
                  "&:hover": { bgcolor: "#e5e7eb" },
                }}
              >
                <AppsIcon sx={{ color: "#111827", fontSize: 24 }} />
              </IconButton>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Мобилӣ Drawer */}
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
          <IconButton onClick={handleCloseMenu} sx={{ color: "#111827" }}>
            <CloseIcon />
          </IconButton>
        </Stack>

        <Stack spacing={1} sx={{ mb: 4, overflowY: "auto", flexGrow: 1 }}>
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
                "&:hover": {
                  bgcolor: "#f3f4f6",
                  transform: "translateX(4px)",
                },
                transition: "all 0.3s ease",
              }}
              onClick={handleCloseMenu}
            >
              {item.label}
            </Button>
          ))}
        </Stack>
      </Drawer>

      {/* БАХШҲОИ САҲИФА, КИ АЗ ЗЕРИ ШАБАКА С К Р О Л Л МЕШАВАНД */}
      <Box component="main">
        <Section />
        <Section2 />
        <Section3 />
        <Section4 />
        <Section5 />
        <Section6 />
        <Section7 />
        <Section9 />
        <Section10 />
        <Section11 />
      </Box>
    </Box>
  );
};

export default Header;