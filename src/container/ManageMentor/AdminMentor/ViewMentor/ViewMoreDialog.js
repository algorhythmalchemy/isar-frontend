import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Grid,
  Paper,
  Box,
  Divider,
  Chip,
  Button,
  IconButton,
  CircularProgress,
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import SchoolIcon from "@mui/icons-material/School";
import WorkIcon from "@mui/icons-material/Work";
import CloseIcon from "@mui/icons-material/Close";

import {
  acceptMentor,
  rejectMentor,
} from "../../../../store/mentor/mentorThunks";
import { closeViewMoreDialog } from "../../../../store/mentor/mentorSlice";
import useNotifier from "../../../../components/NotifierProvider/useNotifier";

// 🔹 Reusable Components
const DetailRow = ({ label, value }) => (
  <Box>
    <Typography variant="caption" color="text.secondary">
      {label}
    </Typography>
    <Typography variant="body2" fontWeight={500}>
      {value || "-"}
    </Typography>
  </Box>
);

const AddressCard = ({ title, addressObj }) => (
  <Paper
    variant="outlined"
    sx={{ p: 2, borderRadius: 2, backgroundColor: "#fafafa" }}
  >
    <Typography fontWeight={600} color="primary" mb={1}>
      {title}
    </Typography>
    <Typography variant="body2">
      {addressObj.addressLine}, {addressObj.city}, {addressObj.state?.stateName}{" "}
      - {addressObj.pincode}
    </Typography>
  </Paper>
);

