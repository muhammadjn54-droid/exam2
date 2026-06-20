import * as React from "react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

export default function HeaderMenuDrop({
  label,
  items = [], // Массиви элементҳо, масалан: ["Матни 1", "Матни 2"]
  startIcon = null,
}) {
  const id = React.useId();
  const buttonId = `${id}-button`;
  const menuId = `${id}-menu`;
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  // Услубҳои умумӣ барои MenuItem, то код такрор нашавад
  const menuItemStyles = {
    fontSize: "14px",
    fontWeight: 500,
    color: "#4b5563",
    py: 1,
    px: 2,
    "&:hover": {
      backgroundColor: "#f9fafb",
      color: "#111827",
    },
  };

  return (
    <div>
      <Button
        id={buttonId}
        aria-controls={open ? menuId : undefined}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={handleClick}
        startIcon={startIcon}
        endIcon={
          <KeyboardArrowDownIcon
            sx={{
              color: "#4b5563",
              fontSize: "16px",
              marginLeft: "-4px",
              transition: "transform 0.2s ease",
              transform: open ? "rotate(180deg)" : "rotate(0)",
            }}
          />
        }
        sx={{
          color: "#1f2937",
          fontWeight: 500,
          fontSize: "14px",
          textTransform: "none",
          padding: "6px 12px",
          borderRadius: "6px",
          "&:hover": {
            backgroundColor: "rgba(0, 0, 0, 0.04)",
            color: "#059669",
          },
          transition: "all 0.2s ease-in-out",
        }}
      >
        {label}
      </Button>
      <Menu
        id={menuId}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            "aria-labelledby": buttonId,
          },
          paper: {
            sx: {
              borderRadius: "12px",
              border: "1px solid #f3f4f6",
              boxShadow: "0 10px 30px -5px rgba(0, 0, 0, 0.08)",
              mt: 0.5,
              minWidth: "160px",
            },
          },
        }}
      >
        {/* Рендери динамикии элементҳо бо ёрии .map() */}
        {items.map((item, index) => (
          <MenuItem
            key={`${id}-item-${index}`}
            sx={menuItemStyles}
            onClick={handleClose}
          >
            {item}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}