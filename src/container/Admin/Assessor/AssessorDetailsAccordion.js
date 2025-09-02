"use client";
import React, { useState, useEffect } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Grid,
  Paper,
  Box,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { getAssessorDetailsById } from "@/lib/axiosApiServices";

// ✅ Reusable Section Renderer
function AccordionSection({ title, children }) {
  return (
    <Accordion>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography variant="h6">{title}</Typography>
      </AccordionSummary>
      <AccordionDetails>{children}</AccordionDetails>
    </Accordion>
  );
}

export default function AssessorDetailsAccordion({ uid }) {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    // Replace with actual API call
    const fetchData = async () => {
      const response = await getAssessorDetailsById(uid);

      setUserData(response?.data);
    };
    fetchData();
  }, []);

  if (!userData) return <Typography>Loading...</Typography>;

  return (
    <Box sx={{ p: 2 }}>
      {userData !== null && (
        <Grid container spacing={2}>
          {/* BASIC DETAILS */}
          <Grid size={{ xs: 12 }}>
            <AccordionSection title="Basic Details">
              <Grid container spacing={2}>
                <Grid size={{ xs: 12 }} md={6}>
                  <Paper sx={{ p: 2 }}>
                    <Typography>
                      First Name: {userData?.basicDetails?.firstName}
                    </Typography>
                    <Typography>
                      Last Name: {userData?.basicDetails?.lastName}
                    </Typography>
                    <Typography>DOB: {userData?.basicDetails?.dob}</Typography>
                    <Typography>
                      Gender: {userData?.basicDetails?.gender}
                    </Typography>
                    <Typography>
                      State: {userData?.basicDetails?.stateMaster?.stateCode}
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </AccordionSection>
          </Grid>

          {/* CONTACT DETAILS */}
          <Grid size={{ xs: 12 }}>
            <AccordionSection title="Contact Details">
              <Typography>
                Mobile: {userData?.contactDetails?.mobileNumber}
              </Typography>
              <Typography>
                Email: {userData?.contactDetails?.permanentEmail}
              </Typography>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                {userData?.contactDetails?.address.map((addr) => (
                  <Grid size={{ xs: 12 }} md={6} key={addr?.addressId}>
                    <Paper sx={{ p: 2 }}>
                      <Typography variant="subtitle1">
                        {addr?.addressType} Address
                      </Typography>
                      <Typography>
                        {addr?.addressLine1}, {addr?.addressLine2}
                      </Typography>
                      <Typography>
                        {addr?.city} - {addr?.pincode}
                      </Typography>
                      <Typography>
                        {addr?.state.stateCode}, {addr?.district.districtName}
                      </Typography>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </AccordionSection>
          </Grid>

          {/* EMERGENCY CONTACT */}
          <Grid size={{ xs: 12 }}>
            <AccordionSection title="Emergency Contact">
              <Typography>Name: {userData?.emergencyContact?.name}</Typography>
              <Typography>
                Mobile: {userData?.emergencyContact?.mobileNumber}
              </Typography>
              <Typography>
                Relationship: {userData?.emergencyContact?.relationship}
              </Typography>
            </AccordionSection>
          </Grid>

          {/* QUALIFICATION DETAILS */}
          <Grid size={{ xs: 12 }}>
            <AccordionSection title="Qualification Details">
              <Typography>
                Highest Qualification:{" "}
                {
                  userData?.qualificationDetails?.highestQualificationMaster
                    .highestQualificationName
                }
              </Typography>
              <Typography>
                Specialization:{" "}
                {
                  userData?.qualificationDetails?.fieldSpecializationMaster
                    ?.fieldSpecializationName
                }
              </Typography>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                {userData?.qualificationDetails?.academicQualifications.map(
                  (q) => (
                    <Grid
                      size={{ xs: 12 }}
                      md={6}
                      key={q?.academicQualificationId}
                    >
                      <Paper sx={{ p: 2 }}>
                        <Typography>Degree: {q?.degree}</Typography>
                        <Typography>University: {q?.university}</Typography>
                        <Typography>Year: {q?.year}</Typography>
                        <Typography>Subject: {q?.subject}</Typography>
                      </Paper>
                    </Grid>
                  )
                )}
              </Grid>
            </AccordionSection>
          </Grid>

          {/* PROFESSIONAL DETAILS */}
          <Grid size={{ xs: 12 }}>
            <AccordionSection title="Professional Details">
              <Typography>
                Status: {userData?.professionalDetails?.currentWorkingStatus}
              </Typography>
              <Typography>
                Institution: {userData?.professionalDetails?.institutionName}
              </Typography>
              <Typography>
                Designation: {userData?.professionalDetails?.highestDesignation}
              </Typography>
              <Typography>
                City: {userData?.professionalDetails?.institutionCity}
              </Typography>
            </AccordionSection>
          </Grid>

          {/* CURRICULUM VITAE */}
          <Grid size={{ xs: 12 }}>
            <AccordionSection title="Curriculum Vitae">
              <Typography>
                CV File ID: {userData?.curriculumVitae?.cvFileId}
              </Typography>
              <Typography>
                Updated: {userData?.curriculumVitae?.updatedAt}
              </Typography>
            </AccordionSection>
          </Grid>

          {/* REFEREES */}
          <Grid size={{ xs: 12 }}>
            <AccordionSection title="Referees">
              <Grid container spacing={2}>
                {userData?.referees.map((ref) => (
                  <Grid size={{ xs: 12 }} md={6} key={ref?.refereeId}>
                    <Paper sx={{ p: 2 }}>
                      <Typography>Name: {ref?.name}</Typography>
                      <Typography>Email: {ref?.email}</Typography>
                      <Typography>Mobile: {ref?.mobileNumber}</Typography>
                      <Typography>
                        Address: {ref?.communicationAddress}
                      </Typography>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </AccordionSection>
          </Grid>
        </Grid>
      )}
    </Box>
  );
}
