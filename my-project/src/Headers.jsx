import * as React from "react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

export default function HeaderMenuDrop({
  label,
  text1,
  text2,
  text3,
  startIcon = "",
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
              color: "#111827",
              transition: "transform 0.3s",
              transform: open ? "rotate(180deg)" : "rotate(0)",
            }}
          />
        }
        sx={{
          color: "#111827",
          fontWeight: 700,
          fontSize: "14px",
          textTransform: "none",
          "&:hover": {
            backgroundColor: "#f3f4f6",
            color: "#000000",
          },
          transition: "all 0.3s ease",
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
              border: "2px solid #e5e7eb",
              boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
              mt: 1,
            },
          },
        }}
      >
        <MenuItem
          sx={{
            fontSize: "14px",
            fontWeight: 600,
            py: 1.5,
            px: 2,
            "&:hover": {
              backgroundColor: "#f3f4f6",
              color: "#111827",
            },
          }}
          onClick={handleClose}
        >
          {text1}
        </MenuItem>
        <MenuItem
          sx={{
            fontSize: "14px",
            fontWeight: 600,
            py: 1.5,
            px: 2,
            "&:hover": {
              backgroundColor: "#f3f4f6",
              color: "#111827",
            },
          }}
          onClick={handleClose}
        >
          {text2}
        </MenuItem>
        <MenuItem
          sx={{
            fontSize: "14px",
            fontWeight: 600,
            py: 1.5,
            px: 2,
            "&:hover": {
              backgroundColor: "#f3f4f6",
              color: "#111827",
            },
          }}
          onClick={handleClose}
        >
          {text3}
        </MenuItem>
      </Menu>
    </div>
  );
}
