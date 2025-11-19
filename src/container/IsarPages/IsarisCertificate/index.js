import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import DownloadIcon from "@mui/icons-material/Download";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useState } from "react";

export default function IsarisCertificatePage() {
  const [open, SetOpen] = useState(false);
  const [viewLoader, setViewLoader] = useState(false);

  const viewCertifcate = async () => {};

  return (
    <Grid container direction="column" spacing={3} mt={5}>
      {/* Heading */}
      <Grid item xs={12}>
        <Typography component="h1" variant="h1" sx={{ color: "#999" }}>
          Certificate
        </Typography>
      </Grid>

      {/* Buttons */}
      <Grid
        item
        xs={12}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
      >
        {/* Download Button */}
        <Button
          variant="outlined"
          startIcon={<DownloadIcon />}
          sx={{
            borderColor: "#1F3C88",
            color: "#1F3C88",
            textTransform: "none",
            paddingX: 2.5,
            borderRadius: "8px",
          }}
        >
          Download Certificate
        </Button>

        {/* Divider like screenshot */}
        <Divider orientation="vertical" flexItem />

        {/* View Button */}
        <Button
          variant="outlined"
          startIcon={<VisibilityIcon />}
          sx={{
            borderColor: "#1F3C88",
            color: "#1F3C88",
            textTransform: "none",
            paddingX: 2.5,
            borderRadius: "8px",
          }}
        >
          View Certificate
        </Button>
      </Grid>
    </Grid>
  );
}
