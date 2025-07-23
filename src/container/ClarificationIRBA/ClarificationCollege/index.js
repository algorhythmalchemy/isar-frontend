import React, { useEffect, useState, useMemo } from "react";
import Button from "@mui/material/Button";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import dayjs from "dayjs";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import {
  createClarification,
  getAllClarification,
  getClarificationStepAll,
  getInstituteDataByVersion,
  getInstituteDetails,
  getSummaryData,
  PreviewFile,
  statusClarification,
} from "@/lib/axiosApiServices";
import BasicEligibilityCollege from "./BasicEligibilityCollege";
import GeneralInformationCollege from "./GeneralInformationCollege";
import DeclarationPaymentCollege from "./DeclarationPaymentCollege";
import AcademicInformationCollege from "./AcademicInformationCollege";
import { useDispatch, useSelector } from "react-redux";
import { setLoader } from "@/store/uiHelperSlice";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import ClarificationTable from "../ClarificationTable";
import {
  clearClarificationData,
  setClarificationData,
} from "@/store/irbaClarificationSlice";
import {
  STATUS_CLARIFICATIONS,
  STATUS_INSTITUTE,
} from "@/components/Clarification/clarificationConstants";
import Tooltip from "@mui/material/Tooltip";
import Badge from "@mui/material/Badge";
import Chip from "@mui/material/Chip";
import ClarificationActions from "../ClarificationActions";
import Paper from "@mui/material/Paper";
import Divider from "@mui/material/Divider";
import SummaryTable from "../SummaryTable";
import DynamicStepsUI from "../DynamicStepsUI";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { getOrdinalSuffix } from "@/utils/helper";
import InstitutionActionButtons from "../InstitutionActionButtons";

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
    if (dayjs(value, ["MM-YYYY", "MMM YYYY", "YYYY"], true)?.isValid()) {
      return value;
    }
    if (dayjs(value)?.isValid()) return dayjs(value).format("DD-MM-YYYY");
    return String(value);
  }
  if (fieldType === "boolean") return value ? "Yes" : "No";
  return String(value);
};

const steps = [
  "Basic Eligibility",
  "General Details",
  "Academic Details",
  "Declaration & Payment",
];

