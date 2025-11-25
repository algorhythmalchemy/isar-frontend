import { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  CircularProgress,
  useTheme,
  Divider,
  Grid,
  Button,
  Avatar,
  Paper,
  Skeleton,
  Tooltip,
  Badge,
} from "@mui/material";
import {
  PictureAsPdf as PdfIcon,
  Receipt as ReceiptIcon,
  Info as InfoIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Save as SaveIcon,
} from "@mui/icons-material";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import {
  getInstituteIRBAReport,
  PreviewFilePdf,
  getPaymentDetailsMediaId,
} from "@/lib/axiosApiServices";
import { useAuth } from "@/context/AuthContext";
import { styled } from "@mui/material/styles";
import { useTranslation } from "react-i18next";
const STATUS_IMAGE_SIZE = 60;
const StatusBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    right: 10,
    top: 10,
    padding: "0 4px",
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
  },
}));

// const ExpandableCard = styled(Card)(({ theme }) => ({
//   transition: "all 0.3s ease",
//   "&:hover": {
//     transform: "translateY(-5px)",
//     boxShadow: theme.shadows[8],
//   },
// }));

const DetailItem = ({ label, value, icon }) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      mb: 1,
      width: "100%",
    }}
  >
    <Box sx={{ display: "flex", alignItems: "center" }}>
      {icon && <Box sx={{ mr: 1.5, color: "text.secondary" }}>{icon}</Box>}
      <Typography
        variant="h6"
        color="text.secondary"
        // sx={{ display: "block" }}
      >
        {label}
      </Typography>
    </Box>
    <Typography variant="h6" sx={{ textAlign: "right" }}>
      <strong>{value || "Not provided"}</strong>
    </Typography>
  </Box>
);

// const StatusIndicator = ({ status }) => {
//   const theme = useTheme();

//   const getStatusConfig = () => {
//     switch (status?.toLowerCase()) {
//       case "new":
//         return {
//           color: theme.palette.info.main,
//           icon: <InfoIcon fontSize="small" />,
//           label: "New",
//         };
//       case "saved":
//         return {
//           color: theme.palette.info.main,
//           icon: <SaveIcon fontSize="small" />,
//           label: "Saved",
//         };
//       case "paid":
//         return {
//           color: theme.palette.success.main,
//           icon: <CheckCircleIcon fontSize="small" />,
//           label: "Paid",
//         };
//       case "assigned":
//         return {
//           color: theme.palette.success.main,
//           icon: <CheckCircleIcon fontSize="small" />,
//           label: "Assigned",
//         };
//       case "under_review":
//         return {
//           color: theme.palette.warning.main,
//           icon: <InfoIcon fontSize="small" />,
//           label: "Under Review",
//         };
//       case "accepted":
//         return {
//           color: theme.palette.success.main,
//           icon: <CheckCircleIcon fontSize="small" />,
//           label: "Accepted",
//         };
//       case "rejected":
//         return {
//           color: theme.palette.error.main,
//           icon: <ErrorIcon fontSize="small" />,
//           label: "Rejected",
//         };
//       case "clarification_created":
//         return {
//           color: theme.palette.warning.main,
//           icon: <InfoIcon fontSize="small" />,
//           label: "Clarification Created",
//         };
//       case "clarification_required":
//         return {
//           color: theme.palette.warning.main,
//           icon: <InfoIcon fontSize="small" />,
//           label: "Clarification Required",
//         };

//       case "clarification_submitted":
//         return {
//           color: theme.palette.warning.main,
//           icon: <InfoIcon fontSize="small" />,
//           label: "Clarification Submitted",
//         };
//       case "clarification_under_review":
//         return {
//           color: theme.palette.warning.main,
//           icon: <InfoIcon fontSize="small" />,
//           label: "Clarification Under Review",
//         };
//       case "clarification_closed":
//         return {
//           color: theme.palette.success.main,
//           icon: <CheckCircleIcon fontSize="small" />,
//           label: "Clarification Closed",
//         };
//     }
//   };

