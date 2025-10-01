"use client";
import { useState } from "react";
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
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
} from "@mui/material";

const meetingDates = {
  meetingDate1: "2025-09-22T00:00:00",
  meetingDate2: "2025-09-23T00:00:00",
  meetingDate3: "2025-09-24T00:00:00",
  meetingDate4: "2025-09-30T00:00:00",
};

export default function MeetingDates() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [confirmDate, setConfirmDate] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleSelect = (date) => {
    setSelectedDate(date);
    setOpenDialog(true);
  };

  const handleClose = () => {
    setOpenDialog(false);
  };
  const rows = [
    { asheid: "C-12323", meetingDate: "2025-09-22T00:00:00", status: true },
  ];
  const handleConfirm = () => {
    setOpenDialog(false);
    setConfirmDate(true);
    // Add your confirmation logic here
    console.log("Confirmed date:", selectedDate);
  };

  return (
    <Container maxWidth="lg">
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
        {!confirmDate && (
          <>
            {/* Header Section */}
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

            {/* Date Cards Grid */}
            <Box sx={{ width: "100%", maxWidth: 900 }}>
              <Grid
                container
                spacing={{ xs: 2, sm: 3, md: 4 }}
                justifyContent="center"
                alignItems="stretch"
              >
                {Object.values(meetingDates).map((date, index) => {
                  const d = new Date(date);
                  const isSelected = selectedDate === date;
                  return (
                    <Grid
                      item
                      xs={12}
                      sm={6}
                      md={3}
                      key={index}
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                      }}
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
                          position: "relative",
                          overflow: "visible",

                          // Default state
                          boxShadow: isSelected ? 4 : 2,
                          border: isSelected ? 2 : 1,
                          borderColor: isSelected ? "primary.main" : "divider",
                          backgroundColor: isSelected
                            ? "primary.50"
                            : "background.paper",

                          // Hover effects
                          "&:hover": {
                            transform: "translateY(-4px)",
                            boxShadow: 6,
                            borderColor: isSelected
                              ? "primary.main"
                              : "primary.light",
                          },

                          // Active state
                          "&:active": {
                            transform: "translateY(-2px)",
                          },
                        }}
                        onClick={() => handleSelect(date)}
                        elevation={isSelected ? 4 : 2}
                      >
                        <CardContent
                          sx={{
                            textAlign: "center",
                            flexGrow: 1,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            py: { xs: 2, sm: 3 },
                            px: 2,
                          }}
                        >
                          <Typography
                            variant="caption"
                            sx={{
                              fontSize: { xs: "0.75rem", sm: "0.875rem" },
                              fontWeight: 600,
                              color: isSelected
                                ? "primary.main"
                                : "text.secondary",
                              letterSpacing: 1,
                              mb: 1,
                            }}
                          >
                            {format(d, "MMM").toUpperCase()}
                          </Typography>

                          <Typography
                            variant="h2"
                            sx={{
                              fontSize: {
                                xs: "2.5rem",
                                sm: "3rem",
                                md: "2.5rem",
                              },
                              fontWeight: 800,
                              lineHeight: 1,
                              color: isSelected
                                ? "primary.main"
                                : "text.primary",
                              mb: 1,
                            }}
                          >
                            {format(d, "dd")}
                          </Typography>

                          <Typography
                            variant="subtitle1"
                            sx={{
                              fontSize: { xs: "0.875rem", sm: "1rem" },
                              fontWeight: 500,
                              color: isSelected
                                ? "primary.main"
                                : "text.secondary",
                            }}
                          >
                            {format(d, "EEE")}
                          </Typography>
                        </CardContent>

                        <CardActions
                          sx={{
                            justifyContent: "center",
                            pb: { xs: 2, sm: 2.5 },
                            px: 2,
                          }}
                        >
                          <Button
                            variant={isSelected ? "contained" : "outlined"}
                            color="primary"
                            size={isMobile ? "medium" : "small"}
                            sx={{
                              px: { xs: 3, sm: 2.5 },
                              py: 1,
                              borderRadius: 2,
                              fontWeight: 600,
                              textTransform: "none",
                              minWidth: { xs: 100, sm: 80 },
                              boxShadow: isSelected ? 2 : 0,
                              "&:hover": {
                                boxShadow: isSelected ? 4 : 1,
                              },
                            }}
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
          PaperProps={{
            sx: {
              borderRadius: 3,
              mx: 2,
            },
          }}
        >
          <DialogTitle
            sx={{
              textAlign: "center",
              pb: 2,
              fontSize: { xs: "1.25rem", sm: "1.5rem" },
              fontWeight: 600,
            }}
          >
            Confirm Meeting Date
          </DialogTitle>

          <DialogContent sx={{ px: 3, pb: 2 }}>
            <Typography
              sx={{
                textAlign: "center",
                fontSize: { xs: "1rem", sm: "1.125rem" },
                lineHeight: 1.6,
              }}
            >
              Are you sure you want to select{" "}
              <Typography
                component="span"
                sx={{
                  fontWeight: 700,
                  color: "primary.main",
                }}
              >
                {selectedDate &&
                  format(new Date(selectedDate), "MMMM dd, yyyy (EEEE)")}
              </Typography>
              ?
            </Typography>
          </DialogContent>

          <DialogActions
            sx={{
              justifyContent: "center",
              gap: 2,
              pb: 3,
              px: 3,
            }}
          >
            <Button
              onClick={handleClose}
              variant="outlined"
              size="large"
              sx={{
                px: 4,
                py: 1,
                borderRadius: 2,
                textTransform: "none",
                fontWeight: 600,
                minWidth: 100,
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={handleConfirm}
              size="large"
              sx={{
                px: 4,
                py: 1,
                borderRadius: 2,
                textTransform: "none",
                fontWeight: 600,
                minWidth: 100,
                boxShadow: 2,
                "&:hover": {
                  boxShadow: 4,
                },
              }}
            >
              Confirm
            </Button>
          </DialogActions>
        </Dialog>
        {confirmDate && (
          <>
          <Typography variant="h5" fontWeight={500}> <strong>Schedule Meeting Details</strong> </Typography>
            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 350 }} aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell>Asheid </TableCell>
                    <TableCell>Meeting Date</TableCell>
                    <TableCell>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rows.map((row) => (
                    <TableRow
                      key={row.asheid}
                      sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                    >
                      <TableCell component="th" scope="row">
                        {row.asheid}
                      </TableCell>
                      <TableCell>{row.meetingDate}</TableCell>
                      <TableCell><Button variant="contained" disabled={!row.status}>
                        Join Meeting
                        </Button></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        )}
      </Box>
    </Container>
  );
}
