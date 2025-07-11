import React, { useEffect, useMemo, useState } from "react";
import Button from "@mui/material/Button";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import dayjs from "dayjs";
import EditIcon from "@mui/icons-material/Edit";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import {
  getClarificationStepAll,
  getInstituteDetailsForID,
  PreviewFile,
  statusClarification,
} from "@/lib/axiosApiServices"; // Assuming this is your API service
import BasicEligibilityCollege from "./BasicEligibilityCollege";
import GeneralInformationCollege from "./GeneralInformationCollege";
import AcademicInformationCollege from "./AcademicInformationCollege";
import DeclarationPaymentCollege from "./DeclarationPaymentCollege";
import { useAuth } from "@/context/AuthContext";
import DialogActions from "@mui/material/DialogActions";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import { useRouter } from "next/router";
import useNotifier from "@/components/NotifierProvider/useNotifier";

// Helper to display a key-value pair neatly
const DataRow = ({ label, value }) => (
  <Grid
    container
    spacing={2}
    sx={{
      mb: 1.5,
      borderBottom: "1px solid #eee",
      pb: 1,
    }}
  >
    <Grid item xs={12} md={5}>
      <Typography variant="body1" sx={{ fontWeight: "bold" }}>
        {label}:
      </Typography>
    </Grid>
    <Grid item xs={12} md={7}>
      <Typography variant="body1" sx={{ wordBreak: "break-word" }}>
        {value}
      </Typography>
    </Grid>
  </Grid>
);
// };

// Helper to format values for display
const formatDisplayValue = (value, fieldType) => {
  if (value === null || value === undefined || value === "") return "N/A";
  if (fieldType === "file") {
    const handlePreview = async (e) => {
      e.preventDefault();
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
        console.error("Error previewing file:", err);
        alert("Failed to preview file.");
      }
    };

    return (
      <Button
        variant="outlined"
        size="small"
        endIcon={<OpenInNewIcon />}
        onClick={handlePreview}
      >
        View File
      </Button>
    );
  }
  if (fieldType === "date") {
    if (!value) return "N/A";
    // Handles various date-like strings from your API
    if (dayjs(value, ["MM-YYYY", "MMM YYYY", "YYYY"], true)?.isValid()) {
      return value;
    }
    if (dayjs(value)?.isValid()) return dayjs(value).format("DD-MM-YYYY");
    return String(value);
  }
  if (fieldType === "boolean") return value ? "Yes" : "No";

  return String(value);
};

