import { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import DownloadIcon from "@mui/icons-material/Download";
import Box from "@mui/material/Box";

import { getCertificateMediaId, PreviewFile } from "@/lib/axiosApiServices";
import { useAuth } from "@/context/AuthContext";

export default function IsarisCertificatePage() {
  const [blobUrl, setBlobUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloadLoader, setDownloadLoader] = useState(false);
  const [error, setError] = useState(null);

  const { userInfo, instituteData } = useAuth();
  const instituteId = userInfo?.instituteId;

  useEffect(() => {
    loadCertificate();
    return () => {
      if (blobUrl) URL.revokeObjectURL(blobUrl);
    };
  }, []);

  const loadCertificate = async () => {
    setLoading(true);
    setError(null);
    setBlobUrl(null);

    try {
      const mediaId = await getCertificateMediaId(instituteId);
      if (!mediaId) {
        setError("No certificate found.");
        setLoading(false);
        return;
      }

      const fileBlob = await PreviewFile(String(mediaId));
      if (fileBlob instanceof Blob) {
        const url = URL.createObjectURL(fileBlob);
        setBlobUrl(url);
      } else {
        setError("Failed to load certificate preview.");
      }
    } catch (err) {
      setError("Failed to fetch certificate.");
    }

    setLoading(false);
  };

  const downloadCertificate = async () => {
    setDownloadLoader(true);

    try {
      const mediaId = await getCertificateMediaId(instituteId);
      if (!mediaId) {
        setDownloadLoader(false);
        return;
      }

      const fileBlob = await PreviewFile(String(mediaId));
      if (!(fileBlob instanceof Blob)) {
        setDownloadLoader(false);
        return;
      }

      const url = URL.createObjectURL(fileBlob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "certificate.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();

      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
    }

    setDownloadLoader(false);
  };

  if (instituteData?.statusISAR !== "accepted") {
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
        }}
      >
        <Typography variant="h5">No Certificate Found</Typography>
      </Box>
    );
  }

  return (
    <Grid container direction="column" spacing={3} mt={5}>
      <Grid item xs={12}>
        <Typography component="h1" variant="h5" sx={{ color: "#999" }}>
          Certificate
        </Typography>
      </Grid>

      {/* DOWNLOAD BUTTON */}
      <Grid item xs={12}>
        <Button
          variant="outlined"
          startIcon={
            downloadLoader ? <CircularProgress size={20} /> : <DownloadIcon />
          }
          disabled={downloadLoader}
          sx={{
            borderColor: "#1F3C88",
            color: "#1F3C88",
            textTransform: "none",
            paddingX: 2.5,
            borderRadius: "8px",
          }}
          onClick={downloadCertificate}
        >
          {downloadLoader ? "Downloading..." : "Download Certificate"}
        </Button>
      </Grid>

      {/* INLINE PREVIEW */}
      <Grid item xs={12}>
        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
            <CircularProgress size={50} />
          </Box>
        )}

        {!loading && error && (
          <Typography color="error" sx={{ mt: 2 }}>
            {error}
          </Typography>
        )}

        {!loading && blobUrl && (
          <iframe
            src={blobUrl}
            style={{
              width: "100%",
              height: "80vh",
              border: "1px solid #ccc",
              borderRadius: "8px",
            }}
          />
        )}
      </Grid>
    </Grid>
  );
}
