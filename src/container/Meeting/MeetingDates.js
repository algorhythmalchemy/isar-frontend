"use client";
import { useState, useEffect } from "react";
import { format } from "date-fns";
import {
  Card,
  CardContent,
  CardActions,
  Button,
  Typography,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Container,
  useTheme,
  useMediaQuery,
  Stack,
  CircularProgress,
} from "@mui/material";
import {
  getHeiMeetingDates,
  submitHeiMeetingDates,
} from "@/lib/axiosApiServices";
import { useAuth } from "@/context/AuthContext";

export default function MeetingDates() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [meetingDates, setMeetingDates] = useState([]);
  const [submittingDate, setSubmittingDate] = useState(false);
  const [finalMeetingDateSelected, setFinalMeetingDateSelected] = useState({});
  const [checkStatus, setCheckStatus] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(true);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  // ✅ Fetch meeting dates on component load
  useEffect(() => {
    const fetchHeiDate = async () => {
      try {
        setLoading(true);
        const res = await getHeiMeetingDates(InstId);
        if (res?.success === false) {
          setErrorMsg("Meeting dates are not yet available from the reviewer.");
          setMeetingDates([]);
          return;
        }

        if (res?.data) {
          const filteredDates = Object.entries(res.data)
            .filter(([key, value]) => key.startsWith("meetingDate") && value)
            .map(([_, value]) => value);

          setMeetingDates(filteredDates);
          setFinalMeetingDateSelected(res.data);
          setCheckStatus(res.data.status);
          setErrorMsg("");
        }
      } catch (error) {
        console.error("Error fetching meeting dates:", error);
        setErrorMsg("Something went wrong while fetching meeting dates.");
      } finally {
        setLoading(false);
      }
    };

    if (InstId) fetchHeiDate();
  }, [InstId]);

  // ✅ Date selection handler
  const handleSelect = (date) => {
    setSelectedDate(date);
    setOpenDialog(true);
  };

  const handleClose = () => setOpenDialog(false);

  // ✅ Confirm and submit selected date
  const handleConfirm = async () => {
    if (!selectedDate) return;
    setSubmittingDate(true);

    try {
      const payload = { instituteId: InstId, selectedDate };
      const res = await submitHeiMeetingDates(selectedDate);

      if (res?.success) {
        setCheckStatus("HEISELECTED");
        setFinalMeetingDateSelected((prev) => ({
          ...prev,
          finalMeetingDate: selectedDate,
        }));
      } else {
        setErrorMsg(res?.message || "Failed to submit meeting date.");
      }
    } catch (error) {
      console.error("Error submitting meeting date:", error);
      setErrorMsg("Something went wrong while submitting meeting date.");
    } finally {
      setSubmittingDate(false);
      setOpenDialog(false);
    }
  };

  return (
    <Container maxWidth="lg">
      {/* 🧭 Loading State */}
      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "40vh",
          }}
        >
          <CircularProgress />
        </Box>
      ) : errorMsg ? (
        /* 🟥 Error Message Card */
        <Card sx={{ p: 3, mt: 4, textAlign: "center" }}>
          <Typography color="error" variant="h6">
            {errorMsg}
          </Typography>
        </Card>
      ) : (
        /* ✅ Main Content */
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            py: { xs: 4, md: 6 },
            px: { xs: 2, sm: 3 },
            backgroundColor: "background.default",
          }}
        >
          {checkStatus !== "HEISELECTED" && (
            <>
              {/* Header */}
              <Box sx={{ textAlign: "center", mb: { xs: 4, md: 6 } }}>
                <Typography
                  variant={isMobile ? "h4" : "h3"}
                  gutterBottom
                  sx={{
                    fontWeight: 700,
                    color: "text.primary",
                    mb: 2,
                  }}
                >
                  Select Date for Meeting
                </Typography>
                <Typography
                  variant={isMobile ? "body1" : "h6"}
                  color="text.secondary"
                  sx={{ maxWidth: 400, mx: "auto" }}
                >
                  You can only choose one date
                </Typography>
              </Box>

              {/* Date Cards */}
              <Box sx={{ width: "100%", maxWidth: 900 }}>
                <Grid
                  container
                  spacing={{ xs: 2, sm: 3, md: 4 }}
                  justifyContent="center"
                  alignItems="stretch"
                >
                  {meetingDates.map((date, index) => {
                    const d = new Date(date);
                    const isSelected = selectedDate === date;
                    return (
                      <Grid
                        item
                        xs={12}
                        sm={6}
                        md={3}
                        key={index}
                        sx={{ display: "flex", justifyContent: "center" }}
                      >
                        <Card
                          sx={{
                            width: { xs: "100%", sm: 200, md: 180 },
                            maxWidth: 220,
                            height: { xs: 180, sm: 200, md: 180 },
                            borderRadius: { xs: 2, sm: 3 },
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            cursor: "pointer",
                            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                            border: isSelected
                              ? "2px solid green"
                              : "1px solid #ddd",
                            backgroundColor: isSelected
                              ? "rgba(0,255,0,0.05)"
                              : "background.paper",
                            boxShadow: isSelected ? 4 : 2,
                            "&:hover": {
                              transform: "translateY(-4px)",
                              boxShadow: 6,
                              borderColor: "green",
                            },
                          }}
                          onClick={() => handleSelect(date)}
                        >
                          <CardContent
                            sx={{
                              textAlign: "center",
                              flexGrow: 1,
                              display: "flex",
                              flexDirection: "column",
                              justifyContent: "center",
                            }}
                          >
                            <Typography
                              variant="caption"
                              sx={{
                                color: "text.secondary",
                                mb: 1,
                                fontWeight: 600,
                              }}
                            >
                              {format(d, "MMM").toUpperCase()}
                            </Typography>
                            <Typography
                              variant="h2"
                              sx={{ fontWeight: 800, color: "text.primary" }}
                            >
                              {format(d, "dd")}
                            </Typography>
                            <Typography
                              variant="subtitle1"
                              sx={{ color: "text.secondary" }}
                            >
                              {format(d, "EEE")}
                            </Typography>
                          </CardContent>
                          <CardActions sx={{ justifyContent: "center", pb: 2 }}>
                            <Button
                              variant={isSelected ? "contained" : "outlined"}
                              color="primary"
                              sx={{ borderRadius: 2 }}
                            >
                              {isSelected ? "Selected" : "Select"}
                            </Button>
                          </CardActions>
                        </Card>
                      </Grid>
                    );
                  })}
                </Grid>
              </Box>
            </>
          )}

          {/* Confirmation Dialog */}
          <Dialog
            open={openDialog}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
          >
            <DialogTitle sx={{ textAlign: "center", fontWeight: 600 }}>
              Confirm Meeting Date
            </DialogTitle>
            <DialogContent>
              <Typography align="center">
                Are you sure you want to select{" "}
                <Typography
                  component="span"
                  sx={{ color: "primary.main", fontWeight: 700 }}
                >
                  {selectedDate &&
                    format(new Date(selectedDate), "MMMM dd, yyyy (EEEE)")}
                </Typography>
                ?
              </Typography>
            </DialogContent>
            <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
              <Button variant="outlined" onClick={handleClose}>
                Cancel
              </Button>
              <Button
                variant="contained"
                onClick={handleConfirm}
                disabled={submittingDate}
              >
                {submittingDate ? "Submitting..." : "Confirm"}
              </Button>
            </DialogActions>
          </Dialog>

          {/* After Confirm */}
          {checkStatus === "HEISELECTED" && (
            <>
              <Typography variant="h5" fontWeight={600} mt={4} mb={2}>
                Scheduled Meeting Details
              </Typography>

              <Card
                sx={{
                  p: 3,
                  borderRadius: 3,
                  boxShadow: 3,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                }}
              >
                <Stack direction="row" spacing={2} alignItems="center">
                  <Typography variant="subtitle1" color="text.secondary">
                    Meeting Date:
                  </Typography>
                  <Typography variant="h6" fontWeight={600}>
                    {finalMeetingDateSelected?.finalMeetingDate
                      ? new Date(
                          finalMeetingDateSelected.finalMeetingDate
                        ).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })
                      : "-"}
                  </Typography>
                </Stack>

                <Button
                  variant="contained"
                  disabled
                  sx={{
                    textTransform: "none",
                    px: 6,
                    ml: 2,
                    borderRadius: 2,
                  }}
                >
                  Join Meeting
                </Button>
              </Card>
            </>
          )}
        </Box>
      )}
    </Container>
  );
}