const CollegePreview = ({
  steps,
  setPreviewData,
  previewData,
  open,
  onClose,
  onEdit,
}) => {
  const [editIndex, setEditIndex] = useState(null);
  const [expandedIndex, setExpandedIndex] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { userInfo } = useAuth();
  const userRegId = userInfo?.family_name;

  const router = useRouter();
  const { clarificationId } = router?.query;
  const [requireFieldData, setRequireFieldData] = useState({});
  const { notify } = useNotifier();
  const getClarificationStepAllData = async (clarificationId) => {
    try {
      const res = await getClarificationStepAll(clarificationId);
      setRequireFieldData(res?.data);
    } catch (error) {
      console.error(error);
    }
  };
  console.log("userInfo", userInfo);
  const statusClarificationUpdate = async () => {
    try {
      const data = statusClarification(
        clarificationId,
        "clarification_submitted"
      );
      notify({
        message: data?.message || `Successfully Updated`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
      router.push(`/clarification`);
    } catch (err) {
      notify({
        message: `${
          err?.response?.data?.message ||
          err?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "center",
        },
      });
    }
  };

  useEffect(() => {
    if (clarificationId !== undefined) {
      getClarificationStepAllData(clarificationId);
    }
  }, [clarificationId]);

  // useEffect(() => {
  //   if (!userRegId) {
  //     setLoading(false);
  //     setError("User Registration ID not found.");
  //     return;
  //   }

  //   // AbortController is a best practice for cleanup to avoid memory leaks
  //   const controller = new AbortController();

  //   // Reset state and start loading for a new fetch
  //   setLoading(true);
  //   setError(null);
  //   setPreviewData(null);

  //   getInstituteDetailsForID(userRegId, { signal: controller.signal })
  //     .then((data) => {
  //       if (data) {
  //         setPreviewData(data);
  //       } else {
  //         setError("No details found for this institute.");
  //       }
  //     })
  //     .catch((err) => {
  //       if (err.name !== "CanceledError") {
  //         console.error("Error fetching institute details:", err);
  //         setError(
  //           "Failed to fetch institute details. Please try again later."
  //         );
  //       }
  //     })
  //     .finally(() => {
  //       if (!controller.signal.aborted) {
  //         setLoading(false);
  //       }
  //     });

  //   return () => {
  //     controller.abort();
  //   };
  // }, [userRegId]);

  const handleEditClick = (event, stepIndex) => {
    onEdit(stepIndex);
  };

  useEffect(() => {
    if (previewData && Object.keys(previewData).length > 0) {
      setLoading(false);
    }
  }, [previewData]);

  const renderEditComponent = (stepName) => {
    switch (stepName) {
      case "Basic Eligibility":
        return (
          <BasicEligibilityCollege
            previewData={previewData}
            clarificationId={clarificationId === undefined ? true : false}
            requireToUpadte={requireFieldData?.basicEligibility}
          />
        );
      case "General Details":
        return (
          <GeneralInformationCollege
            previewData={previewData}
            clarificationId={clarificationId === undefined ? true : false}
            requireToUpadte={requireFieldData?.generalInformation}
          />
        );
      case "Academic Details":
        return (
          <AcademicInformationCollege
            previewData={previewData}
            clarificationId={clarificationId === undefined ? true : false}
            requireToUpadte={requireFieldData?.academicInformation}
          />
        );
      case "Declaration & Payment":
        return (
          <DeclarationPaymentCollege
            previewData={previewData}
            clarificationId={clarificationId === undefined ? true : false}
            requireToUpadte={requireFieldData?.declarationAndPayment}
          />
        );
      default:
        return null;
    }
  };
  // --- RENDER FUNCTIONS UPDATED TO USE `previewData` WITH CORRECT PATHS ---

  const renderBasicEligibility = () => (
    <>
      <DataRow
        label="Document for Establishment of Institution"
        value={formatDisplayValue(
          previewData &&
            previewData?.basicEligibility?.establishmentInfo
              ?.establishmentDocument?.fileId,
          "file"
        )}
      />
      <DataRow
        label="Date of Establishment"
        value={formatDisplayValue(
          previewData &&
            previewData?.basicEligibility?.establishmentInfo?.establishmentDate,
          "date"
        )}
      />
      <DataRow
        label="Two Batches of Students Graduated"
        value={formatDisplayValue(
          previewData &&
            previewData?.basicEligibility?.graduationRecord?.recordsAvailable,
          "boolean"
        )}
      />
      <DataRow
        label="Year of Graduation (Latest Batch)"
        value={formatDisplayValue(
          previewData &&
            previewData?.basicEligibility?.graduationRecord
              ?.latestGraduationYear,
          "date"
        )}
      />
      <DataRow
        label="Year of Graduation (Second Latest Batch)"
        value={formatDisplayValue(
          previewData &&
            previewData?.basicEligibility?.graduationRecord
              ?.secondLatestGraduationYear,
          "date"
        )}
      />
    </>
  );

  const renderGeneralDetails = () => (
    <>
      <DataRow
        label="Name of the College"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.institutionDetails?.name) ||
          "N/A"
        }
      />
      <DataRow
        label="AISHE ID"
        value={(previewData && previewData?.basicDetails?.mhrdAisheId) || "N/A"}
      />
      <DataRow
        label="AISHE Certificate"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.institutionDetails
              ?.aisheCertificateDocument?.fileId,
          "file"
        )}
      />
      <DataRow
        label="Address Line 1"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.institutionDetails
              ?.addressLine1) ||
          "N/A"
        }
      />
      <DataRow
        label="Address Line 2"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.institutionDetails
              ?.addressLine2) ||
          "N/A"
        }
      />
      <DataRow
        label="State"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.institutionDetails?.state
              ?.stateCode) ||
          "N/A"
        }
      />
      <DataRow
        label="District"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.institutionDetails?.district
              ?.districtName) ||
          "N/A"
        }
      />
      <DataRow
        label="City"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.institutionDetails
              ?.townOrCity) ||
          "N/A"
        }
      />
      <DataRow
        label="Pincode"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.institutionDetails
              ?.pincode) ||
          "N/A"
        }
      />
      <DataRow
        label="Location"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.institutionDetails
              ?.locationType) ||
          "N/A"
        }
      />
      <DataRow
        label="Website"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.institutionDetails
              ?.websiteUrl) ||
          "N/A"
        }
      />
      <DataRow
        label="Head of Institution Name"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.communicationDetails
              ?.headOfInstitution) ||
          "N/A"
        }
      />
      <DataRow
        label="Designation"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.communicationDetails
              ?.headDesignation) ||
          "N/A"
        }
      />
      <DataRow
        label="Registered Mobile Number"
        value={(previewData && previewData?.basicDetails?.mobileNo) || "N/A"}
      />
      <DataRow
        label="Alternate Number"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.communicationDetails
              ?.alternateMobileNumber) ||
          "N/A"
        }
      />
      <DataRow
        label="Registered Email"
        value={
          (previewData && previewData?.basicDetails?.institutionEmailId) ||
          "N/A"
        }
      />
      <DataRow
        label="Alternate e-mail"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.communicationDetails
              ?.alternateEmailId) ||
          "N/A"
        }
      />
      <DataRow
        label="Name of the IQAC Director"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.qualityAssuranceDetails
              ?.iqacDirectorName) ||
          "N/A"
        }
      />
      <DataRow
        label="Designation"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.qualityAssuranceDetails
              ?.directorDesignation) ||
          "N/A"
        }
      />
      <DataRow
        label="Mobile Number"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.qualityAssuranceDetails
              ?.primaryMobileNumber) ||
          "N/A"
        }
      />
      <DataRow
        label="Alternate Number"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.qualityAssuranceDetails
              ?.alternateMobileNumber) ||
          "N/A"
        }
      />
      <DataRow
        label="Official e-mail"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.qualityAssuranceDetails
              ?.officialEmailId) ||
          "N/A"
        }
      />
      <DataRow
        label="Alternate e-mail"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.qualityAssuranceDetails
              ?.alternateEmailId) ||
          "N/A"
        }
      />
      <DataRow
        label="Nature of College (Gender)"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.classificationForClg
              ?.genderClassification?.genderCategory) ||
          "N/A"
        }
      />
      <DataRow
        label="Nature of College (Management)"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.classificationForClg
              ?.natureByManagement?.ownership) ||
          "N/A"
        }
      />
      <DataRow
        label="Private Category"
        value={
          (previewData &&
            previewData?.generalInformationForClg?.classificationForClg
              ?.natureByManagement?.privateCategory?.managementTypeName) ||
          "N/A"
        }
      />
      <DataRow
        label="Is it a Minority Institution?"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.minorityStatus
              ?.minorityInstitution,
          "boolean"
        )}
      />
      <DataRow
        label="Minority Status Certificate"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.minorityStatus
              ?.minorityCertificateDocument?.fileId,
          "file"
        )}
      />
      <DataRow
        label="Male Students"
        value={
          previewData.generalInformationForClg?.studentEnrollment?.male ?? "N/A" // Use ?? for 0 values
        }
      />
      <DataRow
        label="Female Students"
        value={
          previewData.generalInformationForClg?.studentEnrollment?.female ??
          "N/A"
        }
      />
      <DataRow
        label="Transgender Students"
        value={
          previewData.generalInformationForClg?.studentEnrollment
            ?.transgender ?? "N/A"
        }
      />
      <DataRow
        label="Total Students"
        value={
          previewData.generalInformationForClg?.studentEnrollment?.total ??
          "N/A"
        }
      />
      <DataRow
        label="Previously Accredited by NAAC?"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.previousAccreditation
              ?.accreditedBefore,
          "boolean"
        )}
      />
    </>
  );

  const renderAccreditationHistory = () =>
    previewData &&
    previewData?.generalInformationForClg?.previousAccreditation
      ?.accreditedBefore &&
    previewData &&
    previewData?.generalInformationForClg?.previousAccreditation
      ?.accreditationRecords?.length > 0 && (
      <Box sx={{ mt: 2, p: 2, border: "1px solid #ccc", borderRadius: 1 }}>
        <Typography variant="h6" gutterBottom>
          Accreditation History
        </Typography>
        {previewData &&
          previewData?.generalInformationForClg.previousAccreditation.accreditationRecords?.map(
            (item, index) => (
              <Box
                key={index}
                sx={{ mb: 2, p: 1, borderBottom: "1px solid #ddd" }}
              >
                <DataRow
                  label={`Cycle ${item.cycle || index + 1} Grade`}
                  value={item.grade?.gradeName || "N/A"} // <-- FIX: Access the gradeName property
                />
                <DataRow label="CGPA" value={item.cgpa || "N/A"} />
                <DataRow
                  label="Date of Declaration"
                  value={formatDisplayValue(item.declarationDate, "date")}
                />
              </Box>
            )
          )}
      </Box>
    );
  const renderSraRecognitions = () =>
    previewData &&
    previewData?.academicInformationForClg?.sraCompliance
      ?.isOffersRecognizedPrograms &&
    previewData &&
    previewData?.academicInformationForClg?.sraCompliance?.recognizedPrograms
      ?.length > 0 && (
      <Box
        sx={{
          mt: 3,
          p: 2,
          border: "1px solid #ccc",
          borderRadius: 2,
          bgcolor: "#f9f9f9",
        }}
      >
        <Typography variant="h6" gutterBottom>
          SRA Recognitions
        </Typography>
        {previewData &&
          previewData?.academicInformationForClg.sraCompliance.recognizedPrograms?.map(
            (recognition, index) => (
              <Box
                key={index}
                sx={{
                  mb: 2,
                  p: 2,
                  border: "1px solid #ddd",
                  borderRadius: 1,
                  backgroundColor: "white",
                }}
              >
                <Typography sx={{ fontWeight: "bold", mb: 1.5 }}>
                  Recognition {index + 1}
                </Typography>
                <DataRow
                  label="SRA Recognition Body"
                  value={recognition.selectedSra?.sraName || "N/A"} // <-- FIX: Access sraName
                />
                <DataRow
                  label="SRA Recognition Document"
                  value={formatDisplayValue(
                    recognition.recognitionDocument?.fileId,
                    "file"
                  )}
                />
              </Box>
            )
          )}
      </Box>
    );

  const renderUniversitiesAffilitions = () =>
    previewData &&
    previewData?.academicInformationForClg?.affiliatingUniversities?.length >
      0 && (
      <Box
        sx={{
          mt: 3,
          p: 2,
          border: "1px solid #ccc",
          borderRadius: 2,
          bgcolor: "#f9f9f9",
        }}
      >
        <Typography variant="h6" gutterBottom>
          University Affiliations
        </Typography>

        {previewData.academicInformationForClg.affiliatingUniversities.map(
          (recognition, index) => (
            <Box
              key={index}
              sx={{
                mb: 2,
                p: 2,
                border: "1px solid #ddd",
                borderRadius: 1,
                backgroundColor: "white",
              }}
            >
              <DataRow
                label="State"
                value={recognition.state?.stateName || "N/A"}
              />

              <DataRow
                label="University Name"
                value={recognition.universityName?.universityName || "N/A"}
              />

              <DataRow
                label="Affiliation Letter Document"
                value={formatDisplayValue(
                  recognition.affiliationLetterDocument?.fileId,
                  "file"
                )}
              />
            </Box>
          )
        )}
      </Box>
    );

  const renderAcademicDetails = () => (
    <>
      <DataRow
        label="Type of College"
        value={
          (previewData &&
            previewData?.academicInformationForClg?.collegeAffiliationDetails
              ?.collegeType) ||
          "N/A"
        }
      />
      <DataRow
        label="Type Of College File"
        value={formatDisplayValue(
          previewData &&
            previewData?.academicInformationForClg?.collegeAffiliationDetails
              ?.universityAffiliationDocumentId?.fileId,
          "file"
        )}
      />
      <DataRow
        label="Offers programs recognized by SRA?"
        value={formatDisplayValue(
          previewData &&
            previewData?.academicInformationForClg?.sraCompliance
              ?.isOffersRecognizedPrograms,
          "boolean"
        )}
      />
      {renderSraRecognitions()}

      {renderUniversitiesAffilitions()}
      <DataRow
        label="College Discipline"
        value={
          (previewData &&
            previewData?.academicInformationForClg?.collegeAffiliationDetails
              ?.collegeDiscipline?.disciplineName) ||
          "N/A"
        }
      />
      <DataRow
        label="Recognized under Section 2(f) of UGC Act"
        value={
          (previewData &&
            previewData?.academicInformationForClg?.ugcRecognitionDetails
              ?.section2f?.recognitionStatus) ||
          "N/A"
        }
      />
      <DataRow
        label="Section 2(f) Document"
        value={formatDisplayValue(
          previewData &&
            previewData?.academicInformationForClg?.ugcRecognitionDetails
              ?.section2f?.recognitionDocument?.fileId,
          "file"
        )}
      />
      <DataRow
        label="Date of Recognition under Section 2(f)"
        value={formatDisplayValue(
          previewData &&
            previewData?.academicInformationForClg?.ugcRecognitionDetails
              ?.section2f?.dateOfRecognition,
          "date"
        )}
      />
      <DataRow
        label="Recognized under Section 12(B) of UGC Act"
        value={
          (previewData &&
            previewData?.academicInformationForClg?.ugcRecognitionDetails
              ?.section12b?.recognitionStatus) ||
          "N/A"
        }
      />
      <DataRow
        label="Section 12(B) Document"
        value={formatDisplayValue(
          previewData &&
            previewData?.academicInformationForClg?.ugcRecognitionDetails
              ?.section12b?.recognitionDocument?.fileId,
          "file"
        )}
      />
      <DataRow
        label="Date of Recognition under Section 12(B)"
        value={formatDisplayValue(
          previewData &&
            previewData?.academicInformationForClg?.ugcRecognitionDetails
              ?.section12b?.dateOfRecognition,
          "date"
        )}
      />
    </>
  );

  const renderProgrammes = () => {
    const levels =
      previewData &&
      previewData?.academicInformationForClg?.academicProgramDetails
        ?.totalProgramsByLevel;
    const disciplines =
      previewData &&
      previewData?.academicInformationForClg?.academicProgramDetails
        ?.programDisciplinesByLevel;

    // Use optional chaining for safer access
    const levelKeys = disciplines ? Object.keys(disciplines) : [];

    return (
      levels?.length > 0 && (
        <Box
          sx={{
            mt: 3,
            p: 2,
            border: "1px solid #ccc",
            borderRadius: 2,
            bgcolor: "#f9f9f9",
          }}
        >
          <Typography variant="h6" gutterBottom>
            Programmes Offered
          </Typography>
          {levels?.map((prog, index) => (
            <Box
              key={index}
              sx={{
                mb: 2,
                p: 2,
                border: "1px solid #ddd",
                borderRadius: 1,
                backgroundColor: "white",
              }}
            >
              <Typography sx={{ fontWeight: "bold", mb: 1.5 }}>
                Programme Entry {index + 1}
              </Typography>
              <DataRow
                label="Level"
                value={prog.level?.levelName || "N/A"} // <-- FIX: Access levelName
              />
              <DataRow
                label="Number of Programmes"
                value={prog.numberOfPrograms ?? "N/A"} // Use ?? to allow 0
              />
              {disciplines &&
                disciplines[prog.level.levelId] && ( // <-- FIX: Use levelId for key
                  <Box sx={{ mt: 2, pl: 2, borderLeft: "3px solid #1976d2" }}>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: "bold", mb: 1.5 }}
                    >
                      Discipline Details:
                    </Typography>
                    {disciplines[prog.level.levelId]?.map(
                      (discipline, discIndex) => (
                        <Box
                          key={discIndex}
                          sx={{
                            mb: 2,
                            p: 2,
                            border: "1px solid #e0e0e0",
                            borderRadius: 1,
                            backgroundColor: "#fafafa",
                          }}
                        >
                          <Typography
                            variant="body1"
                            sx={{ fontWeight: "bold", mb: 1 }}
                          >
                            Discipline {discIndex + 1}
                          </Typography>
                          <DataRow
                            label="Degree"
                            value={discipline.degreeName?.programName || "N/A"} // <-- FIX
                          />
                          <DataRow
                            label="Specialization"
                            value={discipline.specializationName || "N/A"}
                          />
                          <DataRow
                            label="Department"
                            value={discipline.departmentName || "N/A"}
                          />
                          <DataRow
                            label="Affiliated University"
                            value={
                              discipline.universityAffiliated?.universityName ||
                              "N/A"
                            } // <-- FIX
                          />
                          <DataRow
                            label="SRA Recognized"
                            value={
                              discipline.sraRecognitionStatus?.sraName || "N/A"
                            } // <-- FIX: Corrected key from JSON
                          />
                          <DataRow
                            label="Affiliation Status"
                            value={
                              discipline.affiliationStatus
                                ?.affiliationStatusName || "N/A"
                            } // <-- FIX
                          />
                        </Box>
                      )
                    )}
                  </Box>
                )}
            </Box>
          ))}
        </Box>
      )
    );
  };

  const renderDeclarationPayment = () => (
    <>
      <DataRow
        label="Affidavit Document"
        value={formatDisplayValue(
          previewData &&
            previewData?.declarationAndPayment?.affidavitDocument?.fileId,
          "file"
        )}
      />
      <DataRow
        label="GST Number"
        value={
          (previewData && previewData?.declarationAndPayment?.gstNumber) ||
          "N/A"
        }
      />
    </>
  );

  // --- Main Render Logic ---

  if (loading) {
    return (
      <Box p={3}>
        <Typography variant="h6">Loading Institute Details...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box p={3}>
        <Typography variant="h6" color="error">
          {error}
        </Typography>
      </Box>
    );
  }

  if (!previewData) {
    return (
      <Box p={3}>
        <Typography variant="h6">No data available</Typography>
      </Box>
    );
  }

  const stepRenderers = {
    "Basic Eligibility": renderBasicEligibility,
    "General Details": renderGeneralDetails,
    "Academic Details": renderAcademicDetails,
    "Declaration & Payment": renderDeclarationPayment,
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom component="h1">
        College Form Preview
      </Typography>

      {clarificationId === undefined ? (
        <>
          {" "}
          {steps?.map((stepName, index) => (
            <Accordion
              key={index}
              expanded={expandedIndex === index}
              onChange={() =>
                setExpandedIndex((prev) => (prev === index ? null : index))
              }
              sx={{
                borderColor: "warning.main",
                "&:before": { display: "none" },
                mb: 1,
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                // sx={{ backgroundColor: hasClarification ? "#fffbe6" : "inherit" }}
              >
                <Typography variant="h6">{stepName}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                {editIndex === index ? (
                  renderEditComponent(stepName)
                ) : (
                  <>
                    {stepRenderers[stepName] ? (
                      stepRenderers[stepName]()
                    ) : (
                      <Typography>
                        No content configured for this step.
                      </Typography>
                    )}
                    {stepName === "General Details" &&
                      renderAccreditationHistory()}
                    {stepName === "Academic Details" && renderSraRecognitions()}
                    {stepName === "Academic Details" && renderProgrammes()}
                  </>
                )}
              </AccordionDetails>
            </Accordion>
          ))}
        </>
      ) : (
        <>
          {steps?.map((stepName, index) => (
            <Accordion
              key={index}
              expanded={expandedIndex === index}
              onChange={() =>
                setExpandedIndex((prev) => (prev === index ? null : index))
              }
              sx={{
                "&:before": { display: "none" },
                mb: 1,
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography variant="h6">{stepName}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                {renderEditComponent(stepName)}
              </AccordionDetails>
              {/* <AccordionDetails>
            {editIndex === index ? (
              renderEditComponent(stepName)
            ) : (
              <>
                {stepRenderers[stepName] ? (
                  stepRenderers[stepName]()
                ) : (
                  <Typography>No content configured for this step.</Typography>
                )}
                {stepName === "General Details" && renderAccreditationHistory()}
                {stepName === "Academic Details" && (
                  <>
                    {renderSraRecognitions()}
                    {renderProgrammes()}
                  </>
                )}
              </>
            )}
          </AccordionDetails> */}
            </Accordion>
          ))}

          <Grid
            container
            justifyContent="right"
            sx={{ mt: 2 }}
            size={{ xs: 12 }}
          >
            <Grid item>
              <Button
                disabled={clarificationId === undefined ? true : false}
                variant="contained"
                color="success"
                onClick={() => {
                  if (clarificationId !== undefined) {
                    statusClarificationUpdate();
                  }
                }}
              >
                save
              </Button>
            </Grid>
          </Grid>
        </>
      )}
    </Box>
  );
};

export default CollegePreview;
