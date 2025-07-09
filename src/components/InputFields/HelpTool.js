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

const HelpTooltip = ({ title }) => {
  const [open, setOpen] = useState(false);
  const theme = useTheme();

  // Use this to adjust for mobile
  const isXs = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <ClickAwayListener onClickAway={() => setOpen(false)}>
      <Box position="relative" display="inline-flex" alignItems="center">
        <IconButton onClick={() => setOpen((prev) => !prev)} size="small">
          <HelpOutline fontSize="small" style={{ color: "#757575" }} />
        </IconButton>

        {open && (
          <Box
            sx={{
              position: "absolute",
              bottom: "50px",
              left: 0,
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
                bottom: "-10px",
                left: "20px",
                width: 0,
                height: 0,
                borderLeft: "8px solid transparent",
                borderRight: "8px solid transparent",
                borderTop: "10px solid #1D2A5A",
              },
            }}
          >
            {/* Close button */}
            <IconButton
              size="small"
              onClick={() => setOpen(false)}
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
            >
              <CloseIcon fontSize="small" />
            </IconButton>

            {/* Tooltip content */}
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
};

export default HelpTooltip;
