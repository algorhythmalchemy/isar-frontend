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
  Button,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { getAssessorDetailsById, PreviewFile } from "@/lib/axiosApiServices";
import NaaCLoader from "@/components/NaaCLoader";
import { useTranslation } from "react-i18next";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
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
  const { t } = useTranslation();
  const [isPreviewing, setIsPreviewing] = useState(false);

  useEffect(() => {
    // Replace with actual API call
    const fetchData = async () => {
      const response = await getAssessorDetailsById(uid);

      setUserData(response?.data);
    };
    fetchData();
  }, []);

  // Helper to format values for display
  const formatDisplayValue = (value, fieldType) => {
    if (value === null || value === undefined || value === "") return "N/A";
    if (fieldType === "file") {
      const handlePreview = async (e) => {
        e.preventDefault();
        setIsPreviewing(true);

        try {
          const mediaId = String(value);

          if (!mediaId) {
            alert("Invalid file reference.");
            return;
          }
          const result = await PreviewFile(mediaId);
          if (result instanceof Blob) {
            const blobUrl = URL.createObjectURL(result);
            window.open(blobUrl, "_blank", "noopener,noreferrer");
          } else {
            alert("File not available for preview.");
          }
        } catch (err) {
          alert("Failed to preview file.");
        } finally {
          setIsPreviewing(false);
        }
      };

      return (
        <React.Fragment>
          {isPreviewing && <NaaCLoader />}
          <Button
            variant="outlined"
            size="small"
            endIcon={<OpenInNewIcon />}
            onClick={handlePreview}
            loading={isPreviewing}
          >
            {t("View_File")}
          </Button>
        </React.Fragment>
      );
    }
    if (fieldType === "date") {
      if (!value) return "N/A";
      if (dayjs(value, ["MM-YYYY", "MMM YYYY", "YYYY"], true)?.isValid()) {
        return value;
      }
      if (dayjs(value)?.isValid()) return dayjs(value).format("DD-MM-YYYY");
      return String(value);
    }
    if (fieldType === "boolean") return value ? "Yes" : "No";
    return String(value);
  };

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
                    <Box mt={0.5}>
                      <span>Photo : </span>
                      {formatDisplayValue(
                        userData && userData?.basicDetails?.photoId,
                        "file"
                      )}
                    </Box>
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
              <Typography>
                Alternate Mobile:{" "}
                {userData?.contactDetails?.altMobileNumber || "NA"}
              </Typography>
              <Typography>
                Alternate Email:{" "}
                {userData?.contactDetails?.officialEmail || "NA"}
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
              <Typography variant="subtitle1">
                Address: {userData?.emergencyContact?.address}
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
                    ?.highestQualificationName
                }
              </Typography>
              <Typography>
                Field Specialization:{" "}
                {
                  userData?.qualificationDetails?.fieldSpecializationMaster
                    ?.fieldSpecializationName
                }
              </Typography>
              <Typography>
                Subject Specialization:{" "}
                {
                  userData?.qualificationDetails?.subjectSpecializationMaster
                    ?.subSpecializationName
                }
              </Typography>
              {/* <Typography>
                Qualification ID:{" "}
                {userData?.qualificationDetails?.qualificationId}
              </Typography> */}
              <Typography>
                Last Updated:{" "}
                {userData?.qualificationDetails?.localDateTime
                  ? new Date(
                      userData.qualificationDetails.localDateTime
                    ).toLocaleString()
                  : "N/A"}
              </Typography>

              {/* Academic Qualifications List */}
              <Grid container spacing={2} sx={{ mt: 1 }}>
                {userData?.qualificationDetails?.academicQualifications?.map(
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
                        <Typography>
                          Academic Qualification ID:{" "}
                          {q?.academicQualificationId}
                        </Typography>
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
                Highest Designation:{" "}
                {
                  userData?.professionalDetails?.highestDesignation
                    ?.highestDesignationName
                }
              </Typography>
              <Typography>
                Current Designation:{" "}
                {
                  userData?.professionalDetails?.currentDesignation
                    ?.highestDesignationName
                }
              </Typography>
              <Typography>
                Institution Type:{" "}
                {userData?.professionalDetails?.institutionType}
              </Typography>
              <Typography>
                AISHE ID: {userData?.professionalDetails?.aisheId || "N/A"}
              </Typography>
              <Typography>
                Accredited:{" "}
                {userData?.professionalDetails?.isAccredited ? "Yes" : "No"}
              </Typography>
              <Typography>
                State: {userData?.professionalDetails?.stateMaster?.stateName} (
                {userData?.professionalDetails?.stateMaster?.stateCode})
              </Typography>
              <Typography>
                City: {userData?.professionalDetails?.institutionCity}
              </Typography>
              <Typography>
                Start Date:{" "}
                {userData?.professionalDetails?.startDate
                  ? new Date(
                      userData.professionalDetails.startDate
                    ).toLocaleDateString()
                  : "N/A"}
              </Typography>
              <Typography>
                Official Website:{" "}
                <a
                  href={userData?.professionalDetails?.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {userData?.professionalDetails?.officialWebsite}
                </a>
              </Typography>
              <Typography>
                Proof Document ID:{" "}
                {formatDisplayValue(
                  userData && userData?.professionalDetails?.proofDocumentId,
                  "file"
                )}
              </Typography>
              <Typography>
                Last Updated:{" "}
                {userData?.professionalDetails?.localDateTime
                  ? new Date(
                      userData.professionalDetails.localDateTime
                    ).toLocaleString()
                  : "N/A"}
              </Typography>
            </AccordionSection>
          </Grid>

          {/* CURRICULUM VITAE */}
          <Grid size={{ xs: 12 }}>
            <AccordionSection title="Curriculum Vitae">
              <Typography>
                CV File ID:&nbsp;
                {formatDisplayValue(
                  userData && userData?.curriculumVitae?.cvFileId,
                  "file"
                )}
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
