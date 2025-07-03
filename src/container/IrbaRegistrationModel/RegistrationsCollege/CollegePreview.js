import React, { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import EditIcon from "@mui/icons-material/Edit";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import {
  getClarificationStepAll,
  getInstituteDetails,
  PreviewFile,
  statusClarification,
} from "@/lib/axiosApiServices"; // Assuming this is your API service
import BasicEligibilityCollege from "./BasicEligibilityCollege";
import GeneralInformationCollege from "./GeneralInformationCollege";
import DeclarationPaymentCollege from "./DeclarationPaymentCollege";
import AcademicInformationCollege from "./AcademicInformationCollege";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/router";
import useNotifier from "@/components/NotifierProvider/useNotifier";

dayjs.extend(customParseFormat);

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

// REFINED Helper to format values for display
const formatDisplayValue = (value, fieldType) => {
  // Handles null, undefined, and empty strings, which are all considered "Not Applicable"
  if (value === null || value === undefined || value === "") {
    return "N/A";
  }

  if (fieldType === "file") {
    const handlePreview = async (e) => {
      e.preventDefault();
      try {
        const mediaId = String(value);
        // The check at the top already handles an empty fileId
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
    if (dayjs(value, ["MM-YYYY", "YYYY-MM"], true).isValid()) {
      return value;
    }
    if (dayjs(value).isValid()) {
      return dayjs(value).format("DD-MM-YYYY");
    }
    return String(value);
  }

  if (fieldType === "boolean") {
    return value ? "Yes" : "No";
  }

  // For all other cases (including the number 0), convert to a string and return.
  return String(value);
};

const CollegePreview = ({ steps, onEdit }) => {
  const router = useRouter();
  const { clarificationId } = router?.query;

  const [editIndex, setEditIndex] = useState(null);
  const [expandedIndex, setExpandedIndex] = useState(0);
  const { userInfo } = useAuth();
  const userRegId = userInfo?.family_name;
  const [previewData, setPreviewData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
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

  useEffect(() => {
    const controller = new AbortController();
    const fetchInstituteData = async () => {
      if (!userRegId) {
        setLoading(false);
        setError("User Registration ID not found.");
        return;
      }
      setLoading(true);
      setError(null);
      setPreviewData(null);
      try {
        const data = await getInstituteDetails(userRegId, {
          signal: controller.signal,
        });
        if (data) {
          setPreviewData(data);
        } else {
          setError("No details found for this institute.");
        }
      } catch (err) {
        if (err.name !== "CanceledError") {
          console.error("Error fetching institute details:", err);
          setError(
            "Failed to fetch institute details. Please try again later."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchInstituteData();

    return () => {
      controller.abort();
    };
  }, [userRegId]);

  useEffect(() => {
    if (clarificationId !== undefined) {
      getClarificationStepAllData(clarificationId);
    }
  }, [clarificationId]);

  const handleEditClick = (event, stepIndex) => {
    event.stopPropagation();
    if (editIndex !== stepIndex) {
      setExpandedIndex(stepIndex);
    }
    setEditIndex((prev) => (prev === stepIndex ? null : stepIndex));
  };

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
            clarificationId={true}
          />
        );
      case "Academic Details":
        return (
          <AcademicInformationCollege
            previewData={previewData}
            clarificationId={true}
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
              ?.latestGraduationYear
        )}
      />
      <DataRow
        label="Year of Graduation (Second Latest Batch)"
        value={formatDisplayValue(
          previewData &&
            previewData?.basicEligibility?.graduationRecord
              ?.secondLatestGraduationYear
        )}
      />
    </>
  );

  const renderGeneralDetails = () => (
    <>
      <DataRow
        label="Name of the College"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.institutionDetails?.name
        )}
      />
      <DataRow
        label="AISHE ID"
        value={formatDisplayValue(
          previewData && previewData?.basicDetails?.mhrdAisheId
        )}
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
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.institutionDetails
              ?.addressLine1
        )}
      />
      <DataRow
        label="Address Line 2"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.institutionDetails
              ?.addressLine2
        )}
      />
      <DataRow
        label="State"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.institutionDetails?.state
              ?.stateName
        )}
      />
      <DataRow
        label="District"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.institutionDetails?.district
              ?.districtName
        )}
      />
      <DataRow
        label="City"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.institutionDetails
              ?.townOrCity
        )}
      />
      <DataRow
        label="Pincode"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.institutionDetails?.pincode
        )}
      />
      <DataRow
        label="Location"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.institutionDetails
              ?.locationType
        )}
      />
      <DataRow
        label="Website"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.institutionDetails
              ?.websiteUrl
        )}
      />
      <DataRow
        label="Head of Institution Name"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.communicationDetails
              ?.headOfInstitution
        )}
      />
      <DataRow
        label="Designation"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.communicationDetails
              ?.headDesignation
        )}
      />
      <DataRow
        label="Registered Mobile Number"
        value={formatDisplayValue(previewData?.basicDetails?.mobileNo)}
      />
      <DataRow
        label="Alternate Number"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.communicationDetails
              ?.alternateMobileNumber
        )}
      />
      <DataRow
        label="Registered Email"
        value={formatDisplayValue(
          previewData && previewData?.basicDetails?.institutionEmailId
        )}
      />
      <DataRow
        label="Alternate e-mail"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.communicationDetails
              ?.alternateEmailId
        )}
      />
      <DataRow
        label="Name of the IQAC Director"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.qualityAssuranceDetails
              ?.iqacDirectorName
        )}
      />
      <DataRow
        label="Designation"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.qualityAssuranceDetails
              ?.directorDesignation
        )}
      />
      <DataRow
        label="Mobile Number"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.qualityAssuranceDetails
              ?.primaryMobileNumber
        )}
      />
      <DataRow
        label="Alternate Number"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.qualityAssuranceDetails
              ?.alternateMobileNumber
        )}
      />
      <DataRow
        label="Official e-mail"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.qualityAssuranceDetails
              ?.officialEmailId
        )}
      />
      <DataRow
        label="Alternate e-mail"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.qualityAssuranceDetails
              ?.alternateEmailId
        )}
      />
      <DataRow
        label="Nature of College (Gender)"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.classificationForClg
              ?.genderClassification?.genderCategory
        )}
      />
      <DataRow
        label="Nature of College (Management)"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.classificationForClg
              ?.natureByManagement?.ownership
        )}
      />
      <DataRow
        label="Private Category"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.classificationForClg
              ?.natureByManagement?.privateCategory?.managementTypeName
        )}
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
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.studentEnrollment?.male
        )}
      />
      <DataRow
        label="Female Students"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.studentEnrollment?.female
        )}
      />
      <DataRow
        label="Transgender Students"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.studentEnrollment
              ?.transgender
        )}
      />
      <DataRow
        label="Total Students"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.studentEnrollment?.total
        )}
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
        {previewData.generalInformationForClg.previousAccreditation.accreditationRecords.map(
          (item, index) => (
            <Box
              key={index}
              sx={{ mb: 2, p: 1, borderBottom: "1px solid #ddd" }}
            >
              <DataRow
                label={`Cycle ${item.cycle || index + 1} Grade`}
                value={formatDisplayValue(item.grade?.gradeName)}
              />
              <DataRow label="CGPA" value={formatDisplayValue(item.cgpa)} />
              <DataRow
                label="Date of Declaration"
                value={formatDisplayValue(item.declarationDate, "date")}
              />
            </Box>
          )
        )}
      </Box>
    );

  const renderAcademicDetails = () => (
    <>
      <DataRow
        label="Offers programs recognized by SRA?"
        value={formatDisplayValue(
          previewData &&
            previewData?.academicInformationForClg?.sraCompliance
              ?.isOffersRecognizedPrograms,
          "boolean"
        )}
      />
      <DataRow
        label="Type of College"
        value={formatDisplayValue(
          previewData &&
            previewData?.academicInformationForClg?.collegeAffiliationDetails
              ?.collegeType
        )}
      />
      <DataRow
        label="College Discipline"
        value={formatDisplayValue(
          previewData &&
            previewData?.academicInformationForClg?.collegeAffiliationDetails
              ?.collegeDiscipline?.disciplineName
        )}
      />
      <DataRow
        label="Recognized under Section 2(f) of UGC Act"
        value={formatDisplayValue(
          previewData &&
            previewData?.academicInformationForClg?.ugcRecognitionDetails
              ?.section2f?.recognitionStatus
        )}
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
        value={formatDisplayValue(
          previewData &&
            previewData?.academicInformationForClg?.ugcRecognitionDetails
              ?.section12b?.recognitionStatus
        )}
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
    const disciplinesByLevel =
      previewData &&
      previewData?.academicInformationForClg?.academicProgramDetails
        ?.programDisciplinesByLevel;

    if (!levels || levels.length === 0) {
      return null;
    }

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
        {levels.map((prog, index) => (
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
              value={formatDisplayValue(prog.level?.levelName)}
            />
            <DataRow
              label="Number of Programmes"
              value={formatDisplayValue(prog.numberOfPrograms)}
            />
            {disciplinesByLevel && disciplinesByLevel[prog.level.levelId] && (
              <Box sx={{ mt: 2, pl: 2, borderLeft: "3px solid #1976d2" }}>
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: "bold", mb: 1.5 }}
                >
                  Discipline Details:
                </Typography>
                {disciplinesByLevel[prog.level.levelId].map(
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
                        value={formatDisplayValue(
                          discipline.degreeName?.programName
                        )}
                      />
                      <DataRow
                        label="Specialization"
                        value={formatDisplayValue(
                          discipline.specializationName
                        )}
                      />
                      <DataRow
                        label="Department"
                        value={formatDisplayValue(discipline.departmentName)}
                      />
                      <DataRow
                        label="Affiliated University"
                        value={formatDisplayValue(
                          discipline.universityAffiliated?.universityName
                        )}
                      />
                      <DataRow
                        label="SRA Recognized"
                        value={formatDisplayValue(
                          discipline.sraRecognitionStatus?.sraName
                        )}
                      />
                      <DataRow
                        label="Affiliation Status"
                        value={formatDisplayValue(
                          discipline.affiliationStatus?.affiliationStatusName
                        )}
                      />
                    </Box>
                  )
                )}
              </Box>
            )}
          </Box>
        ))}
      </Box>
    );
  };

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
        {previewData.academicInformationForClg.sraCompliance.recognizedPrograms.map(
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
                value={formatDisplayValue(recognition.selectedSra?.sraName)}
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
        value={formatDisplayValue(
          previewData && previewData?.declarationAndPayment?.gstNumber
        )}
      />
    </>
  );

  // --- Main Render Logic ---
  // (This part remains the same as the previous correct answer)
  // ...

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

  const statusClarificationUpdate = async () => {
    try {
      const data = statusClarification(
        clarificationId,
        "clarification_submitted"
      );
      notify({
        message: `Successfully Updated`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
      router.push("/clarification/");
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

  return (
    <Box>
      <Typography variant="h4" gutterBottom component="h1">
        College Form Preview
      </Typography>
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
          <AccordionDetails>{renderEditComponent(stepName)}</AccordionDetails>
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

      <Grid container justifyContent="center" sx={{ mt: 2 }} size={{ xs: 12 }}>
        <Grid item>
          <Button
            disabled={clarificationId === undefined ? true : false}
            variant="contained"
            color="warning"
            onClick={() => {
              if (clarificationId !== undefined) {
                statusClarificationUpdate();
              }
            }}
          >
            Update
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default CollegePreview;
