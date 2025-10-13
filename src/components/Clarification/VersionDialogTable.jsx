import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Box,
  Button,
  Divider,
  Grid,
} from "@mui/material";
import {
  PreviewFile,
  versionDataIRBAClarification,
} from "@/lib/axiosApiServices";
import useNotifier from "../NotifierProvider/useNotifier";
import { useSelector } from "react-redux";
import NaaCLoader from "../NaaCLoader";

//icons
import CloseIcon from "@mui/icons-material/Close";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { useTranslation } from "react-i18next";
import style from "@mui/system/style";

function FieldRenderer({ value }) {
  const [isPreviewing, setIsPreviewing] = useState(false);
  const { t } = useTranslation();
  const { notify } = useNotifier();

  const handlePreview = async (fileId, e) => {
    e.preventDefault();
    setIsPreviewing(true);

    try {
      const mediaId = String(fileId);

      if (!mediaId) {
        notify({
          message: "Invalid file reference.",
          variant: "warning",
          anchorOrigin: { vertical: "top", horizontal: "center" },
        });
        return;
      }
      const result = await PreviewFile(mediaId);
      if (result instanceof Blob) {
        const blobUrl = URL.createObjectURL(result);
        window.open(blobUrl, "_blank", "noopener,noreferrer");
      } else {
        notify({
          message: "File not available for preview.",
          variant: "warning",
          anchorOrigin: { vertical: "top", horizontal: "center" },
        });
      }
    } catch (err) {
      notify({
        message:
          err?.response?.data?.message ||
          err?.message ||
          "An unexpected server error occurred.",
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "center" },
      });
    } finally {
      setIsPreviewing(false);
    }
  };

  // 👉 check type of value
  if (typeof value === "string") {
    return <Typography variant="body2">{value}</Typography>;
  }

  if (typeof value === "number") {
    return <Typography variant="body2">{value}</Typography>;
  }

  if (value && typeof value === "object" && value.fileId) {
    return (
      <React.Fragment>
        {isPreviewing && <NaaCLoader />}
        <Button
          variant="outlined"
          size="small"
          endIcon={<OpenInNewIcon />}
          onClick={(e) => handlePreview(value.fileId, e)}
          disabled={isPreviewing}
        >
          {t("View_File")}
        </Button>
      </React.Fragment>
    );
  }

  // fallback if value is null or unexpected
  return (
    <Typography variant="body2">
      {value ? JSON.stringify(value) : "-"}
    </Typography>
  );
}

