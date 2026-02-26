"use client";

import { Box, Grid, Paper, Typography, Divider, Chip } from "@mui/material";
import { useSelector } from "react-redux";
import BusinessIcon from "@mui/icons-material/Business";

// 🔹 Reusable Row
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

const MentorList = () => {
  const { viewMentorList } = useSelector((state) => state.mentor);

  if (!viewMentorList?.length) {
    return <Typography>No mentors found</Typography>;
  }

  return (
    <Box>
      <Typography variant="h6" mb={2} fontWeight={600}>
        Accepted Institutes
      </Typography>

      <Grid spacing={2}>
        {viewMentorList.map((mentor, index) => (
          <Grid item xs={12} key={mentor.id || index}>
            <Paper
              sx={{
                p: 3,
                borderRadius: 3,
                border: "1px solid #e0e0e0",
                transition: "0.3s",
                "&:hover": {
                  boxShadow: 3,
                },
              }}
            >
              {/* 🔹 Header */}
              <Box display="flex" justifyContent="space-between" mb={2}>
                <Box display="flex" gap={1}>
                  <BusinessIcon color="primary" />
                  <Typography fontWeight={600}>
                    {mentor?.basicDetails?.nameOfInstitute || "-"}
                  </Typography>
                </Box>

                <Chip
                  label={mentor?.status || "N/A"}
                  color={
                    mentor?.status === "ACCEPTED"
                      ? "success"
                      : mentor?.status === "REJECTED"
                        ? "error"
                        : "default"
                  }
                  size="small"
                />
              </Box>

              <Divider sx={{ mb: 2 }} />

              {/* 🔹 Body */}
              <Grid container spacing={6}>
                <Grid item xs={12}>
                  <DetailRow
                    label="Type"
                    value={mentor?.basicDetails?.institutionType}
                  />
                </Grid>
                <Grid item xs={12}>
                  <DetailRow
                    label="Name of Institute"
                    value={mentor?.basicDetails?.nameOfInstitute}
                  />
                </Grid>
                <Grid item xs={12}>
                  <DetailRow
                    label="Email"
                    value={mentor?.basicDetails?.institutionEmailId}
                  />
                </Grid>
                <Grid item xs={12}>
                  <DetailRow
                    label="AISHE ID"
                    value={mentor?.basicDetails?.mhrdAisheId}
                  />
                </Grid>

                <Grid item xs={12}>
                  <DetailRow
                    label="Mobile"
                    value={mentor?.basicDetails?.mobileNo}
                  />
                </Grid>

                <Grid item xs={12}>
                  <DetailRow
                    label="Requested"
                    value={mentor?.basicDetails?.requestedDate}
                  />
                </Grid>

                <Grid item xs={12}>
                  <DetailRow
                    label="Accepted"
                    value={mentor?.basicDetails?.acceptedDate}
                  />
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default MentorList;