const ClarificationCollege = () => {
  const dispatch = useDispatch();
  const { notify } = useNotifier();
  const [editIndex, setEditIndex] = useState(null);
  const [expandedIndex, setExpandedIndex] = useState(0);
  const [previewData, setPreviewData] = useState(null);
  const [basicEligibilityData, setBasicEligibilityData] = useState(null);
  const [generalDetailsData, setGeneralDetailsData] = useState(null);
  const [acadamicDetailsData, setAcadamicDetailsData] = useState(null);
  const [declarationData, setDeclarationData] = useState(null);
  const [clarificationHistData, setClarificationHistData] = useState(null);
  const [unsavedChanges, setUnsavedChanges] = useState({});
  const loader = useSelector((state) => state?.ui?.loader);
  const [showSummary, setShowSummary] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [summaryData, setSummaryData] = useState(null);
  const [targetField, setTargetField] = useState(null);
  const [versionData, setVersionData] = useState(null);
  const [tabvalue, setTabValue] = useState(0);
  const [loadHistory, setLoadHistory] = useState(false);

  const institutionData = useSelector(
    (state) => state?.irbaClarification?.institutionData
  );
  const {
    clarificationId,
    status,
    number: clarificationVer,
  } = useSelector((state) => state.irbaClarification.clarificationData);

  const isViewOnlyStatus = [
    STATUS_CLARIFICATIONS?.CLOSED,
    STATUS_CLARIFICATIONS?.REQUIRED,
    STATUS_CLARIFICATIONS?.SUBMITTED,
    STATUS_CLARIFICATIONS?.REVIEW,
  ];

  const handleTabsChange = (event, newValue) => {
    if (clarificationHistData?.data?.length === newValue) {
      setTabValue(newValue);
      return;
    }
    setVersionData(null);
    dispatch(setLoader(true));

    getInstituteDataByVersion(institutionData.instituteId, newValue)
      .then((res) => {
        if (res) {
          setVersionData(res);
        }
      })
      .catch((err) => {
        notify({
          message:
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred.",
          variant: "error",
          anchorOrigin: { vertical: "top", horizontal: "center" },
        });
      })
      .finally(() => {
        dispatch(setLoader(false));
        setTabValue(newValue);
      });
  };

  const sectionKeyToIndexMap = useMemo(
    () => ({
      basicEligibility: 0,
      generalInformation: 1, // Or generalInformationForClg if that's the key
      academicInformation: 2, // Or academicInformationForClg
      declarationAndPayment: 3,
    }),
    []
  );

  const hideAllSections = () => {
    setShowSummary(false);
    setShowDetails(false);
    dispatch(clearClarificationData());
  };

  const handleCreateClarification = () => {
    if (institutionData && clarificationId === null) {
      dispatch(setLoader(true));

      createClarification(
        institutionData?.instituteId,
        institutionData?.orgType
      )
        .then((res) => {
          if (res) {
            notify({
              message: `${res?.message || "Success"}`,
              variant: "success",
              anchorOrigin: {
                vertical: "top",
                horizontal: "center",
              },
            });
            getInitData();
          }
        })
        .catch((err) => {
          notify({
            message: ` ${
              err?.response?.data?.message ||
              err?.message ||
              "An unexpected server error occurred."
            }`,
            variant: "error",
            anchorOrigin: {
              vertical: "top",
              horizontal: "center",
            },
          });
          if (err?.response?.data?.description) {
            notify({
              message: ` ${err?.response?.data?.description}`,
              variant: "info",
              anchorOrigin: {
                vertical: "top",
                horizontal: "center",
              },
            });
          }
        })
        .finally(() => {
          dispatch(setLoader(false));
        });
    }
  };
  const handleUnsavedChanges = (stepName, hasChanges) => {
    setUnsavedChanges((prev) => ({
      ...prev,
      [stepName]: hasChanges,
    }));
  };

  const handleEditClick = (event, stepIndex) => {
    event.stopPropagation();

    if (editIndex !== stepIndex) {
      setExpandedIndex(stepIndex);
    }
    setEditIndex((prev) => (prev === stepIndex ? null : stepIndex));
  };

  const renderEditComponent = (stepName) => {
    const componentProps = {
      previewData,
      handlePreClarificationAll,
      targetField, // --- STEP 4: Pass the targetField prop ---
    };

    switch (stepName) {
      case "Basic Eligibility":
        return (
          <BasicEligibilityCollege
            {...componentProps}
            clarificationData={basicEligibilityData}
            onUnsavedChanges={(hasChanges) =>
              handleUnsavedChanges("Basic Eligibility", hasChanges)
            }
          />
        );
      case "General Details":
        return (
          <GeneralInformationCollege
            {...componentProps}
            clarificationData={generalDetailsData}
            onUnsavedChanges={(hasChanges) =>
              handleUnsavedChanges("General Details", hasChanges)
            }
          />
        );
      case "Academic Details":
        return (
          <AcademicInformationCollege
            {...componentProps}
            clarificationData={acadamicDetailsData}
            onUnsavedChanges={(hasChanges) =>
              handleUnsavedChanges("Academic Details", hasChanges)
            }
          />
        );
      case "Declaration & Payment":
        return (
          <DeclarationPaymentCollege
            {...componentProps}
            clarificationData={declarationData}
            onUnsavedChanges={(hasChanges) =>
              handleUnsavedChanges("Declaration & Payment", hasChanges)
            }
          />
        );
      default:
        return null;
    }
  };

  // const renderEditComponent = (stepName) => {
  //   switch (stepName) {
  //     case "Basic Eligibility":
  //       return (
  //         <BasicEligibilityCollege
  //           previewData={previewData}
  //           clarificationData={basicEligibilityData}
  //           handlePreClarificationAll={handlePreClarificationAll}
  //           onUnsavedChanges={(hasChanges) =>
  //             handleUnsavedChanges("Basic Eligibility", hasChanges)
  //           }
  //         />
  //       );
  //     case "General Details":
  //       return (
  //         <GeneralInformationCollege
  //           previewData={previewData}
  //           clarificationData={generalDetailsData}
  //           handlePreClarificationAll={handlePreClarificationAll}
  //           onUnsavedChanges={(hasChanges) =>
  //             handleUnsavedChanges("General Details", hasChanges)
  //           }
  //         />
  //       );
  //     case "Academic Details":
  //       return (
  //         <AcademicInformationCollege
  //           previewData={previewData}
  //           clarificationData={acadamicDetailsData}
  //           handlePreClarificationAll={handlePreClarificationAll}
  //           onUnsavedChanges={(hasChanges) =>
  //             handleUnsavedChanges("Academic Details", hasChanges)
  //           }
  //         />
  //       );
  //     case "Declaration & Payment":
  //       return (
  //         <DeclarationPaymentCollege
  //           previewData={previewData}
  //           clarificationData={declarationData}
  //           handlePreClarificationAll={handlePreClarificationAll}
  //           onUnsavedChanges={(hasChanges) =>
  //             handleUnsavedChanges("Declaration & Payment", hasChanges)
  //           }
  //         />
  //       );
  //     default:
  //       return null;
  //   }
  // };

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
          previewData.generalInformationForClg?.studentEnrollment?.male ?? "N/A"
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
                  value={item.grade?.gradeName || "N/A"}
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
        label="University Affiliation Document"
        value={formatDisplayValue(
          previewData?.academicInformationForClg?.collegeAffiliationDetails
            ?.universityAffiliationDocumentId?.fileId,
          "file"
        )}
      />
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
        {previewData?.academicInformationForClg?.sraCompliance
          ?.isOffersRecognizedPrograms &&
          previewData?.academicInformationForClg?.sraCompliance
            ?.recognizedPrograms?.length > 0 && (
            <Box
              sx={{
                mt: 2,
                mb: 2,
                p: 2,
                border: "1px solid #ccc",
                borderRadius: 2,
                bgcolor: "#f9f9f9",
              }}
            >
              <Typography variant="h6" gutterBottom>
                SRA Recognitions
              </Typography>
              {previewData?.academicInformationForClg.sraCompliance.recognizedPrograms?.map(
                (recognition, index) => (
                  <Box
                    key={index}
                    sx={{
                      mb: 2,
                      p: 2,
                      border: "1px solid #ddd",
                      borderRadius: 1,
                      backgroundColor: "white",
                      "&:last-child": { mb: 0 },
                    }}
                  >
                    <Typography sx={{ fontWeight: "bold", mb: 1.5 }}>
                      Recognition {index + 1}
                    </Typography>
                    <DataRow
                      label="SRA Recognition Body"
                      value={recognition.selectedSra?.sraName || "N/A"}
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
          )}
        {renderAffiliatingUniversities()}
      </>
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

  const renderAffiliatingUniversities = () => {
    const universities =
      previewData?.academicInformationForClg?.affiliatingUniversities;

    if (!universities || universities.length === 0) {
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
          Affiliating Universities
        </Typography>
        {universities.map((uni, index) => (
          <Box
            key={index}
            sx={{
              mb: 2,
              p: 2,
              border: "1px solid #ddd",
              borderRadius: 1,
              backgroundColor: "white",
              "&:last-child": { mb: 0 },
            }}
          >
            <Typography sx={{ fontWeight: "bold", mb: 1.5 }}>
              Affiliation {index + 1}
            </Typography>
            <DataRow label="State" value={uni.state?.stateName || "N/A"} />
            <DataRow
              label="University Name"
              value={uni.universityName?.universityName || "N/A"}
            />
            <DataRow
              label="Affiliation Letter"
              value={formatDisplayValue(
                uni.affiliationLetterDocument?.fileId,
                "file"
              )}
            />
          </Box>
        ))}
      </Box>
    );
  };

  const renderProgrammes = () => {
    const levels =
      previewData &&
      previewData?.academicInformationForClg?.academicProgramDetails
        ?.totalProgramsByLevel;
    const disciplines =
      previewData &&
      previewData?.academicInformationForClg?.academicProgramDetails
        ?.programDisciplinesByLevel;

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
              <DataRow label="Level" value={prog.level?.levelName || "N/A"} />
              <DataRow
                label="Number of Programmes"
                value={prog.numberOfPrograms ?? "N/A"}
              />
              {disciplines && disciplines[prog.level.levelId] && (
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
                          value={discipline.degreeName?.programName || "N/A"}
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
                          }
                        />
                        <DataRow
                          label="SRA Recognized"
                          value={
                            discipline.sraRecognitionStatus?.sraName || "N/A"
                          }
                        />
                        <DataRow
                          label="Affiliation Status"
                          value={
                            discipline.affiliationStatus
                              ?.affiliationStatusName || "N/A"
                          }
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

  const handlePreClarificationAll = (id) => {
    dispatch(setLoader(true));
    getClarificationStepAll(id)
      .then((res) => {
        if (res) {
          setBasicEligibilityData(res?.data?.basicEligibility);
          setDeclarationData(res?.data?.declarationAndPayment);
          setGeneralDetailsData(res?.data?.generalInformation);
          const newData =
            res?.data?.academicInformation?.academicProgramDetails || null;
          const filterNewData = [];
          if (
            newData &&
            newData.totalProgramsByLevel &&
            newData.programDisciplinesByLevel
          ) {
            const data = { ...newData };

            data.totalProgramsByLevel.forEach((element) => {
              const levelId = element?.level?.levelId;
              if (levelId) {
                filterNewData.push({
                  ...element,
                  discipline: data.programDisciplinesByLevel[levelId] || [],
                });
              }
            });
          }
          setAcadamicDetailsData({
            ...res?.data?.academicInformation,
            ...filterNewData,
          });
          setUnsavedChanges({});
        }
      })
      .catch((err) => {
        notify({
          message: ` ${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const handleClarify = (row) => {
    if (!row?.id) return;
    const { id: clarificationId, status } = row;
    handlePreClarificationAll(clarificationId);
    const viewOnly = isViewOnlyStatus.includes(status);
    dispatch(
      setClarificationData({ clarificationId, viewOnly, status, ...row })
    );
    setTargetField(null);
    setShowSummary(false);
    setShowDetails(true);
  };

  const handleView = (row) => {
    if (!row?.id) return;
    const { id: clarificationId, status } = row;
    handlePreClarificationAll(clarificationId);
    const viewOnly = isViewOnlyStatus.includes(status);
    dispatch(
      setClarificationData({ clarificationId, viewOnly, status, ...row })
    );
    setShowSummary(false);
    setShowDetails(true);
  };

  const handleViewHistory = (row) => {
    if (!row?.id) return;
    const { id: clarificationId, status } = row;
    const viewOnly = isViewOnlyStatus.includes(status);
    dispatch(
      setClarificationData({ clarificationId, viewOnly, status, ...row })
    );
    handleTabsChange(null, 0);
    setShowSummary(false);
    setShowDetails(false);
    setLoadHistory(true);
  };

  const handleReopen = (row) => {
    if (!row?.id) return;
    const { id: clarificationId, status } = row;
    handlePreClarificationAll(clarificationId);
    const viewOnly = isViewOnlyStatus.includes(status);
    dispatch(
      setClarificationData({ clarificationId, viewOnly, status, ...row })
    );
    setShowSummary(false);
    setShowDetails(true);
  };

  const handleReview = (row) => {
    if (!row?.id) return;
    const { id: clarificationId, status } = row;
    dispatch(setLoader(true));
    statusClarification(clarificationId, STATUS_CLARIFICATIONS?.REVIEW)
      .then((res) => {
        if (res) {
          notify({
            message: ` ${res?.message}`,
            variant: "success",
            anchorOrigin: {
              vertical: "top",
              horizontal: "center",
            },
          });
          getInitData();
          hideAllSections();
          const viewOnly = isViewOnlyStatus.includes(status);
          dispatch(
            setClarificationData({ clarificationId, viewOnly, status, ...row })
          );
        }
      })
      .catch((err) => {
        notify({
          message: ` ${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const handleOnSubmitted = (row) => {
    if (!row?.id) return;
    const { id: clarificationId, status } = row;
    handlePreClarificationAll(clarificationId);
    const viewOnly = isViewOnlyStatus.includes(status);
    dispatch(
      setClarificationData({ clarificationId, viewOnly, status, ...row })
    );
    setShowSummary(false);
    setShowDetails(true);
  };

  const handleViewSummary = (row) => {
    if (!row?.id) return;
    const { id: clarificationId, status } = row;
    handlePreClarificationAll(clarificationId);
    const viewOnly = isViewOnlyStatus.includes(status);
    dispatch(
      setClarificationData({ clarificationId, viewOnly, status, ...row })
    );
    setLoading(true);
    getSummaryData(clarificationId)
      .then((res) => {
        if (res) {
          setSummaryData(res);
          setTargetField(null);
          setShowSummary(true);
          setShowDetails(false);
          setLoadHistory(false);
        }
      })
      .catch((err) => {
        console.error("Error fetching summary data: ", err);
        setSummaryData({});
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleViewDetailsFromSummary = (row) => {
    // 1. Set the target field from the clicked summary row
    setTargetField({
      sectionKey: row.sectionKey,
      fieldId: row.fieldId,
      fieldIndex: row.fieldIndex, // Pass index for array fields
      levelId: row.levelId, // Pass levelId for deeply nested fields
    });

    // 2. Find the correct accordion index from our map and expand it
    const targetIndex = sectionKeyToIndexMap[row.sectionKey];
    if (targetIndex !== undefined) {
      setExpandedIndex(targetIndex);
    }

    // 3. Toggle visibility to show the details forms
    setShowSummary(false);
    setShowDetails(true);
  };

  const handleSubmitClarification = (status) => {
    dispatch(setLoader(true));
    statusClarification(clarificationId, status)
      .then((res) => {
        if (res) {
          notify({
            message: ` ${res?.message}`,
            variant: "success",
            anchorOrigin: {
              vertical: "top",
              horizontal: "center",
            },
          });
          dispatch(clearClarificationData());
          getInitData();
        }
      })
      .catch((err) => {
        notify({
          message: ` ${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const getInitData = () => {
    getAllClarification(institutionData?.instituteId)
      .then((res) => {
        if (res) {
          setClarificationHistData(res);
        }
      })
      .catch((err) => {
        if (err?.response?.data?.message !== "No Clarifications Found") {
          notify({
            message: ` ${
              err?.response?.data?.message ||
              err?.message ||
              "An unexpected server error occurred."
            }`,
            variant: "error",
            anchorOrigin: {
              vertical: "top",
              horizontal: "center",
            },
          });
        }
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  useEffect(() => {
    if (institutionData?.instituteId) {
      dispatch(setLoader(true));
      getInitData();
      getInstituteDetails(institutionData?.instituteId)
        .then((res) => {
          if (res) {
            setPreviewData(res);
          }
        })
        .catch((err) => {
          notify({
            message: ` ${
              err?.response?.data?.message ||
              err?.message ||
              "An unexpected server error occurred."
            }`,
            variant: "error",
            anchorOrigin: {
              vertical: "top",
              horizontal: "center",
            },
          });
        })
        .finally(() => {
          dispatch(setLoader(false));
        });
    }
  }, [institutionData]);

  // --- Main Render Logic ---

  if (loader) {
    return (
      <Box p={3}>
        <Typography variant="h6">Loading Institute Details...</Typography>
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

  const hasUnsavedChanges = Object.values(unsavedChanges).some(
    (hasChange) => hasChange
  );

  const stepRenderers = {
    "Basic Eligibility": renderBasicEligibility,
    "General Details": renderGeneralDetails,
    "Academic Details": renderAcademicDetails,
    "Declaration & Payment": renderDeclarationPayment,
  };

  function CustomTabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && <Box sx={{ p: children && 3 }}>{children}</Box>}
      </div>
    );
  }

  CustomTabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
  };

  function a11yProps(index) {
    return {
      id: `simple-tab-${index}`,
      "aria-controls": `simple-tabpanel-${index}`,
    };
  }

  return (
    <Box>
      <Grid container spacing={2}>
        <Grid size={12}>
          <Paper sx={{ p: 1 }} elevation={3}>
            <Typography variant="h5" color="textPrimary">
              {institutionData?.firstName}{" "}
              <Chip
                label={institutionData?.orgType}
                size="small"
                color="info"
                variant="filled"
                clickable={false}
                onClick={() => {}}
              />
            </Typography>
          </Paper>
        </Grid>
        <Grid size={12}>
          {clarificationHistData?.additionalData?.institutionStatus &&
            (clarificationHistData?.additionalData?.institutionStatus ===
              STATUS_INSTITUTE?.ACCEPT ||
              clarificationHistData?.additionalData?.institutionStatus ===
                STATUS_INSTITUTE?.REJECT) && (
              <Typography
                align="center"
                variant="h6"
                color={
                  clarificationHistData?.additionalData?.institutionStatus ===
                  STATUS_INSTITUTE?.ACCEPT
                    ? "success"
                    : "error"
                }
              >
                IRBA &nbsp;
                {clarificationHistData?.additionalData?.institutionStatus?.toUpperCase()}
                {clarificationHistData?.additionalData?.institutionStatus ===
                  STATUS_INSTITUTE?.REJECT &&
                  clarificationHistData?.additionalData?.rejectionMessage}
              </Typography>
            )}
          {clarificationHistData && clarificationHistData?.data?.length > 0 ? (
            <ClarificationTable
              data={clarificationHistData?.data}
              onClarify={handleClarify}
              onView={handleView}
              onReopen={handleReopen}
              getInitData={getInitData}
              onSubmitted={handleOnSubmitted}
              onReview={handleReview}
              onViewSummary={handleViewSummary}
              onCheckHistory={handleViewHistory}
            />
          ) : (
            <Paper
              sx={{ display: "flex", justifyContent: "space-between", p: 1 }}
              elevation={3}
            >
              <Typography variant="h6" color="info">
                No Clarification Found
              </Typography>
              <Box display={"flex"} gap={1}>
                <InstitutionActionButtons
                  institution={institutionData}
                  getInitData={getInitData}
                />
                <Button
                  size="small"
                  variant="contained"
                  onClick={handleCreateClarification}
                  color="warning"
                  sx={{ textTransform: "capitalize" }}
                >
                  Start Clarification
                </Button>
              </Box>
            </Paper>
          )}
        </Grid>

        {loadHistory && (
          <Grid size={12}>
            <Box sx={{ width: "100%" }}>
              <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                <Tabs
                  value={tabvalue}
                  onChange={handleTabsChange}
                  aria-label="basic tabs example"
                >
                  {clarificationHistData &&
                    clarificationHistData?.data?.length > 0 &&
                    clarificationHistData?.data?.map((ele, index) => {
                      return (
                        <Tab
                          label={
                            index === 0
                              ? `Orignal Submisstion`
                              : `After ${getOrdinalSuffix(index)} Clarification`
                          }
                          {...a11yProps(index)}
                          key={index}
                        />
                      );
                    })}
                  <Tab
                    label="Current Data"
                    {...a11yProps(clarificationHistData?.data?.length)}
                  />
                </Tabs>
              </Box>
              {clarificationHistData &&
                clarificationHistData?.data?.length > 0 &&
                clarificationHistData?.data?.map((ele, idx) => {
                  return (
                    <CustomTabPanel value={tabvalue} index={idx} key={idx}>
                      <DynamicStepsUI
                        previewData={versionData}
                        type={institutionData?.orgType}
                      />
                    </CustomTabPanel>
                  );
                })}
              <CustomTabPanel
                value={tabvalue}
                index={clarificationHistData?.data?.length}
              >
                <DynamicStepsUI
                  previewData={{
                    ...previewData,
                    generalInformation: previewData?.generalInformationForClg,
                    academicInformation: previewData?.academicInformationForClg,
                  }}
                  type={institutionData?.orgType}
                />
              </CustomTabPanel>
            </Box>
          </Grid>
        )}

        {showSummary && summaryData !== null && (
          <Grid size={12} mt={5}>
            <SummaryTable
              onViewDetails={handleViewDetailsFromSummary}
              summaryData={summaryData}
            />
          </Grid>
        )}

        {!showSummary && !loadHistory && (
          <>
            <Grid size={12}>
              <Divider variant="middle">
                <Typography variant="h6" color="info">
                  IRBA {clarificationId ? "Submitted Details" : "Preview"}
                </Typography>
              </Divider>
              {steps?.map((stepName, index) => (
                <Accordion
                  key={index}
                  expanded={expandedIndex === index}
                  onChange={() =>
                    setExpandedIndex((prev) => (prev === index ? null : index))
                  }
                  sx={{
                    backgroundColor: (theme) => ` ${theme.palette.grey.A100}`,
                    color: (theme) => ` ${theme.palette.common.black}`,
                    border: 0.2,
                    borderColor: (theme) =>
                      `${
                        clarificationVer
                          ? theme.palette.warning.light
                          : theme.palette.info.light
                      }`,
                    "&:before": { display: "none" },
                    borderRadius: "12px",
                    my: 1,
                  }}
                  elevation={4}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Box
                      display="flex"
                      alignItems="center"
                      justifyContent="space-between"
                      width="98%"
                    >
                      <Typography variant="h6">{stepName}</Typography>
                      {/* {clarificationVer && (
                        <Tooltip
                          title={`Clarification Version ${clarificationVer}`}
                        >
                          <Badge badgeContent={clarificationVer} color="info">
                            <Chip
                              label="Clarification"
                              size="small"
                              color="warning"
                              variant="filled"
                              clickable={false}
                              onClick={() => {}}
                            />
                          </Badge>
                        </Tooltip>
                      )} */}
                    </Box>
                  </AccordionSummary>
                  {clarificationId ? (
                    <AccordionDetails>
                      {renderEditComponent(stepName)}
                    </AccordionDetails>
                  ) : (
                    <AccordionDetails>
                      {stepRenderers[stepName] ? (
                        stepRenderers[stepName]()
                      ) : (
                        <Typography>
                          No content configured for this step.
                        </Typography>
                      )}
                      {stepName === "General Details" &&
                        renderAccreditationHistory()}
                      {stepName === "Academic Details" && renderProgrammes()}
                    </AccordionDetails>
                  )}
                </Accordion>
              ))}
            </Grid>
            {/* {clarificationId && (
        <Box display={"flex"} justifyContent={"center"} my={2}>
          {status === STATUS_CLARIFICATIONS?.REVIEW ? (
            <Button
              variant="contained"
              color="warning"
              size="large"
              sx={{ textTransform: "none" }}
              onClick={() => {
                handleSubmitClarification(STATUS_CLARIFICATIONS?.CLOSED);
              }}
            >
              Close Clarification
            </Button>
          ) : (
            status === STATUS_CLARIFICATIONS?.CREATE && (
              <Button
                variant="contained"
                color="success"
                size="large"
                sx={{ textTransform: "none" }}
                onClick={() => {
                  handleSubmitClarification(STATUS_CLARIFICATIONS?.REQUIRED);
                }}
              >
                Submit Clarification
              </Button>
            )
          )}
        </Box>
      )} */}
            <Grid size={12}>
              <ClarificationActions
                clarificationId={clarificationId}
                status={status}
                handleSubmitClarification={handleSubmitClarification}
                hasUnsavedChanges={hasUnsavedChanges}
              />
            </Grid>
          </>
        )}
      </Grid>
    </Box>
  );
};

export default ClarificationCollege;