//   const { color, label } = getStatusConfig();

//   return (
//     <Box sx={{ display: "flex", alignItems: "center" }}>
//       <Box
//         sx={{
//           width: 12,
//           height: 12,
//           borderRadius: "50%",
//           bgcolor: color,
//           mr: 1,
//           boxShadow: `0 0 8px ${color}`,
//         }}
//       />
//       <Typography variant="body2" sx={{ color, fontWeight: 600 }}>
//         {label}
//       </Typography>
//     </Box>
//   );
// };

const getStatusConfig = (status, theme) => {
  if (!status)
    return {
      color: theme.palette.text.secondary,
      icon: null,
      label: "Unknown",
      hasDot: true,
    };

  switch (status.toLowerCase()) {
    case "new":
      return {
        color: "#0D6EFD",
        icon: (
          <img
            src="/statusImages/new2.png"
            alt="new"
            style={{
              width: STATUS_IMAGE_SIZE,
              height: STATUS_IMAGE_SIZE,
              objectFit: "contain",
              display: "block",
            }}
          />
        ),
        label: "New",
        hasDot: false,
      };
    case "saved":
      return {
        color: "#FFC107",
        icon: (
          <img
            src="/statusImages/saved.png"
            alt="saved"
            style={{
              width: STATUS_IMAGE_SIZE,
              height: STATUS_IMAGE_SIZE,
              objectFit: "contain",
              display: "block",
            }}
          />
        ),
        label: "Saved",
        hasDot: false,
      };
    case "paid":
      return {
        color: "#198754",
        icon: (
          <img
            src="/statusImages/paid.png"
            alt="paid"
            style={{
              width: STATUS_IMAGE_SIZE,
              height: STATUS_IMAGE_SIZE,
              objectFit: "contain",
              display: "block",
            }}
          />
        ),
        label: "Paid",
        hasDot: false,
      };
    case "assigned":
      return {
        color: "#198754",
        icon: (
          <img
            src="/statusImages/assigned.png"
            alt="assigned"
            style={{
              width: STATUS_IMAGE_SIZE,
              height: STATUS_IMAGE_SIZE,
              objectFit: "contain",
              display: "block",
            }}
          />
        ),
        label: "Assigned",
        hasDot: false,
      };
    case "under_review":
      return {
        color: "#1D0A69",
        icon: (
          <img
            src="/statusImages/underReview.png"
            alt="under_review"
            style={{
              width: STATUS_IMAGE_SIZE,
              height: STATUS_IMAGE_SIZE,
              objectFit: "contain",
              display: "block",
            }}
          />
        ),
        label: "Under Review",
        hasDot: false,
      };
    case "accepted":
      return {
        color: "#000000",
        icon: (
          <img
            src="/statusImages/accepted.png"
            alt="accepted"
            style={{
              width: STATUS_IMAGE_SIZE,
              height: STATUS_IMAGE_SIZE,
              objectFit: "contain",
              display: "block",
            }}
          />
        ),
        label: "Accepted",
        hasDot: false, // image used, skip the small dot
      };
    case "rejected":
      return {
        color: "#DC3545",
        icon: (
          <img
            src="/statusImages/rejected.png"
            alt="rejected"
            style={{
              width: STATUS_IMAGE_SIZE,
              height: STATUS_IMAGE_SIZE,
              objectFit: "contain",
              display: "block",
            }}
          />
        ),
        label: "Rejected",
        hasDot: false,
      };
    case "clarification_created":
      return {
        color: "#606060",
        icon: (
          <img
            src="/statusImages/clarification_created.png"
            alt="calrification_created"
            style={{
              width: STATUS_IMAGE_SIZE,
              height: STATUS_IMAGE_SIZE,
              objectFit: "contain",
              display: "block",
            }}
          />
        ),
        label: "Clarification Created",
        hasDot: false,
      };
    case "clarification_required":
      return {
        color: "#162F6A",
        icon: (
          <img
            src="/statusImages/clarification_Required.png"
            alt="calrification_Required"
            style={{
              width: STATUS_IMAGE_SIZE,
              height: STATUS_IMAGE_SIZE,
              objectFit: "contain",
              display: "block",
            }}
          />
        ),
        label: "Clarification Required",
        hasDot: false,
      };
    case "clarification_submitted":
      return {
        color: "#198754",
        icon: (
          <img
            src="/statusImages/clarification_submitted2.png"
            alt="clarification_submitted2"
            style={{
              width: STATUS_IMAGE_SIZE,
              height: STATUS_IMAGE_SIZE,
              objectFit: "contain",
              display: "block",
            }}
          />
        ),
        label: "Clarification Submitted",
        hasDot: false,
      };
    case "clarification_under_review":
      return {
        color: "#214AAB",
        icon: (
          <img
            src="/statusImages/clarification_Under_Review.png"
            alt="clarification_Under_Review"
            style={{
              width: STATUS_IMAGE_SIZE,
              height: STATUS_IMAGE_SIZE,
              objectFit: "contain",
              display: "block",
            }}
          />
        ),
        label: "Clarification Under Review",
        hasDot: false,
      };
    case "clarification_closed":
      return {
        color: "#5279D7",
        icon: (
          <img
            src="/statusImages/clarification_Closed.png"
            alt="clarification_Closed"
            style={{
              width: STATUS_IMAGE_SIZE,
              height: STATUS_IMAGE_SIZE,
              objectFit: "contain",
              display: "block",
            }}
          />
        ),
        label: "Clarification Closed",
        hasDot: false,
      };
    default:
      return {
        color: "#606060",
        icon: (
          <img
            src="/statusImages/unknown.png"
            alt="unknown"
            style={{
              width: STATUS_IMAGE_SIZE,
              height: STATUS_IMAGE_SIZE,
              objectFit: "contain",
              display: "block",
            }}
          />
        ),
        label: status,
        hasDot: false,
      };
  }
};

