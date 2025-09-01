"use client";
import React, { useState } from "react";
import {
  Box,
  IconButton,
  Typography,
  ClickAwayListener,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import HelpOutline from "@mui/icons-material/HelpOutline";
import CloseIcon from "@mui/icons-material/Close";

export default function HelpTooltip({ title }) {
  const [open, setOpen] = useState(false);
  const theme = useTheme();

  // treat small screens as "touch" devices and use click there
  const isXs = useMediaQuery(theme.breakpoints.down("sm"));

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const toggle = () => setOpen((p) => !p);

  return (
    <ClickAwayListener onClickAway={handleClose}>
      <Box
        position="relative"
        display="inline-flex"
        alignItems="center"
        // Only use mouse enter/leave on non-touch (desktop) devices
        onMouseEnter={!isXs ? handleOpen : undefined}
        onMouseLeave={!isXs ? handleClose : undefined}
      >
        <IconButton
          // On touch/small screens open/close on click. On desktop click does nothing — hover controls it.
          onClick={isXs ? toggle : undefined}
          onFocus={handleOpen} // keyboard accessibility
          onBlur={handleClose}
          onKeyDown={(e) => e.key === "Escape" && handleClose()}
          size="small"
          aria-haspopup="true"
          aria-expanded={open}
          aria-label="help"
        >
          <HelpOutline fontSize="small" style={{ color: "#757575" }} />
        </IconButton>

        {open && (
          <Box
            // keep tooltip open while user moves cursor over the popup
            onMouseEnter={!isXs ? handleOpen : undefined}
            onMouseLeave={!isXs ? handleClose : undefined}
            sx={{
              position: "absolute",
              left: 0,
              top: "30px",
              backgroundColor: "#1D2A5A",
              color: "#fff",
              px: { xs: 1.5, sm: 2 },
              py: { xs: 1, sm: 1.5 },
              borderRadius: "10px",
              minWidth: { xs: 200, sm: 240 },
              maxWidth: { xs: "90vw", sm: 300 },
              zIndex: 999,
              boxShadow: 3,
              fontSize: { xs: "13px", sm: "14px" },
              lineHeight: 1.5,
              wordWrap: "break-word",
              "&::after": {
                content: '""',
                position: "absolute",
                top: "-10px",
                left: "15px",
                width: 0,
                height: 0,
                borderLeft: "8px solid transparent",
                borderRight: "8px solid transparent",
                borderBottom: "10px solid #1D2A5A",
              },
            }}
          >
            {/* Close button (useful on touch devices) */}
            {/* <IconButton
              size="small"
              onClick={handleClose}
              sx={{
                position: "absolute",
                top: -15,
                right: -15,
                backgroundColor: "#fff",
                color: "#000",
                width: 32,
                height: 32,
                boxShadow: 1,
                "&:hover": {
                  backgroundColor: "#f0f0f0",
                },
              }}
              aria-label="close help"
            >
              <CloseIcon fontSize="small" />
            </IconButton> */}

            <Typography
              variant="body2"
              sx={{ color: "#fff", pr: 1, wordBreak: "break-word" }}
            >
              {title}
            </Typography>
          </Box>
        )}
      </Box>
    </ClickAwayListener>
  );
}
