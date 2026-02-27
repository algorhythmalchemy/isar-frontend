import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Typography,
  Box,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Card,
  CardContent,
  Chip,
  Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import PersonIcon from "@mui/icons-material/Person";
import WorkIcon from "@mui/icons-material/Work";
import SchoolIcon from "@mui/icons-material/School";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { useDispatch } from "react-redux";
import { setLoader } from "@/store/uiHelperSlice";
import {
  getApprovedMentorList,
  getMentorDetails,
  requestMentorShip,
} from "@/lib/axiosApiServices";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/context/AuthContext";

// Helper component to display a label-value pair
const DetailRow = ({ label, value }) => (
  <Box sx={{ mb: 1.5 }}>
    <Typography variant="caption" color="textSecondary" display="block">
      {label}
    </Typography>
    <Typography variant="body2" fontWeight="500">
      {value || "N/A"}
    </Typography>
  </Box>
);

// Helper to format address
const AddressCard = ({ title, addressObj }) => {
  if (!addressObj) return null;
  return (
    <Card variant="outlined" sx={{ mb: 2, bgcolor: "#f9f9f9" }}>
      <CardContent sx={{ py: 1.5, "&:last-child": { pb: 1.5 } }}>
        <Typography
          variant="subtitle2"
          gutterBottom
          sx={{ color: "primary.main" }}
        >
          {title}
        </Typography>
        <Typography variant="body2">
          {addressObj.addressLine}, {addressObj.city}
        </Typography>
        <Typography variant="body2">
          {addressObj.district?.districtName}, {addressObj.state?.stateName} -{" "}
          {addressObj.pincode}
        </Typography>
      </CardContent>
    </Card>
  );
};

