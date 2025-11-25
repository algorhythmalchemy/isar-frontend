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
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { PreviewFile } from "@/lib/axiosApiServices"; // Assuming this is your API service
import { useTranslation } from "react-i18next";

// Helper to display a key-value pair neatly (with clarification support)
const DataRow = ({ label, value }) => (
  <Grid
    container
    spacing={2}
    sx={{
      mb: 1.5,
      // borderBottom: "1px solid #eee",
      borderBottom: "1px solid #f0f0f0",
      pb: 1,
      justifyContent: "space-between",
    }}
  >
    <Grid item xs={12} md={6}>
      <Typography variant="body1" sx={{ color: "#333", fontWeight: 500 }}>
        {label}:
      </Typography>
    </Grid>
    <Grid item xs={12} md={6}>
      <Box
        sx={{
          backgroundColor: "#F5F5F5", // The light grey background from image
          borderRadius: "10px",
          padding: "8px 24px",
          minWidth: "100px",
          textAlign: "center",
          display: "inline-block",
        }}
      >
        <Typography
          variant="body1"
          sx={{ wordBreak: "break-word", color: "#000" }}
        >
          {value}
        </Typography>
      </Box>
    </Grid>
  </Grid>
);

// Helper to format values for display (with file preview and type handling)

const UniversityPreview = ({
  steps,
  previewData,
  useGeneralDetailsLabel,
  onEdit,
}) => {
  const { t } = useTranslation();
  const [editingStepIndex, setEditingStepIndex] = useState(null);
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const formatDisplayValue = (value, fieldType) => {
    if (value === null || value === undefined || value === "") return "N/A";

    if (fieldType === "file") {
      const fileId =
        typeof value === "object" && value !== null ? value.fileId : value;
      if (!fileId) return "N/A";

      // eslint-disable-next-line react/prop-types
      const FilePreviewButton = ({ fileId }) => {
        const [loading, setLoading] = useState(false);

        const handlePreview = async (e) => {
          e.preventDefault();
          try {
            setLoading(true);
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
          } finally {
            setLoading(false);
          }
        };

        return (
          <Button
            variant="outlined"
            size="small"
            endIcon={<OpenInNewIcon />}
            onClick={handlePreview}
            disabled={loading}
          >
            {loading ? "Loading..." : t("View_File")}
          </Button>
        );
      };

      return <FilePreviewButton fileId={fileId} />;
    }
    if (
      fieldType === "date" &&
      dayjs(value, ["DD-MM-YYYY", "MM-DD-YYYY"]).isValid()
    ) {
      return dayjs(value, ["DD-MM-YYYY", "MM-DD-YYYY"]).format("DD-MM-YYYY");
    }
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

  useEffect(() => {
    if (previewData && Object.keys(previewData).length > 0) {
      setLoading(false);
    }
  }, [previewData]);

  const handleEditClick = (event, stepIndex) => {
    onEdit(stepIndex);
  };

  const generalInfoStepName = useGeneralDetailsLabel
    ? "General_Details"
    : "General_Information";

  const renderBasicEligibility = () => {
    const data = previewData?.basicEligibility;
    return (
      <>
        <DataRow
          label={t("Document for Establishment of University")}
          value={formatDisplayValue(
            data?.establishmentInfo?.establishmentDocument,
            "file"
          )}
        />
        <DataRow
          label={t("Month_and_Year_of_Establishment")}
          value={formatDisplayValue(
            data?.establishmentInfo?.establishmentDate,
            "date"
          )}
        />
        <DataRow
          label={t("Two_Batches_of_Students_Graduated")}
          value={formatDisplayValue(
            data?.graduationRecord?.recordsAvailable,
            "boolean"
          )}
        />
        <DataRow
          label={t("Year_of_Graduation_Latest_Batch")}
          value={data?.graduationRecord?.latestGraduationYear || "N/A"}
        />
        <DataRow
          label={t("Year_of_Graduation_Second_Latest_Batch")}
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
          label={t("Name_of_the_University")}
          value={generalInfo?.institutionDetails?.name || "N/A"}
        />
        <DataRow
          label={t("Aishe_ID")}
          value={basicDetails?.mhrdAisheId || "N/A"}
        />
        <DataRow
          label={t("AISHE_Certificate")}
          value={formatDisplayValue(
            generalInfo?.institutionDetails?.aisheCertificateDocument,
            "file"
          )}
        />
        <DataRow
          label={t("Address_Line_One")}
          value={generalInfo?.institutionDetails?.addressLine1 || "N/A"}
        />
        <DataRow
          label={t("Address_Line_Two")}
          value={generalInfo?.institutionDetails?.addressLine2 || "N/A"}
        />
        <DataRow
          label={t("State")}
          value={generalInfo?.institutionDetails?.state?.stateName || "N/A"}
        />
        <DataRow
          label={t("District")}
          value={
            generalInfo?.institutionDetails?.district?.districtName || "N/A"
          }
        />
        <DataRow
          label={t("City")}
          value={generalInfo?.institutionDetails?.townOrCity || "N/A"}
        />
        <DataRow
          label={t("Pincode")}
          value={generalInfo?.institutionDetails?.pincode || "N/A"}
        />
        <DataRow
          label={t("Location")}
          value={generalInfo?.institutionDetails?.locationType || "N/A"}
        />
        <DataRow
          label={t("Website_Url")}
          value={generalInfo?.institutionDetails?.websiteUrl || "N/A"}
        />
        <DataRow
          label={t("Name of the Head of the Institution")}
          value={generalInfo?.communicationDetails?.headOfInstitution || "N/A"}
        />
        <DataRow
          label={t("Designation")}
          value={generalInfo?.communicationDetails?.headDesignation || "N/A"}
        />
        <DataRow
          label={t("Registered_Mobile_Number")}
          value={basicDetails?.mobileNo || "N/A"}
        />
        <DataRow
          label={t("Alternate_Number")}
          value={
            generalInfo?.communicationDetails?.alternateMobileNumber || "N/A"
          }
        />
        <DataRow
          label={t("Registered_Email")}
          value={basicDetails?.institutionEmailId || "N/A"}
        />
        <DataRow
          label={t("Alternate_mail")}
          value={generalInfo?.communicationDetails?.alternateEmailId || "N/A"}
        />
        <DataRow
          label={t("Name_of_the_IQAC_Director")}
          value={
            generalInfo?.qualityAssuranceDetails?.iqacDirectorName || "N/A"
          }
        />
        <DataRow
          label={t("Designation")}
          value={
            generalInfo?.qualityAssuranceDetails?.directorDesignation || "N/A"
          }
        />
        <DataRow
          label={t("Mobile_Number")}
          value={
            generalInfo?.qualityAssuranceDetails?.primaryMobileNumber || "N/A"
          }
        />
        <DataRow
          label={t("Alternate_Number")}
          value={
            generalInfo?.qualityAssuranceDetails?.alternateMobileNumber || "N/A"
          }
        />
        <DataRow
          label={t("Official_mail")}
          value={generalInfo?.qualityAssuranceDetails?.officialEmailId || "N/A"}
        />
        <DataRow
          label={t("Alternate_mail")}
          value={
            generalInfo?.qualityAssuranceDetails?.alternateEmailId || "N/A"
          }
        />
        <DataRow
          label={t("Nature_of_the_University")}
          value={
            generalInfo?.classification?.natureByAct?.establishName || "N/A"
          }
        />
        <DataRow
          label={t("Is_it_a_Minority_Institution")}
          value={formatDisplayValue(
            generalInfo?.minorityStatus?.minorityInstitution,
            "boolean"
          )}
        />
        <DataRow
          label={t("Minority_Status_Certificate")}
          value={formatDisplayValue(
            generalInfo?.minorityStatus?.minorityCertificateDocument,
            "file"
          )}
        />
        <DataRow
          label={t("Male_Students")}
          value={generalInfo?.studentEnrollment?.male ?? "N/A"}
        />
        <DataRow
          label={t("Female_Students")}
          value={generalInfo?.studentEnrollment?.female ?? "N/A"}
        />
        <DataRow
          label={t("Transgender_Students")}
          value={generalInfo?.studentEnrollment?.transgender ?? "N/A"}
        />
        <DataRow
          label={t("Total_Students")}
          value={generalInfo?.studentEnrollment?.total ?? "N/A"}
        />
        <DataRow
          label={t("Previously_Accredited_by_NAAC")}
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
      <Box
        sx={{
          mt: 2,
          p: 2,
          border: "1px solid #ccc",
          borderRadius: 1,
          backgroundColor: "#F2F5FB",
        }}
      >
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
              value={formatDisplayValue(
                item.declarationDate &&
                  dayjs(item.declarationDate, "DD-MM-YYYY").format(
                    "YYYY-MM-DD"
                  ),
                "date"
              )}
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
          mb: 2,
          p: 2,
          // border: "1px solid #ccc",
          border: "1px dashed #BDBDBD",
          borderRadius: 2,
          // bgcolor: "#f9f9f9",
          backgroundColor: "#F2F5FB",
        }}
      >
        <Typography variant="h6" gutterBottom>
          {t("SRA_Recognitions")}
        </Typography>
        {previewData &&
          previewData?.academicInformation.sraCompliance.recognizedPrograms?.map(
            (recognition, index) => (
              <Box
                key={index}
                sx={{
                  mb: 2,
                  p: 2,
                  // border: "1px solid #ddd",
                  borderRadius: 1,
                  backgroundColor: "#ffffff",
                }}
              >
                <Typography sx={{ fontWeight: "bold", mb: 1.5 }}>
                  {t("Recognition")} {index + 1}
                </Typography>
                <DataRow
                  label={t("SRA_Recognition_Body")}
                  value={recognition.selectedSra?.sraName || "N/A"} // <-- FIX: Access sraName
                />
                <DataRow
                  label={t("SRA_Recognition_Document")}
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
          mb: 2,
          // border: "1px solid #ccc",
          border: "1px dashed #BDBDBD",

          borderRadius: 2,
          bgcolor: "#F2F5FB",
        }}
      >
        <Typography variant="h6" gutterBottom>
          {t("Off_Campus_Regional_Centres")}
        </Typography>
        {campuses.map((campus, index) => (
          <Box
            key={index}
            sx={{
              mt: 2,
              mb: 2,
              p: 2,
              // border: "1px solid #ddd",
              borderRadius: 2,
              backgroundColor: "white",
            }}
          >
            <Typography sx={{ fontWeight: "bold", mb: 1.5 }}>
              {t("Campus")} {index + 1}
            </Typography>
            <DataRow
              label={t("Name_of_Campus")}
              value={campus.campusName || "N/A"}
            />
            <DataRow label={t("Country")} value={campus.country || "N/A"} />
            {/* Note: In your sample data, state is missing from the campus object, but this code will handle it if it's there. */}
            <DataRow
              label={t("State")}
              value={campus.state?.stateName || "N/A"}
            />
            <DataRow label={t("Address")} value={campus.address || "N/A"} />
            <DataRow
              label={t("UGC_Approval_Document")}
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
          label={t("Offers_programs_recognized_by_SRA")}
          value={formatDisplayValue(
            academicInfo?.sraCompliance?.isOffersRecognizedPrograms,
            "boolean"
          )}
        />
        {renderSraRecognitions()}
        <DataRow
          label={t("Has_any_recognized_Off_campus_Regional_Centre")}
          value={formatDisplayValue(
            academicInfo?.recognizedRegionalUnits?.isRecognized,
            "boolean"
          )}
        />
        {renderCampuses()}
        <DataRow
          label={t("Recognized_under_Section_2(f)_of_UGC_Act")}
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section2f?.recognitionStatus,
            "selectYesNo"
          )}
        />
        <DataRow
          label={t("Section_2(f)_Document")}
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section2f?.recognitionDocument,
            "file"
          )}
        />
        <DataRow
          label={t("Date_of_Recognition_under_Section_2(f)")}
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section2f?.dateOfRecognition,
            "date"
          )}
        />
        <DataRow
          label={t("Recognized_under_Section_12(B)_of_UGC_Act")}
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section12b?.recognitionStatus,
            "selectYesNo"
          )}
        />
        <DataRow
          label={t("Section_12(B)_Document")}
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section12b
              ?.recognitionDocument,
            "file"
          )}
        />
        <DataRow
          label={t("Date_of_Recognition_under_Section_12(B)")}
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.section12b?.dateOfRecognition,
            "date"
          )}
        />

        <DataRow
          label={t("Recognized under Section3 of UGC Act")}
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.Section3?.recognitionStatus,
            "selectYesNo"
          )}
        />
        <DataRow
          label={t("Section3 Document")}
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.Section3?.recognitionDocument,
            "file"
          )}
        />
        <DataRow
          label={t("Date of Recognition under Section3")}
          value={formatDisplayValue(
            academicInfo?.ugcRecognitionDetails?.Section3?.dateOfRecognition,
            "date"
          )}
        />

        <DataRow
          label={t("Under_the_purview_of_a_Central_State_Ministry")}
          value={formatDisplayValue(
            academicInfo?.parentMinistryJurisdiction?.isUnderJurisdiction,
            "boolean"
          )}
        />
        <DataRow
          label={t("Specify_Ministry_Central_State")}
          value={
            academicInfo?.parentMinistryJurisdiction?.jurisdictionType || "N/A"
          }
        />
        <DataRow
          label={t("Name_of_Ministry")}
          value={
            academicInfo?.parentMinistryJurisdiction?.nameOfTheMinistry
              ?.centralMinistryName ||
            academicInfo?.parentMinistryJurisdiction?.nameOfTheMinistry
              ?.stateMinistryName ||
            "N/A"
          }
        />
        <DataRow
          label={t("Ministry_Jurisdiction_Document")}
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
          // border: "1px solid #ccc",
          border: "1px dashed #BDBDBD",
          borderRadius: 2,
          // bgcolor: "#f9f9f9",
          backgroundColor: "#F2F5FB",
        }}
      >
        <Typography variant="h6" gutterBottom>
          {t("Programmes_Offered")}
        </Typography>
        {Object.keys(programDisciplinesByLevel).map((levelId) => (
          <Box key={levelId} sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ fontStyle: "italic", mb: 2 }}>
              {levelIdToNameMap[levelId] || `Level ${levelId}`}{" "}
              {t("Programmes")}
            </Typography>
            {programDisciplinesByLevel[levelId].map((prog, index) => (
              <Box
                key={index}
                sx={{
                  mb: 2,
                  p: 2,
                  // border: "1px solid #ddd",
                  borderRadius: 2,
                  backgroundColor: "#fff",
                }}
              >
                <Typography sx={{ fontWeight: "bold", mb: 1.5 }}>
                  {t("Programme")} {index + 1}
                </Typography>
                <DataRow
                  label={t("Department")}
                  value={prog.departmentName || "N/A"}
                />
                <DataRow
                  label={t("Degree")}
                  value={prog.degreeName?.programName || "N/A"}
                />
                <DataRow
                  label={t("Specialization")}
                  value={prog.specializationName || "N/A"}
                />
                <DataRow
                  label={t("SRA_Recognition")}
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
        label={t("Affidavit_Document")}
        value={formatDisplayValue(
          previewData?.declarationAndPayment?.affidavitDocument,
          "file"
        )}
      />
      <DataRow
        label={t("GST_Number")}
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
    Basic_Eligibility: renderBasicEligibility,
    [generalInfoStepName]: renderGeneralInformation,
    Academic_Information: renderAcademicInformation,
    Declaration_Payment: renderDeclarationPayment,
  };

  return (
    <Box sx={{ overflow: "visible" }}>
      <Typography
        sx={{ color: "#8E8E8E" }}
        variant="h4"
        gutterBottom
        component="h1"
      >
        {t("University Form Preview")}
      </Typography>

      {steps?.map((stepName, index) => (
        <Accordion
          key={stepName}
          expanded={expandedIndex === index}
          onChange={() =>
            setExpandedIndex((prev) => (prev === index ? null : index))
          }
          sx={{
            "&:before": { display: "none" },
            boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
            borderRadius: 2,
            mb: 1,
            p: 0.3,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6">{t(stepName)}</Typography>
          </AccordionSummary>
          <AccordionDetails
            sx={{
              border: "2px solid #162F6A",
              borderRadius: "12px",
              p: 6,
              backgroundColor: "#fff",
            }}
          >
            <Box
              sx={{
                border: "1px dashed #BDBDBD",
                borderRadius: "12px",
                padding: "24px",
                backgroundColor: "#fff",
              }}
            >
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
                  {stepName === "Academic_Information" && renderProgrammes()}
                </>
              )}
            </Box>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export default UniversityPreview;
