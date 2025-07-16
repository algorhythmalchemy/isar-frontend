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
import {
  getClarificationStepAll,
  getInstituteDetailsForID,
  PreviewFile,
  statusClarification,
} from "@/lib/axiosApiServices"; // Assuming this is your API service
import BasicEligibility from "./BasicEligibility";
import GeneralInformation from "./GeneralInformation";
import AcademicInformation from "./AcademicInformation";
import DeclarationPayment from "./DeclarationPayment";
import { useAuth } from "@/context/AuthContext";
import DialogActions from "@mui/material/DialogActions";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import { useRouter } from "next/router";
import useNotifier from "@/components/NotifierProvider/useNotifier";

// Helper to display a key-value pair neatly (with clarification support)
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
  if (fieldType === "date" && dayjs(value)?.isValid())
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
  previewData,
  useGeneralDetailsLabel,
  setPreviewData,
  open,
  onClose,
  onEdit,
}) => {
  const [editingStepIndex, setEditingStepIndex] = useState(null);
  const [expandedIndex, setExpandedIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { userInfo } = useAuth();
  const userRegId = userInfo?.family_name;
  const router = useRouter();
  const { clarificationId } = router?.query;
  const [requireFieldData, setRequireFieldData] = useState({});
  const { notify } = useNotifier();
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
    if (previewData && Object.keys(previewData).length > 0) {
      setLoading(false);
    }
  }, [previewData]);

  const getClarificationStepAllData = async (clarificationId) => {
    try {
      const res = await getClarificationStepAll(clarificationId);
      console.log(res?.data, "update data");
      setRequireFieldData(res?.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (clarificationId !== undefined) {
      getClarificationStepAllData(clarificationId);
    }
  }, [clarificationId]);

  console.log(requireFieldData, "requireFieldData");

  const handleEditClick = (event, stepIndex) => {
    onEdit(stepIndex);
  };

  const generalInfoStepName = useGeneralDetailsLabel
    ? "General Details"
    : "General Information";

  const renderEditComponent = (stepName) => {
    switch (stepName) {
      case "Basic Eligibility":
        return (
          <BasicEligibility
            previewData={previewData}
            clarificationId={clarificationId}
            requireToUpadte={requireFieldData?.basicEligibility}
            onUpdate={() => setExpandedIndex(null)}
          />
        );
      case "General Information":
      case "General Details":
        return (
          <GeneralInformation
            previewData={previewData}
            clarificationId={clarificationId}
            requireToUpadte={requireFieldData?.generalInformation}
            onUpdate={() => setExpandedIndex(null)}
          />
        );
      case "Academic Information":
      case "Academic Details":
        return (
          <AcademicInformation
            previewData={previewData}
            clarificationId={clarificationId}
            requireToUpadte={requireFieldData?.academicInformation}
            onUpdate={() => setExpandedIndex(null)}
          />
        );
      case "Declaration & Payment":
        return (
          <DeclarationPayment
            previewData={previewData}
            clarificationId={clarificationId}
            requireToUpadte={requireFieldData?.declarationAndPayment}
            onUpdate={() => setExpandedIndex(null)}
          />
        );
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
          value={formatDisplayValue(
            data?.establishmentInfo?.establishmentDocument,
            "file"
          )}
        />
        <DataRow
          label="Date of Establishment"
          value={formatDisplayValue(
            data?.establishmentInfo?.establishmentDate,
            "date"
          )}
        />
        <DataRow
          label="Two Batches of Students Graduated"
          value={formatDisplayValue(
            data?.graduationRecord?.recordsAvailable,
            "boolean"
          )}
        />
        <DataRow
          label="Year of Graduation (Latest Batch)"
          value={data?.graduationRecord?.latestGraduationYear || "N/A"}
        />
        <DataRow
          label="Year of Graduation (Second Latest Batch)"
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
          value={generalInfo?.institutionDetails?.name || "N/A"}
        />
        <DataRow label="AISHE ID" value={basicDetails?.mhrdAisheId || "N/A"} />
        <DataRow
          label="AISHE Certificate"
          value={formatDisplayValue(
            generalInfo?.institutionDetails?.aisheCertificateDocument,
            "file"
          )}
        />
        <DataRow
          label="Address Line 1"
          value={generalInfo?.institutionDetails?.addressLine1 || "N/A"}
        />
        <DataRow
          label="Address Line 2"
          value={generalInfo?.institutionDetails?.addressLine2 || "N/A"}
        />
        <DataRow
          label="State"
          value={generalInfo?.institutionDetails?.state?.stateName || "N/A"}
        />
        <DataRow
          label="District"
          value={
            generalInfo?.institutionDetails?.district?.districtName || "N/A"
          }
        />
        <DataRow
          label="City"
          value={generalInfo?.institutionDetails?.townOrCity || "N/A"}
        />
        <DataRow
          label="Pincode"
          value={generalInfo?.institutionDetails?.pincode || "N/A"}
        />
        <DataRow
          label="Location"
          value={generalInfo?.institutionDetails?.locationType || "N/A"}
        />
        <DataRow
          label="Website"
          value={generalInfo?.institutionDetails?.websiteUrl || "N/A"}
        />
        <DataRow
          label="Head of Institution Name"
          value={generalInfo?.communicationDetails?.headOfInstitution || "N/A"}
        />
        <DataRow
          label="Designation"
          value={generalInfo?.communicationDetails?.headDesignation || "N/A"}
        />
        <DataRow
          label="Registered Mobile Number"
          value={basicDetails?.mobileNo || "N/A"}
        />
        <DataRow
          label="Alternate Number"
          value={
            generalInfo?.communicationDetails?.alternateMobileNumber || "N/A"
          }
        />
        <DataRow
          label="Registered Email"
          value={basicDetails?.institutionEmailId || "N/A"}
        />
        <DataRow
          label="Alternate e-mail"
          value={generalInfo?.communicationDetails?.alternateEmailId || "N/A"}
        />
        <DataRow
          label="Name of the IQAC Director"
          value={
            generalInfo?.qualityAssuranceDetails?.iqacDirectorName || "N/A"
          }
        />
        <DataRow
          label="Designation"
          value={
            generalInfo?.qualityAssuranceDetails?.directorDesignation || "N/A"
          }
        />
        <DataRow
          label="Mobile Number"
          value={
            generalInfo?.qualityAssuranceDetails?.primaryMobileNumber || "N/A"
          }
        />
        <DataRow
          label="Alternate Number"
          value={
            generalInfo?.qualityAssuranceDetails?.alternateMobileNumber || "N/A"
          }
        />
        <DataRow
          label="Official e-mail"
          value={generalInfo?.qualityAssuranceDetails?.officialEmailId || "N/A"}
        />
        <DataRow
          label="Alternate e-mail"
          value={
            generalInfo?.qualityAssuranceDetails?.alternateEmailId || "N/A"
          }
        />
        <DataRow
          label="Nature of the University"
          value={
            generalInfo?.classification?.natureByAct?.establishName || "N/A"
          }
        />
        <DataRow
          label="Is it a Minority Institution?"
          value={formatDisplayValue(
            generalInfo?.minorityStatus?.minorityInstitution,
            "boolean"
          )}
        />
        <DataRow
          label="Minority Status Certificate"
          value={formatDisplayValue(
            generalInfo?.minorityStatus?.minorityCertificateDocument,
            "file"
          )}
        />
        <DataRow
          label="Male Students"
          value={generalInfo?.studentEnrollment?.male ?? "N/A"}
        />
        <DataRow
          label="Female Students"
          value={generalInfo?.studentEnrollment?.female ?? "N/A"}
        />
        <DataRow
          label="Transgender Students"
          value={generalInfo?.studentEnrollment?.transgender ?? "N/A"}
        />
        <DataRow
          label="Total Students"
          value={generalInfo?.studentEnrollment?.total ?? "N/A"}
        />
        <DataRow
          label="Previously Accredited by NAAC?"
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
              value={item.grade?.gradeName || "N/A"}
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
  const renderSraRecognitions = () =>
    previewData &&
    previewData?.academicInformation?.sraCompliance
      ?.isOffersRecognizedPrograms &&
    previewData &&
    previewData?.academicInformation?.sraCompliance?.recognizedPrograms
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
          previewData?.academicInformation.sraCompliance.recognizedPrograms?.map(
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
  const renderCampuses = () => {
    // Get the entire regional units info object
    const regionalUnitsInfo =
      previewData?.academicInformation?.recognizedRegionalUnits;

    // Check the top-level flag and if the list exists and has items
    if (
      !regionalUnitsInfo?.isRecognized ||
      !regionalUnitsInfo.recognizedRegionalUnitsList?.length
    ) {
      return null;
    }

    // Now, we are sure the list exists and we should render it
    const campuses = regionalUnitsInfo.recognizedRegionalUnitsList;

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
        {campuses.map((campus, index) => (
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
            {/* Note: In your sample data, state is missing from the campus object, but this code will handle it if it's there. */}
            <DataRow label="State" value={campus.state?.stateName || "N/A"} />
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

  const renderAcademicInformation = () => {
    const academicInfo = previewData?.academicInformation;
    return (
      <>
        <DataRow
          label="Offers programs recognized by SRA?"
          value={formatDisplayValue(
            academicInfo?.sraCompliance?.isOffersRecognizedPrograms,
            "boolean"
          )}
        />
        {renderSraRecognitions()}
        <DataRow
          label="Has any recognized Off-campus/Regional Centre?"
          value={formatDisplayValue(
            academicInfo?.recognizedRegionalUnits?.isRecognized,
            "boolean"
          )}
        />
        {renderCampuses()}
        <DataRow
          label="Recognized under Section 2(f) of UGC Act"
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section2f?.recognitionStatus,
            "selectYesNo"
          )}
        />
        <DataRow
          label="Section 2(f) Document"
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section2f?.recognitionDocument,
            "file"
          )}
        />
        <DataRow
          label="Date of Recognition under Section 2(f)"
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section2f?.dateOfRecognition,
            "date"
          )}
        />
        <DataRow
          label="Recognized under Section 12(B) of UGC Act"
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section12b?.recognitionStatus,
            "selectYesNo"
          )}
        />
        <DataRow
          label="Section 12(B) Document"
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section12b
              ?.recognitionDocument,
            "file"
          )}
        />
        <DataRow
          label="Date of Recognition under Section 12(B)"
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section12b?.dateOfRecognition,
            "date"
          )}
        />
        <DataRow
          label="Under the purview of a Central/State Ministry?"
          value={formatDisplayValue(
            academicInfo?.parentMinistryJurisdiction?.isUnderJurisdiction,
            "boolean"
          )}
        />
        <DataRow
          label="Specify Ministry (Central/State)"
          value={
            academicInfo?.parentMinistryJurisdiction?.jurisdictionType || "N/A"
          }
        />
        <DataRow
          label="Name of Ministry"
          value={
            academicInfo?.parentMinistryJurisdiction?.nameOfTheMinistry
              ?.centralMinistryName ||
            academicInfo?.parentMinistryJurisdiction?.nameOfTheMinistry
              ?.stateMinistryName ||
            "N/A"
          }
        />
        <DataRow
          label="Ministry Jurisdiction Document"
          value={formatDisplayValue(
            academicInfo?.parentMinistryJurisdiction?.jurisdictionDocument,
            "file"
          )}
        />
      </>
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
                  value={prog.departmentName || "N/A"}
                />
                <DataRow
                  label="Degree"
                  value={prog.degreeName?.programName || "N/A"}
                />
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

  const renderDeclarationPayment = () => (
    <>
      <DataRow
        label="Affidavit Document"
        value={formatDisplayValue(
          previewData?.declarationAndPayment?.affidavitDocument,
          "file"
        )}
      />
      <DataRow
        label="GST Number"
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

      {clarificationId === undefined ? (
        <>
          {steps?.map((stepName, index) => (
            <Accordion
              key={stepName}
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
                    {/* {stepName === "Academic Information" && renderCampuses()} */}
                    {stepName === "Academic Information" && renderProgrammes()}
                  </>
                )}
              </AccordionDetails>
            </Accordion>
          ))}
        </>
      ) : (
        <Box>
          {steps?.map((stepName, index) => (
            <Accordion
              key={stepName}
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
            {editingStepIndex === index ? (
              renderEditComponent(stepName)
            ) : (
              <>
                {stepRenderers[stepName] ? (
                  stepRenderers[stepName]()
                ) : (
                  <Typography>No content configured for {stepName}.</Typography>
                )}
                {stepName === generalInfoStepName &&
                  renderAccreditationHistory()}
                {stepName === "Academic Information" && renderCampuses()}
                {stepName === "Academic Information" && renderProgrammes()}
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
                Save
              </Button>
            </Grid>
          </Grid>
        </Box>
      )}
    </Box>
  );
};

export default UniversityPreview;