const MentorSupport = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { notify } = useNotifier();

  // State
  const [mentorList, setMentorList] = useState([]);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { userInfo, instituteData, loading } = useAuth();
  const instituteId = userInfo?.instituteId;

  // --- API Calls ---

  const fetchMentors = async () => {
    if (!userInfo?.instituteId) return;

    dispatch(setLoader(true));
    try {
      const res = await getApprovedMentorList(userInfo.instituteId, page, size);
      const records = res?.data?.records || [];
      setMentorList(records);
    } catch (err) {
      console.error(err);
      notify({ message: t("Failed to fetch mentor list"), variant: "error" });
    } finally {
      dispatch(setLoader(false));
    }
  };

  useEffect(() => {
    fetchMentors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, size]);

  const handleView = async (id) => {
    dispatch(setLoader(true));
    try {
      const res = await getMentorDetails(id);
      // The API returns an array based on your JSON "data": [{...}]
      // We take the first item if it's an array, otherwise the object itself
      const mentorData = Array.isArray(res?.data) ? res.data[0] : res;

      if (mentorData) {
        setSelectedMentor(mentorData);
        setIsModalOpen(true);
      } else {
        notify({
          message: t("No details found for this mentor"),
          variant: "warning",
        });
      }
    } catch (err) {
      console.error(err);
      notify({
        message: t("Failed to fetch mentor details"),
        variant: "error",
      });
    } finally {
      dispatch(setLoader(false));
    }
  };

  const handleRequest = async (mentor) => {
    dispatch(setLoader(true));

    try {
      const mentorId = mentor?.userId;
      const instituteId = userInfo?.instituteId;

      if (!mentorId || !instituteId) {
        notify({
          message: "Invalid mentor or institute ID",
          variant: "error",
        });
        return;
      }

      const response = await requestMentorShip(mentorId, instituteId);

      if (response?.status === "success") {
        notify({
          message: t("Mentorship request sent successfully"),
          variant: "success",
        });
      } else {
        notify({
          message: response?.message || t("Request failed"),
          variant: "warning",
        });
      }
    } catch (error) {
      console.error("Request error:", error);
      notify({
        message: t("Failed to send mentorship request"),
        variant: "error",
      });
    } finally {
      dispatch(setLoader(false));
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedMentor(null);
  };

  const isAnyAccepted = mentorList.some(
    (mentor) => mentor.instituteStatus?.toUpperCase() === "ACCEPT",
  );

  return (
    <Grid container direction={"column"} spacing={3}>
      {/* --- Header --- */}
      <Grid item>
        <Typography variant="h5" fontWeight="bold">
          {t("Mentor Support")}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          {t("View approved mentors and request support.")}
        </Typography>
      </Grid>

      {/* --- Table Section --- */}
      <Grid item>
        <TableContainer
          component={Paper}
          elevation={2}
          sx={{ borderRadius: 2 }}
        >
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: "#f5f5f5" }}>
                <TableCell sx={{ fontWeight: "bold" }}>{t("Name")}</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>{t("Email")}</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>
                  {t("Mobile No.")}
                </TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center">
                  {t("Actions")}
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {mentorList.length > 0 ? (
                [...mentorList]
                  .sort((a, b) => {
                    const statusA = a.instituteStatus?.toUpperCase();
                    const statusB = b.instituteStatus?.toUpperCase();

                    if (statusA === "ACCEPT" && statusB !== "ACCEPT") return -1;
                    if (statusA !== "ACCEPT" && statusB === "ACCEPT") return 1;
                    return 0;
                  })
                  .map((row, index) => {
                    const status = row.instituteStatus?.toUpperCase(); // normalize to uppercase

                    let actionButton = null;

                    if (status === "ACCEPT") {
                      actionButton = (
                        <Button
                          variant="contained"
                          size="small"
                          color="success"
                          disabled
                        >
                          {t("Accepted")}
                        </Button>
                      );
                    } else if (!isAnyAccepted && status === "NOT_REQUEST") {
                      actionButton = (
                        <Button
                          variant="outlined"
                          size="small"
                          color="secondary"
                          onClick={() => handleRequest(row)}
                        >
                          {t("Request")}
                        </Button>
                      );
                    }

                    return (
                      <TableRow key={row.userId || index} hover>
                        <TableCell>{row.name || "N/A"}</TableCell>
                        <TableCell>{row.emailId || "N/A"}</TableCell>
                        <TableCell>{row.mobile || "N/A"}</TableCell>
                        <TableCell align="center">
                          <Box
                            sx={{
                              display: "flex",
                              gap: 1,
                              justifyContent: "center",
                            }}
                          >
                            <Button
                              variant="contained"
                              size="small"
                              onClick={() => handleView(row.userId)}
                              sx={{ textTransform: "none" }}
                            >
                              {t("View")}
                            </Button>
                            {actionButton}
                          </Box>
                        </TableCell>
                      </TableRow>
                    );
                  })
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                    <Typography color="textSecondary">
                      {t("No approved mentors found.")}
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>

      {/* --- Detail View Modal --- */}
      <Dialog
        open={isModalOpen}
        onClose={handleCloseModal}
        maxWidth="lg"
        fullWidth
        scroll="paper"
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            bgcolor: "#f5f5f5",
          }}
        >
          <Typography variant="h6">{t("Mentor Profile Details")}</Typography>
          <IconButton onClick={handleCloseModal} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ p: 4, bgcolor: "#fafafa" }}>
          {selectedMentor && (
            <Grid container spacing={4}>
              {/* ================= PERSONAL DETAILS (FULL WIDTH) ================= */}
              <Grid item xs={12} md={6}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    border: "1px solid #e0e0e0",
                    height: "100%",
                  }}
                >
                  <Box display="flex" alignItems="center" gap={1} mb={3}>
                    <PersonIcon color="primary" />
                    <Typography variant="h6" fontWeight={600}>
                      {t("Personal Details")}
                    </Typography>
                  </Box>

                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6} md={3}>
                      <DetailRow
                        label={t("Full Name")}
                        value={selectedMentor.mentorName}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <DetailRow
                        label={t("Email")}
                        value={selectedMentor.emailId}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <DetailRow
                        label={t("Mobile No")}
                        value={selectedMentor.mobileNo}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <DetailRow
                        label={t("Date of Birth")}
                        value={selectedMentor.dob}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <DetailRow
                        label={t("Gender")}
                        value={selectedMentor.gender}
                      />
                    </Grid>
                  </Grid>

                  {/* Addresses */}
                  {selectedMentor.address?.length > 0 && (
                    <>
                      <Divider sx={{ my: 3 }} />
                      <Typography variant="subtitle1" fontWeight={600} mb={2}>
                        {t("Addresses")}
                      </Typography>

                      <Grid container spacing={2}>
                        {selectedMentor.address.map((addr) => (
                          <Grid item xs={12} md={6} key={addr.id}>
                            <AddressCard
                              title={
                                addr.addressType === "PRESENT"
                                  ? "Present Address"
                                  : "Permanent Address"
                              }
                              addressObj={addr}
                            />
                          </Grid>
                        ))}
                      </Grid>
                    </>
                  )}
                </Paper>
              </Grid>

              {/* ================= PROFESSIONAL INFO ================= */}
              <Grid item xs={12} md={6}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    border: "1px solid #e0e0e0",
                    height: "100%",
                  }}
                >
                  <Box display="flex" alignItems="center" gap={1} mb={3}>
                    <SchoolIcon color="primary" />
                    <Typography variant="h6" fontWeight={600}>
                      {t("Professional Information")}
                    </Typography>
                  </Box>

                  {selectedMentor.professionalDetails ? (
                    <Grid container spacing={2}>
                      <Grid item xs={12}>
                        <DetailRow
                          label={t("Institution")}
                          value={
                            selectedMentor.professionalDetails.institutionName
                          }
                        />
                      </Grid>

                      <Grid item xs={12}>
                        <DetailRow
                          label={t("Designation")}
                          value={
                            selectedMentor.professionalDetails.designation
                              ?.highestDesignationName
                          }
                        />
                      </Grid>

                      <Grid item xs={6}>
                        <DetailRow
                          label={t("Experience")}
                          value={`${selectedMentor.professionalDetails.totalExpYears || 0} Yrs ${
                            selectedMentor.professionalDetails.totalExpMonths ||
                            0
                          } Mos`}
                        />
                      </Grid>

                      <Grid item xs={6}>
                        <DetailRow
                          label={t("Status")}
                          value={
                            selectedMentor.professionalDetails.currentStatus
                          }
                        />
                      </Grid>

                      <Grid item xs={12}>
                        <DetailRow
                          label={t("Field Specialization")}
                          value={
                            selectedMentor.professionalDetails
                              .fieldSpecialisation?.fieldSpecializationName
                          }
                        />
                      </Grid>

                      <Grid item xs={12}>
                        <DetailRow
                          label={t("Subject Specialization")}
                          value={
                            selectedMentor.professionalDetails
                              .subjectSpecialisation?.subSpecializationName
                          }
                        />
                      </Grid>

                      <Grid item xs={6}>
                        <DetailRow
                          label={t("Grade")}
                          value={selectedMentor.professionalDetails.grade}
                        />
                      </Grid>

                      <Grid item xs={6}>
                        <DetailRow
                          label={t("CGPA")}
                          value={selectedMentor.professionalDetails.cgpa}
                        />
                      </Grid>
                    </Grid>
                  ) : (
                    <Typography variant="body2">
                      {t("No professional details available.")}
                    </Typography>
                  )}
                </Paper>
              </Grid>

              {/* ================= ASSESSMENT EXPERIENCE ================= */}
              <Grid item xs={12} md={6}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    border: "1px solid #e0e0e0",
                    height: "100%",
                  }}
                >
                  <Box display="flex" alignItems="center" gap={1} mb={3}>
                    <WorkIcon color="primary" />
                    <Typography variant="h6" fontWeight={600}>
                      {t("Assessment Experience")}
                    </Typography>
                  </Box>

                  {selectedMentor.assessmentExperiences ? (
                    <>
                      <Box mb={3}>
                        <Typography variant="caption" color="textSecondary">
                          {t("NAAC Assessor")}
                        </Typography>
                        <Box mt={1}>
                          <Chip
                            label={
                              selectedMentor.assessmentExperiences
                                .isNaacAssessor
                                ? "Yes"
                                : "No"
                            }
                            color={
                              selectedMentor.assessmentExperiences
                                .isNaacAssessor
                                ? "success"
                                : "default"
                            }
                          />
                        </Box>
                      </Box>

                      {selectedMentor.assessmentExperiences.isNaacAssessor && (
                        <>
                          <DetailRow
                            label={t("Training Type")}
                            value={
                              selectedMentor.assessmentExperiences.trainingType
                            }
                          />
                          <DetailRow
                            label={t("Total RAF Visits")}
                            value={
                              selectedMentor.assessmentExperiences
                                .rafVisitsTotal
                            }
                          />
                        </>
                      )}

                      <Divider sx={{ my: 2 }} />

                      <Box mb={2}>
                        <Typography variant="caption" color="textSecondary">
                          {t("IQAC Coordinator")}
                        </Typography>
                        <Box mt={1}>
                          <Chip
                            label={
                              selectedMentor.assessmentExperiences
                                .isIqacCoordinator
                                ? "Yes"
                                : "No"
                            }
                            color={
                              selectedMentor.assessmentExperiences
                                .isIqacCoordinator
                                ? "primary"
                                : "default"
                            }
                            variant="outlined"
                          />
                        </Box>
                      </Box>

                      {selectedMentor.assessmentExperiences
                        .isIqacCoordinator && (
                        <>
                          <DetailRow
                            label={t("Institution")}
                            value={
                              selectedMentor.assessmentExperiences
                                .iqacInstitutionName
                            }
                          />
                          <DetailRow
                            label={t("Duration (Months)")}
                            value={
                              selectedMentor.assessmentExperiences.iqacDuration
                            }
                          />
                        </>
                      )}
                    </>
                  ) : (
                    <Typography variant="body2">
                      {t("No assessment experience data.")}
                    </Typography>
                  )}
                </Paper>
              </Grid>
            </Grid>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCloseModal} color="inherit">
            {t("Close")}
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              handleRequest(selectedMentor);
              handleCloseModal();
            }}
          >
            {t("Request Support")}
          </Button>
        </DialogActions>
      </Dialog>
    </Grid>
  );
};

export default MentorSupport;
