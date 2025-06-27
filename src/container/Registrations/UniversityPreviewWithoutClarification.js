import React, { useEffect, useMemo, useState } from "react";
import Button from "@mui/material/Button";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import dayjs from "dayjs";
import EditIcon from "@mui/icons-material/Edit";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import InfoIcon from "@mui/icons-material/Info";
import { PreviewFile } from "@/lib/axiosApiServices"; // Assuming this is your API service
import BasicEligibility from "./BasicEligibility";
import GeneralInformation from "./GeneralInformation";
import AcademicInformation from "./AcademicInformation";
import DeclarationPayment from "./DeclarationPayment";
import { clarificationData } from "@/container/Dashboard/data"; // Assuming clarification data is here

// Helper to display a key-value pair neatly (with clarification support)
const DataRow = ({ label, value, itemId, clarificationMap }) => {
  const hasClarification = clarificationMap && clarificationMap.has(itemId);
  const clarificationMessage = hasClarification
    ? clarificationMap.get(itemId)
    : null;
  return (
    <Grid
      container
      spacing={2}
      sx={{
        mb: 1.5,
        borderBottom: "1px solid #eee",
        pb: 1,
        ...(hasClarification && {
          backgroundColor: "#fffbe6",
          borderLeft: "4px solid",
          borderColor: "warning.main",
          p: 1.5,
          borderRadius: 1,
          mb: 2,
        }),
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
        {hasClarification && (
          <Typography
            variant="caption"
            color="error"
            sx={{
              display: "flex",
              alignItems: "center",
              mt: 1,
              fontStyle: "italic",
            }}
          >
            <InfoIcon sx={{ fontSize: "1rem", mr: 0.5 }} />
            {clarificationMessage}
          </Typography>
        )}
      </Grid>
    </Grid>
  );
};

// Helper to format values for display (with file preview and type handling)
const formatDisplayValue = (value, fieldType) => {
  if (value === null || value === undefined || value === "") return "N/A";

  if (fieldType === "file") {
    const fileId =
      typeof value === "object" && value !== null ? value.fileId : value;
    if (!fileId) return "N/A";

    const handlePreview = async (e) => {
      e.preventDefault();
      try {
        const result = await PreviewFile(String(fileId));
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
  if (fieldType === "date" && dayjs(value).isValid())
    return dayjs(value).format("DD-MM-YYYY");
  if (fieldType === "boolean") return value ? "Yes" : "No";
  if (fieldType === "selectYesNo") {
    const lowerValue = String(value).toLowerCase();
    if (lowerValue === "yes" || lowerValue === "true") return "Yes";
    if (lowerValue === "no" || lowerValue === "false") return "No";
    return "N/A";
  }
  if (typeof value === "object" && value !== null && value.name)
    return value.name;

  return String(value);
};

const UniversityPreview = ({
  steps,
  onEdit,
  previewData,
  loading,
  error,
  useGeneralDetailsLabel,
}) => {
  const [editingStepIndex, setEditingStepIndex] = useState(null);
  const [expandedIndex, setExpandedIndex] = useState(0);

  const { clarificationMap, sectionsWithClarifications } = useMemo(() => {
    const emptyResult = {
      clarificationMap: new Map(),
      sectionsWithClarifications: new Set(),
    };
    if (
      !clarificationData ||
      !clarificationData.clarifications ||
      Object.keys(clarificationData.clarifications).length === 0
    ) {
      return emptyResult;
    }
    const activeClarification = Object.values(
      clarificationData.clarifications
    ).find((c) => c && c.status === "open");
    if (
      !activeClarification ||
      !Array.isArray(activeClarification.comments) ||
      activeClarification.comments.length === 0
    ) {
      return emptyResult;
    }
    const map = new Map(
      activeClarification.comments?.map((c) => [c.itemId, c.clarification])
    );
    const sections = new Set(
      activeClarification.comments?.map((c) => c.section)
    );
    return { clarificationMap: map, sectionsWithClarifications: sections };
  }, [clarificationData]);

  useEffect(() => {
    if (sectionsWithClarifications.size > 0) {
      const firstClarificationSectionIndex = steps.findIndex((step) =>
        sectionsWithClarifications.has(step)
      );
      setExpandedIndex(
        firstClarificationSectionIndex !== -1
          ? firstClarificationSectionIndex
          : 0
      );
    } else {
      setExpandedIndex(0);
    }
  }, [sectionsWithClarifications, steps]);

  const handleEditClick = (event, stepIndex) => {
    event.stopPropagation();
    if (editingStepIndex !== stepIndex) {
      setExpandedIndex(stepIndex);
    }
    setEditingStepIndex((prev) => (prev === stepIndex ? null : stepIndex));
  };

  const generalInfoStepName = useGeneralDetailsLabel
    ? "General Details"
    : "General Information";

  const renderEditComponent = (stepName) => {
    switch (stepName) {
      case "Basic Eligibility":
        return <BasicEligibility />;
      case "General Information":
      case "General Details":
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

  const renderBasicEligibility = () => {
    const data = previewData?.basicEligibility;
    return (
      <>
        <DataRow
          label="Document for Establishment of University"
          itemId="establishmentDocument"
          clarificationMap={clarificationMap}
          value={formatDisplayValue(
            data?.establishmentInfo?.establishmentDocument,
            "file"
          )}
        />
        <DataRow
          label="Date of Establishment"
          itemId="establishmentDate"
          clarificationMap={clarificationMap}
          value={formatDisplayValue(
            data?.establishmentInfo?.establishmentDate,
            "date"
          )}
        />
        <DataRow
          label="Two Batches of Students Graduated"
          itemId="twoBatchesGraduated"
          clarificationMap={clarificationMap}
          value={formatDisplayValue(
            data?.graduationRecord?.recordsAvailable,
            "boolean"
          )}
        />
        <DataRow
          label="Year of Graduation (Latest Batch)"
          itemId="latestGraduationYear"
          clarificationMap={clarificationMap}
          value={data?.graduationRecord?.latestGraduationYear || "N/A"}
        />
        <DataRow
          label="Year of Graduation (Second Latest Batch)"
          itemId="secondLatestGraduationYear"
          clarificationMap={clarificationMap}
          value={data?.graduationRecord?.secondLatestGraduationYear || "N/A"}
        />
      </>
    );
  };

  const renderGeneralInformation = () => {
    const generalInfo = previewData?.generalInformation;
    const basicDetails = previewData?.basicDetails;
    return (
      <>
        <DataRow
          label="Name of the University"
          itemId="universityName"
          clarificationMap={clarificationMap}
          value={generalInfo?.institutionDetails?.name || "N/A"}
        />
        <DataRow
          label="AISHE ID"
          itemId="aisheId"
          clarificationMap={clarificationMap}
          value={basicDetails?.mhrdAisheId || "N/A"}
        />
        <DataRow
          label="AISHE Certificate"
          itemId="aisheCertificate"
          clarificationMap={clarificationMap}
          value={formatDisplayValue(
            generalInfo?.institutionDetails?.aisheCertificateDocument,
            "file"
          )}
        />
        <DataRow
          label="Address Line 1"
          itemId="addressLine1"
          clarificationMap={clarificationMap}
          value={generalInfo?.institutionDetails?.addressLine1 || "N/A"}
        />
        <DataRow
          label="Address Line 2"
          itemId="addressLine2"
          clarificationMap={clarificationMap}
          value={generalInfo?.institutionDetails?.addressLine2 || "N/A"}
        />
        <DataRow
          label="State"
          itemId="state"
          clarificationMap={clarificationMap}
          value={generalInfo?.institutionDetails?.state?.stateName || "N/A"}
        />
        <DataRow
          label="District"
          itemId="district"
          clarificationMap={clarificationMap}
          value={
            generalInfo?.institutionDetails?.district?.districtName || "N/A"
          }
        />
        <DataRow
          label="City"
          itemId="city"
          clarificationMap={clarificationMap}
          value={generalInfo?.institutionDetails?.townOrCity || "N/A"}
        />
        <DataRow
          label="Pincode"
          itemId="pincode"
          clarificationMap={clarificationMap}
          value={generalInfo?.institutionDetails?.pincode || "N/A"}
        />
        <DataRow
          label="Location"
          itemId="locationType"
          clarificationMap={clarificationMap}
          value={generalInfo?.institutionDetails?.locationType || "N/A"}
        />
        <DataRow
          label="Website"
          itemId="website"
          clarificationMap={clarificationMap}
          value={generalInfo?.institutionDetails?.websiteUrl || "N/A"}
        />
        <DataRow
          label="Head of Institution Name"
          itemId="headOfInstitutionName"
          clarificationMap={clarificationMap}
          value={generalInfo?.communicationDetails?.headOfInstitution || "N/A"}
        />
        <DataRow
          label="Designation"
          itemId="headDesignation"
          clarificationMap={clarificationMap}
          value={generalInfo?.communicationDetails?.headDesignation || "N/A"}
        />
        <DataRow
          label="Registered Mobile Number"
          itemId="registeredMobile"
          clarificationMap={clarificationMap}
          value={basicDetails?.mobileNo || "N/A"}
        />
        <DataRow
          label="Alternate Number"
          itemId="headAlternateMobile"
          clarificationMap={clarificationMap}
          value={
            generalInfo?.communicationDetails?.alternateMobileNumber || "N/A"
          }
        />
        <DataRow
          label="Registered Email"
          itemId="registeredEmail"
          clarificationMap={clarificationMap}
          value={basicDetails?.institutionEmailId || "N/A"}
        />
        <DataRow
          label="Alternate e-mail"
          itemId="headAlternateEmail"
          clarificationMap={clarificationMap}
          value={generalInfo?.communicationDetails?.alternateEmailId || "N/A"}
        />
        <DataRow
          label="Name of the IQAC Director"
          itemId="iqacDirectorName"
          clarificationMap={clarificationMap}
          value={
            generalInfo?.qualityAssuranceDetails?.iqacDirectorName || "N/A"
          }
        />
        <DataRow
          label="Designation"
          itemId="iqacDirectorDesignation"
          clarificationMap={clarificationMap}
          value={
            generalInfo?.qualityAssuranceDetails?.directorDesignation || "N/A"
          }
        />
        <DataRow
          label="Mobile Number"
          itemId="iqacPrimaryMobile"
          clarificationMap={clarificationMap}
          value={
            generalInfo?.qualityAssuranceDetails?.primaryMobileNumber || "N/A"
          }
        />
        <DataRow
          label="Alternate Number"
          itemId="iqacAlternateMobile"
          clarificationMap={clarificationMap}
          value={
            generalInfo?.qualityAssuranceDetails?.alternateMobileNumber || "N/A"
          }
        />
        <DataRow
          label="Official e-mail"
          itemId="iqacOfficialEmail"
          clarificationMap={clarificationMap}
          value={generalInfo?.qualityAssuranceDetails?.officialEmailId || "N/A"}
        />
        <DataRow
          label="Alternate e-mail"
          itemId="iqacAlternateEmail"
          clarificationMap={clarificationMap}
          value={
            generalInfo?.qualityAssuranceDetails?.alternateEmailId || "N/A"
          }
        />
        <DataRow
          label="Nature of the University"
          itemId="universityNature"
          clarificationMap={clarificationMap}
          value={
            generalInfo?.classification?.natureByAct?.establishName || "N/A"
          }
        />
        <DataRow
          label="Is it a Minority Institution?"
          itemId="isMinorityInstitution"
          clarificationMap={clarificationMap}
          value={formatDisplayValue(
            generalInfo?.minorityStatus?.minorityInstitution,
            "boolean"
          )}
        />
        <DataRow
          label="Minority Status Certificate"
          itemId="minorityStatusDoc"
          clarificationMap={clarificationMap}
          value={formatDisplayValue(
            generalInfo?.minorityStatus?.minorityCertificateDocument,
            "file"
          )}
        />
        <DataRow
          label="Male Students"
          itemId="maleStudents"
          clarificationMap={clarificationMap}
          value={generalInfo?.studentEnrollment?.male ?? "N/A"}
        />
        <DataRow
          label="Female Students"
          itemId="femaleStudents"
          clarificationMap={clarificationMap}
          value={generalInfo?.studentEnrollment?.female ?? "N/A"}
        />
        <DataRow
          label="Transgender Students"
          itemId="transgenderStudents"
          clarificationMap={clarificationMap}
          value={generalInfo?.studentEnrollment?.transgender ?? "N/A"}
        />
        <DataRow
          label="Total Students"
          itemId="totalStudents"
          clarificationMap={clarificationMap}
          value={generalInfo?.studentEnrollment?.total ?? "N/A"}
        />
        <DataRow
          label="Previously Accredited by NAAC?"
          itemId="previouslyAccredited"
          clarificationMap={clarificationMap}
          value={formatDisplayValue(
            generalInfo?.previousAccreditation?.accreditedBefore,
            "boolean"
          )}
        />
      </>
    );
  };

  const renderAccreditationHistory = () => {
    const accreditation =
      previewData?.generalInformation?.previousAccreditation;
    if (
      !accreditation?.accreditedBefore ||
      !accreditation.accreditationRecords?.length
    )
      return null;

    return (
      <Box sx={{ mt: 2, p: 2, border: "1px solid #ccc", borderRadius: 1 }}>
        <Typography variant="h6" gutterBottom>
          Accreditation History
        </Typography>
        {accreditation.accreditationRecords.map((item, index) => (
          <Box key={index} sx={{ mb: 2, p: 1, borderBottom: "1px solid #ddd" }}>
            <DataRow
              label={`Cycle ${item.cycle || index + 1} Grade`}
              itemId={`accreditation_cycle_${item.cycle}_grade`}
              clarificationMap={clarificationMap}
              value={item.grade?.gradeName || "N/A"}
            />
            <DataRow
              label="CGPA"
              itemId={`accreditation_cycle_${item.cycle}_cgpa`}
              clarificationMap={clarificationMap}
              value={item.cgpa || "N/A"}
            />
            <DataRow
              label="Date of Declaration"
              itemId={`accreditation_cycle_${item.cycle}_date`}
              clarificationMap={clarificationMap}
              value={formatDisplayValue(item.declarationDate, "date")}
            />
          </Box>
        ))}
      </Box>
    );
  };

  const renderAcademicInformation = () => {
    const academicInfo = previewData?.academicInformation;
    return (
      <>
        <DataRow
          label="Offers programs recognized by SRA?"
          itemId="offersSraRecognizedPrograms"
          clarificationMap={clarificationMap}
          value={formatDisplayValue(
            academicInfo?.sraCompliance?.isOffersRecognizedPrograms,
            "boolean"
          )}
        />
        <DataRow
          label="Has any recognized Off-campus/Regional Centre?"
          itemId="hasOffCampus"
          clarificationMap={clarificationMap}
          value={formatDisplayValue(
            academicInfo?.recognizedRegionalUnits?.[0]?.isRecognized,
            "boolean"
          )}
        />
        <DataRow
          label="Recognized under Section 2(f) of UGC Act"
          itemId="ugcSection2fStatus"
          clarificationMap={clarificationMap}
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section2f?.recognitionStatus,
            "selectYesNo"
          )}
        />
        <DataRow
          label="Section 2(f) Document"
          itemId="ugcSection2fDoc"
          clarificationMap={clarificationMap}
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section2f?.recognitionDocument,
            "file"
          )}
        />
        <DataRow
          label="Date of Recognition under Section 2(f)"
          itemId="ugcSection2fDate"
          clarificationMap={clarificationMap}
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section2f?.dateOfRecognition,
            "date"
          )}
        />
        <DataRow
          label="Recognized under Section 12(B) of UGC Act"
          itemId="ugcSection12bStatus"
          clarificationMap={clarificationMap}
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section12b?.recognitionStatus,
            "selectYesNo"
          )}
        />
        <DataRow
          label="Section 12(B) Document"
          itemId="ugcSection12bDoc"
          clarificationMap={clarificationMap}
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section12b
              ?.recognitionDocument,
            "file"
          )}
        />
        <DataRow
          label="Date of Recognition under Section 12(B)"
          itemId="ugcSection12bDate"
          clarificationMap={clarificationMap}
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section12b?.dateOfRecognition,
            "date"
          )}
        />
        <DataRow
          label="Under the purview of a Central/State Ministry?"
          itemId="isUnderMinistryJurisdiction"
          clarificationMap={clarificationMap}
          value={formatDisplayValue(
            academicInfo?.parentMinistryJurisdiction?.isUnderJurisdiction,
            "boolean"
          )}
        />
        <DataRow
          label="Specify Ministry (Central/State)"
          itemId="ministryJurisdictionType"
          clarificationMap={clarificationMap}
          value={
            academicInfo?.parentMinistryJurisdiction?.jurisdictionType || "N/A"
          }
        />
        <DataRow
          label="Name of Ministry"
          itemId="ministryName"
          clarificationMap={clarificationMap}
          value={
            academicInfo?.parentMinistryJurisdiction?.nameOfTheMinistry
              ?.centralMinistryName || "N/A"
          }
        />
        <DataRow
          label="Ministry Jurisdiction Document"
          itemId="ministryJurisdictionDoc"
          clarificationMap={clarificationMap}
          value={formatDisplayValue(
            academicInfo?.parentMinistryJurisdiction?.jurisdictionDocument,
            "file"
          )}
        />
      </>
    );
  };

  const renderCampuses = () => {
    const campuses =
      previewData?.academicInformation?.recognizedRegionalUnits || [];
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
                itemId={`campus_${index}_name`}
                clarificationMap={clarificationMap}
                value={campus.campusName || "N/A"}
              />
              <DataRow
                label="Country"
                itemId={`campus_${index}_country`}
                clarificationMap={clarificationMap}
                value={campus.country || "N/A"}
              />
              <DataRow
                label="State"
                itemId={`campus_${index}_state`}
                clarificationMap={clarificationMap}
                value={campus.state?.stateName || "N/A"}
              />
              <DataRow
                label="Address"
                itemId={`campus_${index}_address`}
                clarificationMap={clarificationMap}
                value={campus.address || "N/A"}
              />
              <DataRow
                label="UGC Approval Document"
                itemId={`campus_${index}_approvalDoc`}
                clarificationMap={clarificationMap}
                value={formatDisplayValue(campus.approvalDocument, "file")}
              />
            </Box>
          ))}
      </Box>
    );
  };

  const renderProgrammes = () => {
    const academicDetails =
      previewData?.academicInformation?.academicProgramDetails;
    if (!academicDetails || !academicDetails.programDisciplinesByLevel)
      return null;

    const { totalProgramsByLevel, programDisciplinesByLevel } = academicDetails;
    const levelIdToNameMap =
      totalProgramsByLevel?.reduce((acc, item) => {
        if (item?.level?.levelId && item?.level?.levelName) {
          acc[item.level.levelId] = item.level.levelName;
        }
        return acc;
      }, {}) || {};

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
        {Object.keys(programDisciplinesByLevel).map((levelId) => (
          <Box key={levelId} sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ fontStyle: "italic", mb: 2 }}>
              {levelIdToNameMap[levelId] || `Level ${levelId}`} Programmes
            </Typography>
            {programDisciplinesByLevel[levelId].map((prog, index) => (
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
                  label="Department"
                  itemId={`prog_${levelId}_${index}_dept`}
                  clarificationMap={clarificationMap}
                  value={prog.departmentName || "N/A"}
                />
                <DataRow
                  label="Degree"
                  itemId={`prog_${levelId}_${index}_degree`}
                  clarificationMap={clarificationMap}
                  value={prog.degreeName?.programName || "N/A"}
                />
                <DataRow
                  label="Specialization"
                  itemId={`prog_${levelId}_${index}_spec`}
                  clarificationMap={clarificationMap}
                  value={prog.specializationName || "N/A"}
                />
                <DataRow
                  label="SRA Recognition"
                  itemId={`prog_${levelId}_${index}_sra`}
                  clarificationMap={clarificationMap}
                  value={prog.sraRecognitionStatus?.sraName || "N/A"}
                />
              </Box>
            ))}
          </Box>
        ))}
      </Box>
    );
  };

  const renderDeclarationPayment = () => (
    <>
      <DataRow
        label="Affidavit Document"
        itemId="affidavitDocument"
        clarificationMap={clarificationMap}
        value={formatDisplayValue(
          previewData?.declarationAndPayment?.affidavitDocument,
          "file"
        )}
      />
      <DataRow
        label="GST Number"
        itemId="gstNumber"
        clarificationMap={clarificationMap}
        value={previewData?.declarationAndPayment?.gstNumber || "N/A"}
      />
    </>
  );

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

  const stepRenderers = {
    "Basic Eligibility": renderBasicEligibility,
    [generalInfoStepName]: renderGeneralInformation,
    "Academic Information": renderAcademicInformation,
    "Declaration & Payment": renderDeclarationPayment,
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom component="h1">
        University Form Preview
      </Typography>
      {steps?.map((stepName, index) => {
        const hasClarification = sectionsWithClarifications.has(stepName);
        return (
          <Accordion
            key={stepName}
            expanded={expandedIndex === index}
            onChange={() =>
              setExpandedIndex((prev) => (prev === index ? null : index))
            }
            sx={{
              "&:before": { display: "none" },
              mb: 1,
              ...(hasClarification && {
                borderLeft: "4px solid",
                borderColor: "warning.main",
              }),
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              sx={{ backgroundColor: hasClarification ? "#fffbe6" : "inherit" }}
            >
              <Typography variant="h6">{stepName}</Typography>
              {editingStepIndex === index ? (
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  onClick={(e) => handleEditClick(e, index)}
                  sx={{ mr: 2, ml: "auto" }}
                >
                  Cancel
                </Button>
              ) : (
                hasClarification && (
                  <Button
                    variant="text"
                    size="small"
                    startIcon={<EditIcon />}
                    onClick={(e) => handleEditClick(e, index)}
                    sx={{ mr: 2, ml: "auto" }}
                  >
                    Edit
                  </Button>
                )
              )}
            </AccordionSummary>
            <AccordionDetails>
              {editingStepIndex === index ? (
                renderEditComponent(stepName)
              ) : (
                <>
                  {stepRenderers[stepName] ? (
                    stepRenderers[stepName]()
                  ) : (
                    <Typography>
                      No content configured for {stepName}.
                    </Typography>
                  )}
                  {stepName === generalInfoStepName &&
                    renderAccreditationHistory()}
                  {stepName === "Academic Information" && renderCampuses()}
                  {stepName === "Academic Information" && renderProgrammes()}
                </>
              )}
            </AccordionDetails>
          </Accordion>
        );
      })}
    </Box>
  );
};

export default UniversityPreview;
