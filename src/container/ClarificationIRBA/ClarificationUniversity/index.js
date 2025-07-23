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
import BasicEligibility from "./BasicEligibility";
import GeneralInformation from "./GeneralInformation";
import AcademicInformation from "./AcademicInformation";
import DeclarationPayment from "./DeclarationPayment";
import { useAuth } from "@/context/AuthContext";
import { useDispatch, useSelector } from "react-redux";
import { setLoader } from "@/store/uiHelperSlice";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import {
  clearClarificationData,
  setClarificationData,
} from "@/store/irbaClarificationSlice";
import ClarificationTable from "../ClarificationTable";
import {
  STATUS_CLARIFICATIONS,
  STATUS_INSTITUTE,
} from "@/components/Clarification/clarificationConstants";
import Badge from "@mui/material/Badge";
import Tooltip from "@mui/material/Tooltip";
import Chip from "@mui/material/Chip";
import ClarificationActions from "../ClarificationActions";
import Paper from "@mui/material/Paper";
import Divider from "@mui/material/Divider";
import SummaryTable from "../SummaryTable";
import PropTypes from "prop-types";
import DynamicStepsUI from "../DynamicStepsUI";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { getOrdinalSuffix } from "@/utils/helper";
import InstitutionActionButtons from "../InstitutionActionButtons";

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

const steps = [
  "Basic Eligibility",
  "General Details",
  "Academic Details",
  "Declaration & Payment",
];

