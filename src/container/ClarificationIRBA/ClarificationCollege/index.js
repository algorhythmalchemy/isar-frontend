import React, { useEffect, useState, useMemo, useCallback } from "react";
import Button from "@mui/material/Button";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import {
  createClarification,
  getAllClarification,
  getClarificationStepAll,
  getInstituteDataByVersion,
  getInstituteDetails,
  getSummaryData,
  statusClarification,
} from "@/lib/axiosApiServices";
import BasicEligibilityCollege from "./BasicEligibilityCollege";
import GeneralInformationCollege from "./GeneralInformationCollege";
import DeclarationPaymentCollege from "./DeclarationPaymentCollege";
import AcademicInformationCollege from "./AcademicInformationCollege";
import { useDispatch, useSelector } from "react-redux";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import ClarificationTable from "../ClarificationTable";
import {
  clearClarificationData,
  setClarificationData,
} from "@/store/irbaClarificationSlice";
import {
  countClarificationRequiredBySection,
  hasAnyClarificationRequiredTrue,
  STATUS_CLARIFICATIONS,
  STATUS_INSTITUTE,
} from "@/components/Clarification/clarificationConstants";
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
import NaaCLoader from "@/components/NaaCLoader";
import { useTranslation } from "react-i18next";

const ClarificationCollege = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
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
  const [showSummary, setShowSummary] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [summaryData, setSummaryData] = useState(null);
  const [targetField, setTargetField] = useState(null);
  const [versionData, setVersionData] = useState(null);
  const [tabvalue, setTabValue] = useState(0);
  const [loadHistory, setLoadHistory] = useState(false);
  const [isAllowtoSubmitCla, setIsAllowtoSubmitCla] = useState({
    isAllowed: false,
    count: {},
  });

  const steps = [
    "Basic_Eligibility",
    "General_Details",
    "Acadamic_Details",
    "Declaration Details",
  ];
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
    setLoading(true);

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
        setLoading(false);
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
      setLoading(true);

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
          setLoading(false);
        });
    }
  };
  const handleUnsavedChanges = useCallback((stepName, hasChanges) => {
    setUnsavedChanges((prev) => ({
      ...prev,
      [stepName]: hasChanges,
    }));
  }, []);

  const basicEligibilityOnUnSavedChangeMemoize = useCallback(
    (hasChanges) => handleUnsavedChanges("Basic Eligibility", hasChanges),
    [handleUnsavedChanges]
  );
  const generalInformationCollegeOnUnSavedChangeMemoize = useCallback(
    (hasChanges) => handleUnsavedChanges("General Details", hasChanges),
    [handleUnsavedChanges]
  );
  const academicInformationCollegeOnUnSavedChangeMemoize = useCallback(
    (hasChanges) => handleUnsavedChanges("Academic Details", hasChanges),
    [handleUnsavedChanges]
  );
  const declarationAndPaymentCollgeOnUnSavedChangeMemoize = useCallback(
    (hasChanges) => handleUnsavedChanges("Declaration & Payment", hasChanges),
    [handleUnsavedChanges]
  );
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
      case "Basic_Eligibility":
        return (
          <BasicEligibilityCollege
            {...componentProps}
            clarificationData={basicEligibilityData}
            onUnsavedChanges={basicEligibilityOnUnSavedChangeMemoize}
          />
        );
      case "General_Details":
        return (
          <GeneralInformationCollege
            {...componentProps}
            clarificationData={generalDetailsData}
            onUnsavedChanges={generalInformationCollegeOnUnSavedChangeMemoize}
          />
        );

      case "Acadamic_Details":
        return (
          <AcademicInformationCollege
            {...componentProps}
            clarificationData={acadamicDetailsData}
            onUnsavedChanges={academicInformationCollegeOnUnSavedChangeMemoize}
          />
        );
      case "Declaration Details":
        return (
          <DeclarationPaymentCollege
            {...componentProps}
            clarificationData={declarationData}
            onUnsavedChanges={declarationAndPaymentCollgeOnUnSavedChangeMemoize}
          />
        );
      default:
        return null;
    }
  };

  const handlePreClarificationAll = (id) => {
    setLoading(true);
    getClarificationStepAll(id, institutionData?.instituteId)
      .then((res) => {
        if (res) {
          const result = hasAnyClarificationRequiredTrue(res?.data);
          const count = countClarificationRequiredBySection(res?.data);
          setIsAllowtoSubmitCla({
            isAllowed: result,
            count: count,
          });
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
        setLoading(false);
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
    setLoading(true);
    statusClarification(
      clarificationId,
      institutionData?.instituteId,
      STATUS_CLARIFICATIONS?.REVIEW
    )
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

  const handleViewSummary = (row) => {
    if (!row?.id) return;
    const { id: clarificationId, status } = row;
    handlePreClarificationAll(clarificationId);
    const viewOnly = isViewOnlyStatus.includes(status);
    dispatch(
      setClarificationData({ clarificationId, viewOnly, status, ...row })
    );
    setLoading(true);
    getSummaryData(clarificationId, institutionData?.instituteId)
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
    setLoading(true);
    statusClarification(clarificationId, institutionData?.instituteId, status)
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
        setLoading(false);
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
        setLoading(false);
      });
  };

  useEffect(() => {
    if (institutionData?.instituteId) {
      setLoading(true);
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
          setLoading(false);
        });
    }
  }, [institutionData]);

  // --- Main Render Logic ---

  if (loading) {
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
      {loading && <NaaCLoader />}
      <Grid container spacing={2}>
        <Grid size={12}>
          <Box display="flex" alignItems="center" gap={1}>
            <Typography variant="h5" color="textPrimary">
              {institutionData?.firstName}
            </Typography>

            {/* Dot */}
            <Box
              sx={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: "info.main",
              }}
            />

            {/* Optional text */}
            <Typography variant="h6" color="info.main">
              {institutionData?.orgType}
            </Typography>
          </Box>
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
                {t("No Clarification Found")}
              </Typography>
              <Box display={"flex"} gap={1}>
                <InstitutionActionButtons
                  institution={institutionData}
                  getInitData={getInitData}
                />
                {clarificationHistData?.additionalData?.institutionStatus !==
                  STATUS_INSTITUTE?.ACCEPT && (
                  <Button
                    size="small"
                    variant="contained"
                    onClick={handleCreateClarification}
                    color="warning"
                    sx={{ textTransform: "capitalize" }}
                  >
                    {t("Start Clarification")}
                  </Button>
                )}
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
                <Typography variant="h5" sx={{ color: "#162F6A" }} gutterBottom>
                  {t("IRBA")}{" "}
                  {clarificationId ? t("Submitted_Details") : t("Preview")}
                </Typography>
              </Divider>
              {clarificationId ? (
                steps?.map((stepName, index) => (
                  <Accordion
                    key={index}
                    expanded={expandedIndex === index}
                    onChange={() =>
                      setExpandedIndex((prev) =>
                        prev === index ? null : index
                      )
                    }
                    // sx={{
                    //   backgroundColor: (theme) => ` ${theme.palette.grey.A100}`,
                    //   color: (theme) => ` ${theme.palette.common.black}`,
                    //   border: 0.2,
                    //   borderColor: (theme) =>
                    //     `${
                    //       clarificationVer
                    //         ? theme.palette.warning.light
                    //         : theme.palette.info.light
                    //     }`,
                    //   "&:before": { display: "none" },
                    //   borderRadius: "12px",
                    //   my: 1,
                    // }}
                    // elevation={4}
                    sx={{
                      "&:before": { display: "none" },
                      boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
                      borderRadius: 2,
                      mb: 1,
                      p: 0.3,
                    }}
                  >
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Box
                        display="flex"
                        alignItems="center"
                        justifyContent="space-between"
                        width="98%"
                      >
                        <Typography variant="h6">{t(stepName)}</Typography>
                      </Box>
                    </AccordionSummary>
                    {clarificationId && (
                      <AccordionDetails
                        sx={{
                          border: "2px solid #162F6A",
                          borderRadius: "12px",
                          p: 3,
                          backgroundColor: "#fff",
                        }}
                      >
                        {renderEditComponent(stepName)}
                      </AccordionDetails>
                    )}
                  </Accordion>
                ))
              ) : (
                <DynamicStepsUI
                  previewData={{
                    ...previewData,
                    generalInformation: previewData?.generalInformationForClg,
                    academicInformation: previewData?.academicInformationForClg,
                  }}
                  type={institutionData?.orgType}
                />
              )}
            </Grid>

            <Grid size={12}>
              <ClarificationActions
                clarificationId={clarificationId}
                status={status}
                handleSubmitClarification={handleSubmitClarification}
                hasUnsavedChanges={hasUnsavedChanges}
                isAllowtoSubmitCla={isAllowtoSubmitCla}
              />
            </Grid>
          </>
        )}
      </Grid>
    </Box>
  );
};

export default ClarificationCollege;