const StatusIndicator = ({ status }) => {
  const theme = useTheme();
  const config = getStatusConfig(status, theme);
  const { color, icon, label, hasDot } = config;

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      {/* render small colored dot only when hasDot is true */}
      {hasDot ? (
        <Box
          sx={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            bgcolor: color,
            boxShadow: `0 0 8px ${color}`,
            flexShrink: 0,
          }}
        />
      ) : null}

      {/* icon/image */}
      <Box sx={{ display: "flex", alignItems: "center", mr: 0.5 }}>{icon}</Box>

      <Typography variant="h6" sx={{ color, fontWeight: 600 }}>
        {label}
      </Typography>
    </Box>
  );
};
const IRBAReportHEI = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const [error, setError] = useState(null);
  const [reportLoading, setReportLoading] = useState(false);
  const [hovered, setHovered] = useState(false);

  const { userInfo, instituteData, loading } = useAuth();
  const instituteId = userInfo?.instituteId;

  const handleViewReport = async () => {
    if (!instituteId) return;

    try {
      setReportLoading(true);
      const reportData = await getInstituteIRBAReport(instituteId);

      try {
        const result = await PreviewFilePdf(reportData.data);
        if (result instanceof Blob) {
          const blobUrl = URL.createObjectURL(result);
          window.open(blobUrl, "_blank", "noopener,noreferrer");
        } else {
          alert("File not available for preview.");
        }
      } catch (err) {
        console.error("Error previewing file:", err);
      }
    } catch (err) {
      console.error("Error fetching report:", err);
    } finally {
      setReportLoading(false);
    }
  };

  const handleViewReceipt = async () => {
    if (!instituteId) return;

    try {
      setReportLoading(true);
      const reportData = await getPaymentDetailsMediaId(instituteId);

      try {
        const result = await PreviewFilePdf(reportData);
        if (result instanceof Blob) {
          const blobUrl = URL.createObjectURL(result);
          window.open(blobUrl, "_blank", "noopener,noreferrer");
        } else {
          alert("File not available for preview.");
        }
      } catch (err) {
        console.error("Error previewing file:", err);
      }
    } catch (err) {
      console.error("Error fetching payment details:", err);
    } finally {
      setReportLoading(false);
    }
  };

  const renderActionButtons = () => {
    const status = instituteData?.status?.toLowerCase();

    // Statuses that should only show icon (no buttons)
    const iconOnlyStatuses = ["new", "saved", "rejected"];
    if (iconOnlyStatuses.includes(status)) {
      return null;
    }

    // Status that shows both buttons
    if (status === "accepted") {
      return (
        <>
          <Tooltip title="View payment receipt">
            <Button
              variant="outlined"
              startIcon={
                reportLoading ? (
                  <CircularProgress size={20} />
                ) : (
                  <ReceiptLongIcon />
                )
              }
              onClick={handleViewReceipt}
              disabled={reportLoading}
              size="medium"
              sx={{
                minWidth: 180,
                mr: 1,
                p: 1,
                borderRadius: 2,
                textTransform: "none",
              }}
            >
              {t("Payment Receipt")}
            </Button>
          </Tooltip>
          <Tooltip title="View IRBA report">
            <Button
              variant="outlined"
              startIcon={
                reportLoading ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  <AssignmentOutlinedIcon />
                )
              }
              onClick={handleViewReport}
              disabled={reportLoading}
              size="medium"
              sx={{
                minWidth: 180,
                p: 1,
                borderRadius: 2,
                textTransform: "none",
              }}
            >
              {t("IRBA Report")}
            </Button>
          </Tooltip>
        </>
      );
    }

    // All other statuses show only payment receipt button
    return (
      <Tooltip title="View payment receipt">
        <Button
          variant="outlined"
          startIcon={
            reportLoading ? <CircularProgress size={20} /> : <ReceiptLongIcon />
          }
          onClick={handleViewReceipt}
          disabled={reportLoading}
          size="small"
          sx={{ minWidth: 180 }}
        >
          {t("Payment Receipt")}
        </Button>
      </Tooltip>
    );
  };

  if (loading) {
    return (
      <Box sx={{ maxWidth: 1200, mx: "auto", my: 4, px: 2 }}>
        <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
            <Skeleton variant="circular" width={56} height={56} />
            <Box sx={{ ml: 2, flexGrow: 1 }}>
              <Skeleton variant="text" width="60%" height={32} />
              <Skeleton variant="text" width="40%" height={24} />
            </Box>
          </Box>
          <Grid container spacing={2}>
            {[...Array(4)].map((_, i) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={i}>
                <Skeleton variant="text" width="80%" height={20} />
                <Skeleton variant="text" width="60%" height={40} />
              </Grid>
            ))}
          </Grid>
          <Box sx={{ mt: 3, display: "flex", justifyContent: "flex-end" }}>
            <Skeleton
              variant="rectangular"
              width={120}
              height={40}
              sx={{ mr: 2 }}
            />
            <Skeleton variant="rectangular" width={120} height={40} />
          </Box>
        </Paper>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ maxWidth: 1200, mx: "auto", my: 4, px: 2 }}>
        <Paper
          elevation={3}
          sx={{ p: 3, borderRadius: 3, bgcolor: theme.palette.error.light }}
        >
          <Typography color="error" variant="h6" sx={{ mb: 1 }}>
            Error Loading Data
          </Typography>
          <Typography color="error">{error}</Typography>
          <Button
            variant="outlined"
            color="error"
            sx={{ mt: 2 }}
            onClick={() => window.location.reload()}
          >
            Try Again
          </Button>
        </Paper>
      </Box>
    );
  }

  if (!instituteData) {
    return (
      <Box sx={{ maxWidth: 1200, mx: "auto", my: 4, px: 2 }}>
        <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
          <Typography variant="h6" sx={{ mb: 1 }}>
            No Institute Data Available
          </Typography>
          <Typography color="text.secondary">
            We couldn't find any data for your institution.
          </Typography>
        </Paper>
      </Box>
    );
  }

  return (
    <Paper
      sx={{ width: "100%", overflow: "hidden", borderRadius: 2, boxShadow: 3 }}
    >
      {/* <Box sx={{ maxWidth: 1200, mx: "auto", my: 4, px: 2 }}> */}
      {/* <ExpandableCard
        elevation={hovered ? 6 : 3}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        sx={{
          borderRadius: 3,
          borderLeft: `4px solid ${theme.palette.primary.main}`,
          transition: "all 0.3s ease",
        }}
      > */}
      <Card
        variant="outlined"
        sx={{
          backgroundColor: "#FFFFFF",
          border: "2px solid #162F6A",
          borderRadius: "10px",
          padding: 2,
        }}
      >
        <CardContent>
          {/* Header Section */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "flex-start", sm: "center" },
              mb: 2,
              gap: 2,
            }}
          >
            {/* <Box sx={{ display: "flex", alignItems: "center" }}>
              <StatusBadge
                overlap="circular"
                anchorOrigin={{ vertical: "top", horizontal: "right" }}
              >
                <Avatar
                  sx={{
                    width: 56,
                    height: 56,
                    bgcolor: theme.palette.primary.main,
                    fontSize: "1.5rem",
                    mr: 2,
                  }}
                >
                  {instituteData?.nameOfInstitute?.charAt(0) || "N"}
                </Avatar>
              </StatusBadge>
            </Box> */}

            <Box sx={{ flexGrow: 1 }}>
              <Typography
                variant="h6"
                fontWeight="bold"
                sx={{ mb: 0.5, color: "#162F6A" }}
              >
                {instituteData?.nameOfInstitute || "Not provided"}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {t("TRACKING_ID")}:{" "}
                {instituteData?.instituteTrackingId || "N/A"}
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                gap: 1,
                width: { xs: "100%", sm: "auto" },
                mt: { xs: 2, sm: 0 },
              }}
            >
              {renderActionButtons()}
            </Box>
          </Box>

          {/* Details Section */}
          <Divider sx={{ my: 2 }} />
          <Grid container>
            <Grid size={{ xs: 12, sm: 5, md: 5 }}>
              <Grid container spacing={1} direction={"column"}>
                <Grid size={{ xs: 12, sm: 6, md: 12 }}>
                  <DetailItem
                    label={t("Institution_Type")}
                    value={instituteData?.institutionType}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 12 }}>
                  <DetailItem
                    label={t("Sub_Category")}
                    value={instituteData?.subCategory}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 12 }}>
                  <DetailItem
                    label={t("Institute_Discipline")}
                    value={instituteData?.instituteDiscipline}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 12 }}>
                  <DetailItem
                    label={t("Aishe_ID")}
                    value={instituteData?.mhrdAisheId}
                  />
                </Grid>
              </Grid>
            </Grid>

            <Grid
              size={{ xs: 1, sm: 1, md: 1 }}
              sx={{
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Divider orientation="vertical" flexItem />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              {/* Status Details */}
              <Card variant="contained">
                <Box
                  sx={{
                    bgcolor: "#f3f2f2ff",
                    p: 6,
                    borderRadius: 2,
                    mb: 2,
                  }}
                >
                  <Typography
                    variant="h5"
                    gutterBottom
                    textAlign={"center"}
                    sx={{ mb: 2 }}
                  >
                    <strong>{t("Application Status")}</strong>
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <StatusIndicator status={instituteData?.status} />
                  </Box>
                </Box>
              </Card>
            </Grid>
          </Grid>
        </CardContent>
        {/* </ExpandableCard> */}
      </Card>
      {/* </Box> */}
    </Paper>
  );
};

export default IRBAReportHEI;