export const ViewMoreDialog = ({ buttonDisable }) => {
  const dispatch = useDispatch();
  const { notify } = useNotifier();

  const { loading, viewMoreRecords, isDialogOpen } = useSelector(
    (state) => state.mentor,
  );

  // ✅ Accept
  const handleAccept = async (id) => {
    try {
      const res = await dispatch(acceptMentor(id));
      if (res) {
        notify({
          message: res.data?.message,
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "center" },
        });
      }
    } catch {
      notify({ message: "Failed to accept mentor", variant: "error" });
    }
  };

  // ❌ Reject
  const handleReject = async (id) => {
    try {
      const res = await dispatch(rejectMentor(id));
      if (res) {
        notify({
          message: res.data?.message,
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "center" },
        });
      }
    } catch {
      notify({ message: "Failed to reject mentor", variant: "error" });
    }
  };

  return (
    <Dialog
      open={isDialogOpen && !!viewMoreRecords}
      onClose={() => dispatch(closeViewMoreDialog())}
      maxWidth="lg"
      fullWidth
      scroll="paper"
    >
      {/* 🔹 Header */}
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          bgcolor: "#f5f5f5",
        }}
      >
        <Typography variant="h6">Mentor Profile Details</Typography>
        <IconButton onClick={() => dispatch(closeViewMoreDialog())}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      {/* 🔹 Body */}
      <DialogContent dividers sx={{ p: 4, bgcolor: "#fafafa" }}>
        {loading ? (
          <Box textAlign="center">
            <CircularProgress />
          </Box>
        ) : (
          <Grid container spacing={4}>
            {/* ================= PERSONAL ================= */}
            <Grid item xs={12} md={6}>
              <Paper
                sx={{ p: 3, borderRadius: 3, border: "1px solid #e0e0e0" }}
              >
                <Box display="flex" gap={1} mb={3}>
                  <PersonIcon color="primary" />
                  <Typography variant="h6">Personal Details</Typography>
                </Box>

                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <DetailRow
                      label="Full Name"
                      value={viewMoreRecords?.mentorName}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <DetailRow label="Email" value={viewMoreRecords?.emailId} />
                  </Grid>
                  <Grid item xs={6}>
                    <DetailRow
                      label="Mobile"
                      value={viewMoreRecords?.mobileNo}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <DetailRow label="DOB" value={viewMoreRecords?.dob} />
                  </Grid>
                  <Grid item xs={6}>
                    <DetailRow label="Gender" value={viewMoreRecords?.gender} />
                  </Grid>
                </Grid>

                {/* Addresses */}
                {viewMoreRecords?.address?.length > 0 && (
                  <>
                    <Divider sx={{ my: 3 }} />
                    <Typography fontWeight={600}>Addresses</Typography>

                    <Grid container spacing={2} mt={1}>
                      {viewMoreRecords.address.map((addr) => (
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

            {/* ================= PROFESSIONAL ================= */}
            <Grid item xs={12} md={6}>
              <Paper
                sx={{ p: 3, borderRadius: 3, border: "1px solid #e0e0e0" }}
              >
                <Box display="flex" gap={1} mb={3}>
                  <SchoolIcon color="primary" />
                  <Typography variant="h6">Professional Information</Typography>
                </Box>

                <DetailRow
                  label="Institution"
                  value={viewMoreRecords?.professionalDetails?.institutionName}
                />

                <DetailRow
                  label="Designation"
                  value={
                    viewMoreRecords?.professionalDetails?.designation
                      ?.highestDesignationName
                  }
                />

                <DetailRow
                  label="Experience"
                  value={`${viewMoreRecords?.professionalDetails?.totalExpYears || 0} Yrs ${
                    viewMoreRecords?.professionalDetails?.totalExpMonths || 0
                  } Mos`}
                />

                <DetailRow
                  label="Status"
                  value={viewMoreRecords?.professionalDetails?.currentStatus}
                />

                <DetailRow
                  label="Field Specialization"
                  value={
                    viewMoreRecords?.professionalDetails?.fieldSpecialisation
                      ?.fieldSpecializationName
                  }
                />

                <DetailRow
                  label="Subject Specialization"
                  value={
                    viewMoreRecords?.professionalDetails?.subjectSpecialisation
                      ?.subSpecializationName
                  }
                />

                <DetailRow
                  label="Grade"
                  value={viewMoreRecords?.professionalDetails?.grade}
                />

                <DetailRow
                  label="CGPA"
                  value={viewMoreRecords?.professionalDetails?.cgpa}
                />
              </Paper>
            </Grid>

            {/* ================= ASSESSMENT ================= */}
            <Grid item xs={12} md={6}>
              <Paper
                sx={{ p: 3, borderRadius: 3, border: "1px solid #e0e0e0" }}
              >
                <Box display="flex" gap={1} mb={3}>
                  <WorkIcon color="primary" />
                  <Typography variant="h6">Assessment Experience</Typography>
                </Box>

                <Typography variant="caption">NAAC Assessor</Typography>
                <Box mt={1} mb={2}>
                  <Chip
                    label={
                      viewMoreRecords?.assessmentExperiences?.isNaacAssessor
                        ? "Yes"
                        : "No"
                    }
                    color={
                      viewMoreRecords?.assessmentExperiences?.isNaacAssessor
                        ? "success"
                        : "default"
                    }
                  />
                </Box>

                {viewMoreRecords?.assessmentExperiences?.isNaacAssessor && (
                  <>
                    <DetailRow
                      label="Training Type"
                      value={
                        viewMoreRecords?.assessmentExperiences?.trainingType
                      }
                    />
                    <DetailRow
                      label="Total RAF Visits"
                      value={
                        viewMoreRecords?.assessmentExperiences?.rafVisitsTotal
                      }
                    />
                  </>
                )}

                <Divider sx={{ my: 2 }} />

                <Typography variant="caption">IQAC Coordinator</Typography>
                <Box mt={1}>
                  <Chip
                    label={
                      viewMoreRecords?.assessmentExperiences?.isIqacCoordinator
                        ? "Yes"
                        : "No"
                    }
                    color="primary"
                    variant="outlined"
                  />
                </Box>

                {viewMoreRecords?.assessmentExperiences?.isIqacCoordinator && (
                  <>
                    <DetailRow
                      label="Institution"
                      value={
                        viewMoreRecords?.assessmentExperiences
                          ?.iqacInstitutionName
                      }
                    />
                    <DetailRow
                      label="Duration"
                      value={
                        viewMoreRecords?.assessmentExperiences?.iqacDuration
                      }
                    />
                  </>
                )}
              </Paper>
            </Grid>
          </Grid>
        )}
      </DialogContent>

      {/* 🔹 Footer */}
      <DialogActions sx={{ p: 2 }}>
        {!buttonDisable && (
          <>
            <Button
              variant="contained"
              color="success"
              onClick={() => handleAccept(viewMoreRecords?.userId)}
            >
              Accept
            </Button>

            <Button
              variant="contained"
              color="error"
              onClick={() => handleReject(viewMoreRecords?.userId)}
            >
              Reject
            </Button>
          </>
        )}

        <Button onClick={() => dispatch(closeViewMoreDialog())}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};
