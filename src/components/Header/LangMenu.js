"use client";
import * as React from "react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { LANGUAGE_KEY_SESSION } from "@/utils/langHelper"; // Adjust path if needed
import i18next from "i18next"; // Adjust path if needed
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

export default function LangMenu({ language, setLanguage }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSelect = (value) => {
    setLanguage(value);
    sessionStorage.setItem(LANGUAGE_KEY_SESSION, value);
    i18next.changeLanguage(value);
    handleClose();
  };

  const languages = [
    { label: "English", value: "en" },
    { label: "हिंदी", value: "hi" },
  ];

  // Find the current language label to display on the button
  const currentLanguageLabel =
    languages.find((lang) => lang.value === language)?.label || "Language";

  return (
    <div>
      <Button
        id="basic-button-lang"
        aria-controls={open ? "basic-menu-lang" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
        endIcon={<KeyboardArrowDownIcon />}
        sx={{ color: "black", textTransform: "none" }}
      >
        {currentLanguageLabel}
      </Button>
      <Menu
        id="basic-menu-lang"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          "aria-labelledby": "basic-button-lang",
        }}
      >
        {languages?.map((ele, idx) => (
          <MenuItem
            onClick={() => handleSelect(ele.value)}
            key={`${idx}-${ele.value}`}
            selected={ele.value === language}
          >
            {ele.label}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}
