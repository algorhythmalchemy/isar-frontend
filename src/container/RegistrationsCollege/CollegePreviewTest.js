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
import dayjs from "dayjs";
import EditIcon from "@mui/icons-material/Edit";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { getInstituteDetails, PreviewFile } from "@/lib/axiosApiServices";
import { useAuth } from "@/context/AuthContext";
import { getAuthToken } from "@/utils/authTokenManager";

// Helper to display a key-value pair neatly
const DataRow = ({ label, value }) => (
  <Grid
    container
    spacing={2}
    sx={{ mb: 1.5, borderBottom: "1px solid #eee", pb: 1 }}
  >
    <Grid size={{ xs: 12, md: 5 }}>
      <Typography variant="body1" sx={{ fontWeight: "bold" }}>
        {label}:
      </Typography>
    </Grid>
    <Grid size={{ xs: 12, md: 7 }}>
      <Typography variant="body1" sx={{ wordBreak: "break-word" }}>
        {value}
      </Typography>
    </Grid>
  </Grid>
);

// Helper to format values for display
const formatDisplayValue = (value, fieldType, userId) => {
  if (value === null || value === undefined || value === "") return "N/A";

  if (fieldType === "file") {
    const fileId = value?.fileId || (typeof value === "string" ? value : null);
    const fileLabel = value?.purpose || "View File";

    const handlePreview = async (e) => {
      e.preventDefault();
      try {
        if (!fileId) return;
        const result = await PreviewFile(fileId);
        if (result instanceof Blob) {
          const blobUrl = URL.createObjectURL(result);
          window.open(blobUrl, "_blank", "noopener,noreferrer");
        } else {
          alert("File not available");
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
        title={fileLabel}
      >
        View File
      </Button>
    );
  }
  
  if (fieldType === "date") {
    // Handle different date formats from API
    if (typeof value === "string" && value.includes("-")) {
      // Handle MM-YYYY format
      if (value.match(/^\d{2}-\d{4}$/)) {
        return value;
      }
      // Handle DD-MM-YYYY format
      if (dayjs(value, "DD-MM-YYYY").isValid()) {
        return value;
      }
    }
    if (dayjs(value).isValid()) {
      return dayjs(value).format("DD-MM-YYYY");
    }
    return value;
  }
  
  if (fieldType === "boolean") return value ? "Yes" : "No";
  if (fieldType === "radioYesNo" || fieldType === "selectYesNo") {
    if (value === "yes" || value === true) return "Yes";
    if (value === "no" || value === false) return "No";
  }
  if (typeof value === "object" && value.name) return value.name;
  return String(value);
};

// Helper function to get nested values safely
const getNestedValue = (obj, path) => {
  return path.split('.').reduce((current, key) => current?.[key], obj);
};

// Helper function to map numeric codes to readable values
const mapCodeToValue = (code, type) => {
  const mappings = {
    natureByAct: { 1: "Central", 2: "State", 3: "Private" },
    specialStatus: { 1: "Deemed", 2: "Regular", 3: "Other" },
    natureByManagement: { 1: "Government", 2: "Private", 3: "Grant-in-Aid" },
    genderClassification: { 1: "Male", 2: "Female", 3: "Co-educational" },
    discipline: { 1: "Single", 2: "Multi", 3: "Specialized", 4: "Comprehensive" },
    state: { 3: "Maharashtra", 19: "West Bengal" }, // Add more as needed
    district: { 19: "Kolkata" }, // Add more as needed
  };
  
  return mappings[type]?.[code] || code;
};

const CollegePreviewTest = ({ values, steps, onEdit }) => {
  const { userInfo } = useAuth();
  const userId = userInfo?.userId;
  const userRegId = userInfo?.family_name;

  const token = getAuthToken();
  const [isMounted, setIsMounted] = useState(false);
  const [previewData, setPreviewData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleEditClick = (event, stepIndex) => {
    event.stopPropagation();
    onEdit(stepIndex);
  };

  useEffect(() => {
    const fetchInstituteData = async () => {
      if (!userRegId) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const data = await getInstituteDetails(userRegId);
        if (data) {
          setPreviewData(data);
        } else {
          setError("No details found for this institute.");
        }
      } catch (err) {
        console.error("Error fetching institute details:", err);
        setError("Failed to fetch institute details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchInstituteData();
  }, [userRegId]);

  if (!isMounted) {
    return (
      <Box p={3}>
        <Typography variant="h6">Loading Preview...</Typography>
      </Box>
    );
  }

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

  // Updated preview config based on API response structure
  const previewConfig = {
    "Basic Eligibility": [
      {
        path: "basicEligibility.establishmentInfo.establishmentDocument",
        label: "Document for Establishment of University",
        type: "file",
      },
      {
        path: "basicEligibility.establishmentInfo.establishmentDate",
        label: "Date of Establishment",
        type: "date",
      },
      {
        path: "basicEligibility.graduationRecord.recordsAvailable",
        label: "Two Batches of Students Graduated",
        type: "boolean",
      },
      {
        path: "basicEligibility.graduationRecord.latestGraduationYear",
        label: "Year of Graduation (Latest Batch)",
      },
      {
        path: "basicEligibility.graduationRecord.secondLatestGraduationYear",
        label: "Year of Graduation (Second Latest Batch)",
      },
    ],
    "General Details": [
      {
        path: "generalInformation.institutionDetails.name",
        label: "Name of the Institution",
      },
      {
        path: "basicDetails.mhrdAisheId",
        label: "AISHE ID",
      },
      {
        path: "generalInformation.institutionDetails.aisheCertificateDocument",
        label: "AISHE Certificate",
        type: "file",
      },
      {
        path: "generalInformation.institutionDetails.addressLine1",
        label: "Address Line 1",
      },
      {
        path: "generalInformation.institutionDetails.addressLine2",
        label: "Address Line 2",
      },
      {
        path: "generalInformation.institutionDetails.state",
        label: "State",
        mapper: (value) => mapCodeToValue(value, "state"),
      },
      {
        path: "generalInformation.institutionDetails.district",
        label: "District",
        mapper: (value) => mapCodeToValue(value, "district"),
      },
      {
        path: "generalInformation.institutionDetails.townOrCity",
        label: "City",
      },
      {
        path: "generalInformation.institutionDetails.pincode",
        label: "Pincode",
      },
      {
        path: "generalInformation.institutionDetails.locationType",
        label: "Location Type",
      },
      {
        path: "generalInformation.institutionDetails.websiteUrl",
        label: "Website",
      },
      {
        path: "generalInformation.communicationDetails.headOfInstitution",
        label: "Head of Institution Name",
      },
      {
        path: "generalInformation.communicationDetails.headDesignation",
        label: "Designation",
      },
      {
        path: "basicDetails.mobileNo",
        label: "Registered Mobile Number",
      },
      {
        path: "generalInformation.communicationDetails.alternateMobileNumber",
        label: "Alternate Number",
      },
      {
        path: "basicDetails.institutionEmailId",
        label: "Registered Email",
      },
      {
        path: "generalInformation.communicationDetails.alternateEmailId",
        label: "Alternate e-mail",
      },
      {
        path: "generalInformation.qualityAssuranceDetails.iqacDirectorName",
        label: "Name of the IQAC Director",
      },
      {
        path: "generalInformation.qualityAssuranceDetails.directorDesignation",
        label: "IQAC Director Designation",
      },
      {
        path: "generalInformation.qualityAssuranceDetails.primaryMobileNumber",
        label: "IQAC Mobile Number",
      },
      {
        path: "generalInformation.qualityAssuranceDetails.alternateMobileNumber",
        label: "IQAC Alternate Number",
      },
      {
        path: "generalInformation.qualityAssuranceDetails.officialEmailId",
        label: "IQAC Official e-mail",
      },
      {
        path: "generalInformation.qualityAssuranceDetails.alternateEmailId",
        label: "IQAC Alternate e-mail",
      },
      {
        path: "generalInformation.classification.natureByManagement",
        label: "Nature by Management",
        mapper: (value) => mapCodeToValue(value, "natureByManagement"),
      },
      {
        path: "generalInformation.classification.genderClassification",
        label: "Gender Classification",
        mapper: (value) => mapCodeToValue(value, "genderClassification"),
      },
      {
        path: "generalInformation.classification.natureByAct",
        label: "Nature by Act",
        mapper: (value) => mapCodeToValue(value, "natureByAct"),
      },
      {
        path: "generalInformation.minorityStatus.minorityInstitution",
        label: "Is it a Minority Institution?",
        type: "boolean",
      },
      {
        path: "generalInformation.minorityStatus.minorityCertificateDocument",
        label: "Minority Status Certificate",
        type: "file",
      },
      {
        path: "basicDetails.institutionType",
        label: "Type of Institution",
      },
      {
        path: "generalInformation.classification.discipline",
        label: "Discipline Type",
        mapper: (value) => mapCodeToValue(value, "discipline"),
      },
      {
        path: "generalInformation.studentEnrollment.male",
        label: "Male Students",
      },
      {
        path: "generalInformation.studentEnrollment.female",
        label: "Female Students",
      },
      {
        path: "generalInformation.studentEnrollment.transgender",
        label: "Transgender Students",
      },
      {
        path: "generalInformation.studentEnrollment.total",
        label: "Total Students",
      },
      {
        path: "generalInformation.previousAccreditation.accreditedBefore",
        label: "Previously Accredited by NAAC?",
        type: "boolean",
      },
    ],
    "Academic Details": [
      {
        path: "academicInformation.sraCompliance.isOffersRecognizedPrograms",
        label: "Offers programs recognized by SRA?",
        type: "boolean",
      },
      {
        path: "academicInformation.ugcRecognitionDetails.section2f.recognitionStatus",
        label: "Recognized under Section 2(f) of UGC Act",
      },
      {
        path: "academicInformation.ugcRecognitionDetails.section2f.recognitionDocument",
        label: "Section 2(f) Document",
        type: "file",
      },
      {
        path: "academicInformation.ugcRecognitionDetails.section2f.dateOfRecognition",
        label: "Date of Recognition under Section 2(f)",
        type: "date",
      },
      {
        path: "academicInformation.ugcRecognitionDetails.section12b.recognitionStatus",
        label: "Recognized under Section 12(B) of UGC Act",
      },
      {
        path: "academicInformation.ugcRecognitionDetails.section12b.recognitionDocument",
        label: "Section 12(B) Document",
        type: "file",
      },
      {
        path: "academicInformation.ugcRecognitionDetails.section12b.dateOfRecognition",
        label: "Date of Recognition under Section 12(B)",
        type: "date",
      },
      {
        path: "academicInformation.ugcRecognitionDetails.section3.recognitionStatus",
        label: "Recognized under Section 3 of UGC Act",
      },
      {
        path: "academicInformation.ugcRecognitionDetails.section3.recognitionDocument",
        label: "Section 3 Document",
        type: "file",
      },
      {
        path: "academicInformation.ugcRecognitionDetails.section3.dateOfRecognition",
        label: "Date of Recognition under Section 3",
        type: "date",
      },
      {
        path: "academicInformation.parentMinistryJurisdiction.isUnderJurisdiction",
        label: "Under Parent Ministry Jurisdiction?",
        type: "boolean",
      },
      {
        path: "academicInformation.parentMinistryJurisdiction.jurisdictionType",
        label: "Jurisdiction Type",
      },
      {
        path: "academicInformation.parentMinistryJurisdiction.nameOfTheMinistry",
        label: "Name of the Ministry",
      },
      {
        path: "academicInformation.parentMinistryJurisdiction.jurisdictionDocument",
        label: "Jurisdiction Document",
        type: "file",
      },
    ],
    "Declaration & Payment": [
      {
        path: "declarationAndPayment.affidavitDocument",
        label: "Affidavit Document",
        type: "file",
      },
      {
        path: "declarationAndPayment.gstNumber",
        label: "GST Number",
      },
      {
        path: "declarationAndPayment.paymentCompleted",
        label: "Payment Completed",
        type: "boolean",
      },
    ],
  };

  const renderStepContent = (stepName) => {
    const fields = previewConfig[stepName] || [];

    if (fields.length === 0) {
      return (
        <Typography sx={{ p: 2, color: "text.secondary" }}>
          No information provided for this section.
        </Typography>
      );
    }

    return fields.map((field, index) => {
      let value = getNestedValue(previewData, field.path);
      
      // Apply mapper if provided
      if (field.mapper && value !== null && value !== undefined) {
        value = field.mapper(value);
      }

      return (
        <DataRow
          key={`${field.path}-${index}`}
          label={field.label}
          value={formatDisplayValue(value, field.type, userId)}
        />
      );
    });
  };

  // Render accreditation history
  const renderAccreditationHistory = () => {
    const accreditationRecords = previewData?.generalInformation?.previousAccreditation?.accreditationRecords;
    
    if (!accreditationRecords || accreditationRecords.length === 0) {
      return null;
    }

    return (
      <Box sx={{ mt: 2, p: 2, border: "1px solid #ccc", borderRadius: 1 }}>
        <Typography variant="h6" gutterBottom>
          Accreditation History
        </Typography>
        {accreditationRecords.map((record, index) => (
          <Box key={index} sx={{ mb: 2, p: 1, borderBottom: "1px solid #ddd" }}>
            <DataRow
              label={`Cycle ${record.cycle || index + 1} Grade`}
              value={record.grade || "N/A"}
            />
            <DataRow label="CGPA" value={record.cgpa || "N/A"} />
            {record.declarationDate && (
              <DataRow
                label="Date of Declaration"
                value={formatDisplayValue(record.declarationDate, "date")}
              />
            )}
          </Box>
        ))}
      </Box>
    );
  };

  // Render SRA compliance details
  const renderSRACompliance = () => {
    const recognizedPrograms = previewData?.academicInformation?.sraCompliance?.recognizedPrograms;
    
    if (!recognizedPrograms || recognizedPrograms.length === 0) {
      return null;
    }

    return (
      <Box sx={{ mt: 2, p: 2, border: "1px solid #ccc", borderRadius: 1 }}>
        <Typography variant="h6" gutterBottom>
          SRA Recognized Programs
        </Typography>
        {recognizedPrograms.map((program, index) => (
          <Box key={index} sx={{ mb: 2, p: 1, borderBottom: "1px solid #ddd" }}>
            <DataRow
              label="Selected SRA"
              value={program.selectedSra || "N/A"}
            />
            <DataRow
              label="Recognition Document"
              value={formatDisplayValue(program.recognitionDocument, "file", userId)}
            />
          </Box>
        ))}
      </Box>
    );
  };

  // Render regional units/campuses
  const renderRegionalUnits = () => {
    const regionalUnits = previewData?.academicInformation?.recognizedRegionalUnits;
    
    if (!regionalUnits || regionalUnits.length === 0) {
      return null;
    }

    return (
      <Box sx={{ mt: 2, p: 2, border: "1px solid #ccc", borderRadius: 1 }}>
        <Typography variant="h6" gutterBottom>
          Regional Units / Off-Campus Centers
        </Typography>
        {regionalUnits.map((unit, index) => (
          <Box key={index} sx={{ mb: 2, p: 2, border: "1px solid #ddd", borderRadius: 1, backgroundColor: "white" }}>
            <Typography sx={{ fontWeight: "bold", mb: 1.5 }}>
              Regional Unit {index + 1}
            </Typography>
            <DataRow label="Campus Name" value={unit.campusName || "N/A"} />
            <DataRow label="Country" value={unit.country || "N/A"} />
            <DataRow label="State" value={unit.state || "N/A"} />
            <DataRow label="Address" value={unit.address || "N/A"} />
            <DataRow label="Is Recognized" value={formatDisplayValue(unit.isRecognized, "boolean")} />
            <DataRow
              label="Approval Document"
              value={formatDisplayValue(unit.approvalDocument, "file", userId)}
            />
          </Box>
        ))}
      </Box>
    );
  };

  // Render academic programs
  const renderAcademicPrograms = () => {
    const programDetails = previewData?.academicInformation?.academicProgramDetails;
    
    if (!programDetails) {
      return null;
    }

    return (
      <Box sx={{ mt: 2, p: 2, border: "1px solid #ccc", borderRadius: 1 }}>
        <Typography variant="h6" gutterBottom>
          Academic Programs
        </Typography>
        
        {/* Total Programs by Level */}
        {programDetails.totalProgramsByLevel && (
          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>
              Programs by Level:
            </Typography>
            {programDetails.totalProgramsByLevel.map((level, index) => (
              <DataRow
                key={index}
                label={`${level.level} Programs`}
                value={level.numberOfPrograms}
              />
            ))}
          </Box>
        )}

        {/* Program Disciplines by Level */}
        {programDetails.programDisciplinesByLevel && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>
              Program Details:
            </Typography>
            {Object.entries(programDetails.programDisciplinesByLevel).map(([level, programs]) => (
              <Box key={level} sx={{ mb: 2, pl: 2, borderLeft: "3px solid #1976d2" }}>
                <Typography variant="subtitle2" sx={{ fontWeight: "bold", mb: 1 }}>
                  {level} Level Programs:
                </Typography>
                {programs.map((program, index) => (
                  <Box key={index} sx={{ mb: 2, p: 2, border: "1px solid #e0e0e0", borderRadius: 1, backgroundColor: "#fafafa" }}>
                    <Typography variant="body1" sx={{ fontWeight: "bold", mb: 1 }}>
                      Program {index + 1}
                    </Typography>
                    <DataRow label="Degree Name" value={program.degreeName || "N/A"} />
                    <DataRow label="Department Name" value={program.departmentName || "N/A"} />
                    <DataRow label="Specialization" value={program.specializationName || "N/A"} />
                    <DataRow 
                      label="SRA Recognition" 
                      value={program.sraRecognitionStatus?.sraName || "N/A"} 
                    />
                  </Box>
                ))}
              </Box>
            ))}
          </Box>
        )}
      </Box>
    );
  };

  const defaultSteps = ["Basic Eligibility", "General Details", "Academic Details", "Declaration & Payment"];
  const stepsToRender = steps || defaultSteps;

  return (
    <Box>
      {stepsToRender.map((stepName, index) => (
        <Accordion key={index} defaultExpanded={index === 0}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6">{stepName}</Typography>
            {onEdit && (
              <Button
                variant="text"
                size="small"
                startIcon={<EditIcon />}
                onClick={(event) => handleEditClick(event, index)}
                sx={{ mr: 2, ml: "auto" }}
              >
                Edit
              </Button>
            )}
          </AccordionSummary>
          <AccordionDetails>
            {renderStepContent(stepName)}
            {stepName === "General Details" && renderAccreditationHistory()}
            {stepName === "Academic Details" && renderSRACompliance()}
            {stepName === "Academic Details" && renderRegionalUnits()}
            {stepName === "Academic Details" && renderAcademicPrograms()}
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export default CollegePreviewTest;