const VersionDialogTable = React.memo(
  ({
    open,
    handleClose,
    title,
    clarificationMessage,
    clarificationResponse,
    children,
    dataQuery,
    clarificationQuery,
  }) => {
    const [original, setOriginal] = useState({});
    const [clarifications, setClarifications] = useState([]);
    const { notify } = useNotifier();
    const institutionData = useSelector(
      (state) => state?.irbaClarification?.institutionData
    );
    const [loading, setLoading] = useState(false);
    const {
      status,
      viewOnly,
      number: clarificationVersion,
    } = useSelector((state) => state.irbaClarification.clarificationData);

    const getData = async () => {
      setLoading(true);
      try {
        const res = await versionDataIRBAClarification(
          dataQuery,
          clarificationQuery,
          institutionData?.instituteId
        );
        if (res?.data?.length) {
          setOriginal(res?.data[0]);
          // only keep entries where data is not null
          const filtered = res.data
            .slice(1)
            .filter((item) => item?.data !== null);
          // filtered.pop();
          setClarifications(filtered);
        }
      } catch (err) {
        notify({
          message:
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred.",
          variant: "error",
          anchorOrigin: { vertical: "top", horizontal: "center" },
        });
      } finally {
        setLoading(false);
      }
    };

    useEffect(() => {
      if (open) getData(); // fetch data only when dialog opens
    }, [open]);

    if (!open) return null; // render nothing if not open

    return (
      <Dialog open={open} fullWidth maxWidth="lg">
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6">{title}</Typography>
          <IconButton onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        {loading ? (
          <NaaCLoader />
        ) : (
          <DialogContent>
            <Box mb={2}>
              {/* Title Sections in Two Columns with Vertical Divider */}
              <Grid container spacing={2} alignItems="flex-start">
                {/* Original Data Block */}
                <Grid item xs={6}>
                  <Typography
                    variant="subtitle2"
                    sx={{ color: "#8e8e8e" }}
                    fontWeight="bold"
                  >
                    Original Data
                  </Typography>
                  <Divider sx={{ my: 1 }} />
                  <Box mt={1}>
                    <FieldRenderer value={original?.data} />
                  </Box>
                </Grid>

                {/* Vertical Divider */}
                <Divider orientation="vertical" flexItem sx={{ mx: 2 }} />

                {/* Current Version Block */}
                <Grid item xs={5}>
                  <Typography
                    variant="subtitle2"
                    sx={{ color: "#8e8e8e" }}
                    fontWeight="bold"
                  >
                    Current Version for the{" "}
                    <strong>
                      clarification version-{clarificationVersion}
                    </strong>
                  </Typography>
                  <Divider sx={{ my: 1 }} />
                  <Box mt={1}>{children}</Box>

                  {/* Clarification message */}
                  {clarificationMessage && (
                    <Typography
                      variant="body2"
                      sx={{ color: "green", mt: 1, wordBreak: "break-word" }}
                    >
                      <strong style={{ color: "#8e8e8e", fontWeight: "bold" }}>
                        You Asked Clarification:
                      </strong>

                      {clarificationMessage}
                    </Typography>
                  )}

                  {/* HEI reply */}
                  {clarificationResponse && (
                    <Typography
                      variant="body2"
                      sx={{ color: "blue", mt: 0.5, wordBreak: "break-word" }}
                    >
                      <strong style={{ color: "#8e8e8e", fontWeight: "bold" }}>
                        HEI Reply:
                      </strong>{" "}
                      {clarificationResponse}
                    </Typography>
                  )}
                </Grid>
              </Grid>

              {/* Horizontal Divider Between Top Block and Clarification Table */}
              <Divider sx={{ my: 3 }} />

              {/* Table Header */}
              <Box
                display="flex"
                alignItems="center"
                mb={1}
                px={1}
                sx={{ color: "#8e8e8e" }}
                fontWeight="bold"
              >
                <Box flex={1}>Clarification</Box>
                <Box flex={2}>You Asked Clarification</Box>
                <Box flex={2}>HEI Reply</Box>
                <Box flex={1}>Data</Box>
              </Box>

              {/* Clarification Rows */}
              {clarifications.map((ele, index) => (
                <Box
                  key={index}
                  display="flex"
                  justifyContent="space-between"
                  alignItems="flex-start"
                  px={1}
                  py={2}
                  sx={{
                    borderTop: "1px solid #e0e0e0",
                  }}
                >
                  {/* Clarification Number */}
                  <Box flex={1}>
                    <Typography variant="body2" fontWeight="bold">
                      Clarification-{index + 1}
                    </Typography>
                  </Box>

                  {/* You Asked Clarification */}
                  <Box flex={2}>
                    <Typography
                      variant="body2"
                      sx={{ color: "green", whiteSpace: "pre-wrap" }}
                    >
                      {ele?.clarificationMessage || "-"}
                    </Typography>
                  </Box>

                  {/* HEI Reply */}
                  <Box flex={2}>
                    <Typography
                      variant="body2"
                      sx={{ color: "blue", whiteSpace: "pre-wrap" }}
                    >
                      {ele?.clarificationResponse || "-"}
                    </Typography>
                  </Box>

                  {/* Data */}
                  <Box flex={1}>
                    {ele?.data ? <FieldRenderer value={ele.data} /> : "-"}
                  </Box>
                </Box>
              ))}
            </Box>
          </DialogContent>
        )}
      </Dialog>
    );
  }
);

export default VersionDialogTable;