const ClarificationUniversity = ({ useGeneralDetailsLabel }) => {
  const dispatch = useDispatch();
  const { notify } = useNotifier();
  const { userInfo } = useAuth();
  const [editingStepIndex, setEditingStepIndex] = useState(null);
  const [expandedIndex, setExpandedIndex] = useState(0);
  const [editIndex, setEditIndex] = useState(null);
  const [previewData, setPreviewData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [basicEligibilityData, setBasicEligibilityData] = useState(null);
  const [generalDetailsData, setGeneralDetailsData] = useState(null);
  const [acadamicDetailsData, setAcadamicDetailsData] = useState(null);
  const [declarationData, setDeclarationData] = useState(null);
  const [clarificationHistData, setClarificationHistData] = useState(null);
  const [unsavedChanges, setUnsavedChanges] = useState({});
  const loader = useSelector((state) => state?.ui?.loader);
  const [showSummary, setShowSummary] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [targetField, setTargetField] = useState(null);
  const [summaryData, setSummaryData] = useState(null);
  const [versionData, setVersionData] = useState(null);
  const [tabvalue, setTabValue] = useState(0);
  const [loadHistory, setLoadHistory] = useState(false);

  const institutionData = useSelector(
    (state) => state?.irbaClarification?.institutionData
  );

  const isViewOnlyStatus = [
    STATUS_CLARIFICATIONS?.CLOSED,
    STATUS_CLARIFICATIONS?.REQUIRED,
    STATUS_CLARIFICATIONS?.SUBMITTED,
    STATUS_CLARIFICATIONS?.REVIEW,
  ];

  const sectionKeyToIndexMap = useMemo(
    () => ({
      basicEligibility: 0,
      generalInformation: 1,
      academicInformation: 2,
      declarationAndPayment: 3,
    }),
    []
  );

  const {
    clarificationId,
    status,
    number: clarificationVer,
  } = useSelector((state) => state.irbaClarification.clarificationData);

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

  const hideAllSections = () => {
    setShowSummary(false);
    setShowDetails(false);
    dispatch(clearClarificationData());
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
    setTargetField(null);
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
    setTargetField(null);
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

  const handleViewDetailsFromSummary = (row) => {
    setTargetField({
      sectionKey: row.sectionKey,
      fieldId: row.fieldId,
      fieldIndex: row.fieldIndex,
      levelId: row.levelId,
    });

    const targetIndex = sectionKeyToIndexMap[row.sectionKey];
    if (targetIndex !== undefined) {
      setExpandedIndex(targetIndex);
    }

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
          hideAllSections();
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

  const generalInfoStepName = useGeneralDetailsLabel
    ? "General Details"
    : "General Information";

  const renderEditComponent = (stepName) => {
    const componentProps = {
      previewData,
      handlePreClarificationAll,
      targetField,
    };
    switch (stepName) {
      case "Basic Eligibility":
        return (
          <BasicEligibility
            {...componentProps}
            clarificationData={basicEligibilityData}
            onUnsavedChanges={(hasChanges) =>
              handleUnsavedChanges("Basic Eligibility", hasChanges)
            }
          />
        );
      case "General Information":
      case "General Details":
        return (
          <GeneralInformation
            {...componentProps}
            clarificationData={generalDetailsData}
            onUnsavedChanges={(hasChanges) =>
              handleUnsavedChanges("General Details", hasChanges)
            }
          />
        );
      case "Academic Information":
      case "Academic Details":
        return (
          <AcademicInformation
            {...componentProps}
            clarificationData={acadamicDetailsData}
            onUnsavedChanges={(hasChanges) =>
              handleUnsavedChanges("Academic Details", hasChanges)
            }
          />
        );
      case "Declaration & Payment":
        return (
          <DeclarationPayment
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
          label="Special Status"
          value={
            generalInfo?.classification?.specialStatus?.statusName || "N/A"
          }
        />
        <DataRow
          label="Nature by Management"
          value={
            generalInfo?.classification?.natureByManagement?.managementName ||
            "N/A"
          }
        />
        <DataRow
          label="Gender Classification"
          value={
            generalInfo?.classification?.genderClassification?.genderName ||
            "N/A"
          }
        />
        <DataRow
          label="Type"
          value={generalInfo?.classification?.type || "N/A"}
        />
        <DataRow
          label="Discipline"
          value={
            generalInfo?.classification?.discipline?.disciplineName || "N/A"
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

        {renderAccreditationHistory()}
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

        {renderSraPrograms()}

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
          label="Recognized under Section 3 of UGC Act"
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section3?.recognitionStatus,
            "selectYesNo"
          )}
        />
        <DataRow
          label="Section 3 Document"
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section3?.recognitionDocument,
            "file"
          )}
        />
        <DataRow
          label="Date of Recognition under Section 3"
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section3?.dateOfRecognition,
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
              ?.stateMinistryName ||
            academicInfo?.parentMinistryJurisdiction?.nameOfTheMinistry
              ?.centralMinistryName ||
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

        {renderProgrammes()}
      </>
    );
  };

  const renderCampuses = () => {
    const regionalUnitsInfo =
      previewData?.academicInformation?.recognizedRegionalUnits;

    if (
      !regionalUnitsInfo?.isRecognized ||
      !regionalUnitsInfo.recognizedRegionalUnitsList?.length
    ) {
      return null;
    }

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

  const renderSraPrograms = () => {
    const sraInfo = previewData?.academicInformation?.sraCompliance;

    if (
      !sraInfo?.isOffersRecognizedPrograms ||
      !sraInfo.recognizedPrograms?.length
    ) {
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
          SRA Recognized Programs
        </Typography>
        {sraInfo.recognizedPrograms.map((program, index) => (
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
              SRA Program {index + 1}
            </Typography>
            <DataRow
              label="SRA Name"
              value={program.selectedSra?.sraName || "N/A"}
            />
            <DataRow
              label="Recognition Document"
              value={formatDisplayValue(program.recognitionDocument, "file")}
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

  const stepRenderers = {
    "Basic Eligibility": renderBasicEligibility,
    "General Details": renderGeneralInformation,
    "Academic Details": renderAcademicInformation,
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
                  previewData={previewData}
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
                  key={stepName}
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
                          No content configured for {stepName}.
                        </Typography>
                      )}
                    </AccordionDetails>
                  )}
                </Accordion>
              ))}
            </Grid>{" "}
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

export default ClarificationUniversity;
