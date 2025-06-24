import React, { useEffect, useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress"; // Import for loading spinner
import dayjs from "dayjs";
import EditIcon from "@mui/icons-material/Edit";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { getInstituteDetails, PreviewFile } from "@/lib/axiosApiServices";
import { useAuth } from "@/context/AuthContext";
import BasicEligibility from "./BasicEligibility";
import GeneralInformation from "./GeneralInformation";
import AcademicInformation from "./AcademicInformation";
import DeclarationPayment from "./DeclarationPayment";

// Helper to display a key-value pair neatly
const DataRow = ({ label, value }) => (
  <Grid
    container
    spacing={2}
    sx={{ mb: 1.5, borderBottom: "1px solid #eee", pb: 1 }}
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

// Helper to format values for display
const formatDisplayValue = (value, fieldType) => {
  if (value === null || value === undefined || value === "") return "N/A";

  // CHANGED: Handle file objects from API which might have a fileId
  if (fieldType === "file") {
    // API might return a fileId directly or an object with a fileId
    const fileId = typeof value === "object" ? value.fileId : value;
    if (!fileId) return "N/A";

    const handlePreview = async (e) => {
      e.preventDefault();
      try {
        const result = await PreviewFile(fileId);
        if (result instanceof Blob) {
          const blobUrl = URL.createObjectURL(result);
          window.open(blobUrl, "_blank", "noopener,noreferrer");
        } else {
          alert("File not available for preview.");
        }
      } catch (err) {
        console.error("Error previewing file:", err);
        alert("Failed to preview file");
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
  if (fieldType === "date" && dayjs(value).isValid())
    return dayjs(value).format("DD-MM-YYYY");
  if (fieldType === "boolean") return value ? "Yes" : "No";
  if (fieldType === "radioYesNo" || fieldType === "selectYesNo") {
    // Adjust for different API return values if necessary
    const lowerValue = String(value).toLowerCase();
    if (lowerValue === "yes" || lowerValue === "true") return "Yes";
    if (lowerValue === "no" || lowerValue === "false") return "No";
  }
  if (typeof value === "object" && value.name) return value.name;
  return String(value);
};

// CHANGED: New helper function to get nested values from the API response
const getNestedValue = (obj, path) => {
  if (!path || !obj) return undefined;
  return path.split(".").reduce((acc, part) => acc && acc[part], obj);
};

const UniversityPreview = ({
  steps,
  onEdit,
  previewData,
  loading,
  setLoading,
  error,
  useGeneralDetailsLabel,
  setError,
}) => {
  const { userInfo } = useAuth();
  const userRegId = userInfo?.family_name;
  const [editingStepIndex, setEditingStepIndex] = useState(null);
  const [expandedIndex, setExpandedIndex] = useState(0);

  // const [previewData, setPreviewData] = useState(null);
  // const [loading, setLoading] = useState(true); // Start with loading true
  // const [error, setError] = useState(null);

  // useEffect(() => {
  //   const fetchInstituteData = async () => {
  //     if (!userRegId) {
  //       setLoading(false);
  //       setError("User registration ID not found.");
  //       return;
  //     }

  //     setLoading(true);
  //     setError(null);
  //     try {
  //       const data = await getInstituteDetails(userRegId);
  //       if (data) {
  //         setPreviewData(data);
  //       } else {
  //         setError("No details found for this institute.");
  //       }
  //     } catch (err) {
  //       console.error("Error fetching institute details:", err);
  //       setError("Failed to fetch institute details. Please try again later.");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchInstituteData();
  // }, [userRegId]);

  const handleEditClick = (event, stepIndex) => {
    event.stopPropagation();
    setEditingStepIndex((prev) => (prev === stepIndex ? null : stepIndex));
    setExpandedIndex(stepIndex);
  };

  const renderEditComponent = (stepName) => {
    switch (stepName) {
      case "Basic Eligibility":
        return <BasicEligibility />;
      case "General Information":
      case "General Details": // Support for alternate name
        return <GeneralInformation />;
      case "Academic Information":
      case "Academic Details":
        return <AcademicInformation />;
      case "Declaration & Payment":
        return <DeclarationPayment />;
      default:
        return null;
    }
  };

  // CHANGED: The configuration now uses dot-notation keys to match the API response structure.
  const previewConfig = {
    "Basic Eligibility": [
      {
        key: "basicEligibility.establishmentInfo.establishmentDocument",
        label: "Document for Establishment of University",
        type: "file",
      },
      {
        key: "basicEligibility.establishmentInfo.establishmentDate",
        label: "Date of Establishment",
        type: "date",
      },
      {
        key: "basicEligibility.graduationRecord.recordsAvailable",
        label: "Two Batches of Students Graduated",
        type: "boolean",
      },
      {
        key: "basicEligibility.graduationRecord.latestGraduationYear",
        label: "Year of Graduation (Latest Batch)",
      },
      {
        key: "basicEligibility.graduationRecord.secondLatestGraduationYear",
        label: "Year of Graduation (Second Latest Batch)",
      },
    ],
    "General Information": [
      {
        key: "generalInformation.institutionDetails.name",
        label: "Name of the University",
      },
      { key: "basicDetails.mhrdAisheId", label: "AISHE ID" },
      {
        key: "generalInformation.institutionDetails.aisheCertificateDocument",
        label: "AISHE Certificate",
        type: "file",
      },
      {
        key: "generalInformation.institutionDetails.addressLine1",
        label: "Address Line 1",
      },
      {
        key: "generalInformation.institutionDetails.addressLine2",
        label: "Address Line 2",
      },
      { key: "generalInformation.institutionDetails.state", label: "State" },
      {
        key: "generalInformation.institutionDetails.district",
        label: "District",
      },
      {
        key: "generalInformation.institutionDetails.townOrCity",
        label: "City",
      },
      {
        key: "generalInformation.institutionDetails.pincode",
        label: "Pincode",
      },
      {
        key: "generalInformation.institutionDetails.locationType",
        label: "Location",
      },
      {
        key: "generalInformation.institutionDetails.websiteUrl",
        label: "Website",
      },
      {
        key: "generalInformation.communicationDetails.headOfInstitution",
        label: "Head of Institution Name",
      },
      {
        key: "generalInformation.communicationDetails.headDesignation",
        label: "Designation",
      },
      { key: "basicDetails.mobileNo", label: "Registered Mobile Number" },
      {
        key: "generalInformation.communicationDetails.alternateMobileNumber",
        label: "Alternate Number",
      },
      { key: "basicDetails.institutionEmailId", label: "Registered Email" },
      {
        key: "generalInformation.communicationDetails.alternateEmailId",
        label: "Alternate e-mail",
      },

      {
        key: "generalInformation.qualityAssuranceDetails.iqacDirectorName",
        label: "Name of the IQAC Director",
      },
      {
        key: "generalInformation.qualityAssuranceDetails.directorDesignation",
        label: "Designation",
      },
      {
        key: "generalInformation.qualityAssuranceDetails.primaryMobileNumber",
        label: "Mobile Number",
      },
      {
        key: "generalInformation.qualityAssuranceDetails.alternateMobileNumber",
        label: "Alternate Number",
      },
      {
        key: "generalInformation.qualityAssuranceDetails.officialEmailId",
        label: "Official e-mail",
      },
      {
        key: "generalInformation.qualityAssuranceDetails.alternateEmailId",
        label: "Alternate e-mail",
      },
      {
        key: "generalInformation.classification.natureByAct",
        label: "Nature of the University",
      },
      {
        key: "generalInformation.classification.specialStatus",
        label: "Special Status",
      },
      {
        key: "generalInformation.classification.natureByManagement",
        label: "Nature of the University",
      },
      {
        key: "generalInformation.classification.genderClassification",
        label: "Specify the University by Gender",
      },
      {
        key: "generalInformation.minorityStatus.minorityInstitution",
        label: "Is it a Minority Institution?",
        type: "boolean",
      },
      {
        key: "generalInformation.minorityStatus.minorityCertificateDocument",
        label: "Minority Status Certificate",
        type: "file",
      },
      {
        key: "generalInformation.classification.type",
        label: "Type of University ",
      },
      {
        key: "generalInformation.classification.discipline",
        label: "Specify Specific Type",
      },

      {
        key: "generalInformation.studentEnrollment.male",
        label: "Male Students",
      },
      {
        key: "generalInformation.studentEnrollment.female",
        label: "Female Students",
      },
      {
        key: "generalInformation.studentEnrollment.transgender",
        label: "Transgender Students",
      },
      {
        key: "generalInformation.studentEnrollment.total",
        label: "Total Students",
      },
      {
        key: "generalInformation.previousAccreditation.accreditedBefore",
        label: "Previously Accredited by NAAC?",
        type: "boolean",
      },
    ],
    "Academic Information": [
      {
        key: "academicInformation.sraCompliance.isOffersRecognizedPrograms",
        label: "Offers programs recognized by SRA?",
        type: "boolean",
      },
      {
        key: "academicInformation.recognizedRegionalUnits[0].isRecognized", // Assuming we check the first one or logic needs adjustment
        label: "Has any recognized Off-campus/Regional Centre?",
        type: "boolean",
      },
      {
        key: "academicInformation.ugcRecognitionDetails.section2f.recognitionStatus",
        label: "Recognized under Section 2(f) of UGC Act",
        type: "selectYesNo",
      },
      {
        key: "academicInformation.ugcRecognitionDetails.section2f.recognitionDocument",
        label: "Section 2(f) Document",
        type: "file",
      },
      {
        key: "academicInformation.ugcRecognitionDetails.section2f.dateOfRecognition",
        label: "Date of Recognition under Section 2(f)",
        type: "date",
      },
      {
        key: "academicInformation.ugcRecognitionDetails.section12b.recognitionStatus",
        label: "Recognized under Section 12(B) of UGC Act",
        type: "selectYesNo",
      },
      {
        key: "academicInformation.ugcRecognitionDetails.section12b.recognitionDocument",
        label: "Section 12(B) Document",
        type: "file",
      },
      {
        key: "academicInformation.ugcRecognitionDetails.section12b.dateOfRecognition",
        label: "Date of Recognition under Section 12(B)",
        type: "date",
      },
      {
        key: "academicInformation.ugcRecognitionDetails.section3.recognitionStatus",
        label: "Recognized under Section 3 of UGC Act",
        type: "selectYesNo",
      },
      {
        key: "academicInformation.ugcRecognitionDetails.section3.recognitionDocument",
        label: "Section 3 Document",
        type: "file",
      },
      {
        key: "academicInformation.ugcRecognitionDetails.section3.dateOfRecognition",
        label: "Date of Recognition under Section 3",
        type: "date",
      },
      {
        key: "academicInformation.parentMinistryJurisdiction.isUnderJurisdiction",
        label: "Under the purview of a Central/State Ministry?",
        type: "boolean",
      },
      {
        key: "academicInformation.parentMinistryJurisdiction.jurisdictionType",
        label: "Specify Ministry (Central/State)",
      },
      {
        key: "academicInformation.parentMinistryJurisdiction.nameOfTheMinistry",
        label: "Name of Ministry",
      },
      {
        key: "academicInformation.parentMinistryJurisdiction.jurisdictionDocument",
        label: "Ministry Jurisdiction Document",
        type: "file",
      },
    ],
    "Declaration & Payment": [
      {
        key: "declarationAndPayment.affidavitDocument",
        label: "Affidavit Document",
        type: "file",
      },
      { key: "declarationAndPayment.gstNumber", label: "GST Number" },
    ],
  };

  // CHANGED: renderStepContent now uses the getNestedValue helper and reads from previewData.
  const renderStepContent = (stepName) => {
    const fields = previewConfig[stepName] || [];
    return fields?.map((field) => (
      <DataRow
        key={field.key}
        label={field.label}
        value={formatDisplayValue(
          getNestedValue(previewData, field.key),
          field.type
        )}
      />
    ));
  };

  // CHANGED: This function is updated to read from the nested previewData structure.
  const renderAccreditationHistory = () => {
    const isAccredited = getNestedValue(
      previewData,
      "generalInformation.previousAccreditation.accreditedBefore"
    );
    const records =
      getNestedValue(
        previewData,
        "generalInformation.previousAccreditation.accreditationRecords"
      ) || [];

    if (!isAccredited || records.length === 0) return null;

    return (
      <Box sx={{ mt: 2, p: 2, border: "1px solid #ccc", borderRadius: 1 }}>
        <Typography variant="h6" gutterBottom>
          Accreditation History
        </Typography>
        {records.map((item, index) => (
          <Box key={index} sx={{ mb: 2, p: 1, borderBottom: "1px solid #ddd" }}>
            <DataRow
              label={`Cycle ${item.cycle || index + 1} Grade`}
              value={item.grade || "N/A"}
            />
            <DataRow label="CGPA" value={item.cgpa || "N/A"} />
            <DataRow
              label="Date of Declaration"
              value={formatDisplayValue(item.declarationDate, "date")}
            />
          </Box>
        ))}
      </Box>
    );
  };

  // CHANGED: This function is updated to read from the nested previewData structure.
  const renderCampuses = () => {
    const campuses =
      getNestedValue(
        previewData,
        "academicInformation.recognizedRegionalUnits"
      ) || [];
    if (campuses.length === 0 || !campuses.some((c) => c.isRecognized))
      return null;

    return (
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
          Off-Campus / Regional Centres
        </Typography>
        {campuses
          .filter((c) => c.isRecognized)
          .map((campus, index) => (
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
                Campus {index + 1}
              </Typography>
              <DataRow
                label="Name of Campus"
                value={campus.campusName || "N/A"}
              />
              <DataRow label="Country" value={campus.country || "N/A"} />
              <DataRow label="State" value={campus.state || "N/A"} />
              <DataRow label="Address" value={campus.address || "N/A"} />
              <DataRow
                label="UGC Approval Document"
                value={formatDisplayValue(campus.approvalDocument, "file")}
              />
            </Box>
          ))}
      </Box>
    );
  };

  // CHANGED: This function is completely rewritten to match the complex API structure for programmes.
  const renderProgrammes = () => {
    const academicDetails = getNestedValue(
      previewData,
      "academicInformation.academicProgramDetails"
    );
    if (!academicDetails) return null;

    const { totalProgramsByLevel, programDisciplinesByLevel } = academicDetails;
    if (!totalProgramsByLevel || !programDisciplinesByLevel) return null;

    return (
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
        {Object.keys(programDisciplinesByLevel).map((level) => (
          <Box key={level} sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ fontStyle: "italic", mb: 2 }}>
              {level} Programmes
            </Typography>
            {programDisciplinesByLevel[level].map((prog, index) => (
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
                  Programme Entry {index + 1} ({level})
                </Typography>
                <DataRow
                  label="Department"
                  value={prog.departmentName || "N/A"}
                />
                <DataRow label="Degree" value={prog.degreeName || "N/A"} />
                <DataRow
                  label="Specialization"
                  value={prog.specializationName || "N/A"}
                />
                <DataRow
                  label="SRA Recognition"
                  value={prog.sraRecognitionStatus?.sraName || "N/A"}
                />
              </Box>
            ))}
          </Box>
        ))}
      </Box>
    );
  };

  // --- Loading and Error States ---
  if (loading) {
    return (
      <Box p={3} display="flex" justifyContent="center" alignItems="center">
        <CircularProgress />
        <Typography variant="h6" sx={{ ml: 2 }}>
          Loading Preview...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box p={3}>
        <Typography variant="h6" color="error">
          Error
        </Typography>
        <Typography>{error}</Typography>
      </Box>
    );
  }

  if (!previewData || !steps) {
    return (
      <Box p={3}>
        <Typography variant="h6">Preview Not Available</Typography>
        <Typography>Form data could not be loaded.</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom component="h1">
        University Registration Form Preview
      </Typography>
      {steps?.map((stepName, index) => (
        <Accordion
          key={index}
          expanded={expandedIndex === index}
          onChange={(event, isExpanded) => {
            setExpandedIndex(isExpanded ? index : false);
            if (!isExpanded) setEditingStepIndex(null); // optional auto-cancel
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Box display="flex" alignItems="center" width="100%">
              <Typography variant="h6">{stepName}</Typography>
              {editingStepIndex === index ? (
                <Button
                  variant="outlined"
                  size="small"
                  color="error"
                  onClick={(event) => {
                    event.stopPropagation();
                    setEditingStepIndex(null); // cancel edit
                  }}
                  sx={{ ml: "auto" }}
                >
                  Cancel
                </Button>
              ) : (
                <Button
                  variant="text"
                  size="small"
                  startIcon={<EditIcon />}
                  onClick={(event) => handleEditClick(event, index)}
                  sx={{ ml: "auto" }}
                >
                  Edit
                </Button>
              )}
            </Box>
          </AccordionSummary>

          <AccordionDetails>
            {editingStepIndex === index ? (
              <Box mt={1}>{renderEditComponent(stepName)}</Box>
            ) : (
              <>
                {renderStepContent(stepName)}

                {stepName === "General Information" &&
                  renderAccreditationHistory()}
                {stepName === "Academic Information" && renderCampuses()}
                {stepName === "Academic Information" && renderProgrammes()}
              </>
            )}
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export default UniversityPreview;
