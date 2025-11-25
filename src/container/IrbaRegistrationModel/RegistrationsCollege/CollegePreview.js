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
import { PreviewFile } from "@/lib/axiosApiServices"; // Assuming this is your API service
import { useTranslation } from "react-i18next";

// Helper to display a key-value pair neatly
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
// };

// Helper to format values for display

const CollegePreview = ({ steps, previewData, onEdit }) => {
  const { t } = useTranslation();
  const [editIndex, setEditIndex] = useState(null);
  const [expandedIndex, setExpandedIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const formatDisplayValue = (value, fieldType) => {
    if (value === null || value === undefined || value === "") return "N/A";
    if (fieldType === "file") {
      // eslint-disable-next-line react/prop-types
      const FilePreviewButton = ({ fileId }) => {
        const [loading, setLoading] = useState(false);

        const handlePreview = async (e) => {
          e.preventDefault();
          try {
            setLoading(true);
            const mediaId = String(fileId);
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

      return <FilePreviewButton fileId={value} />;
    }
    // if (fieldType === "date") {
    //   if (!value) return "N/A";
    //   // Handles various date-like strings from your API
    //   if (dayjs(value, ["MM-YYYY", "MMM YYYY", "YYYY"], true)?.isValid()) {
    //     return value;
    //   }
    //   if (dayjs(value)?.isValid()) return dayjs(value).format("DD-MM-YYYY");
    //   return String(value);
    // }
    if (
      fieldType === "date" &&
      dayjs(value, ["DD-MM-YYYY", "MM-DD-YYYY"]).isValid()
    ) {
      return dayjs(value, ["DD-MM-YYYY", "MM-DD-YYYY"]).format("DD-MM-YYYY");
    }
    if (fieldType === "boolean") return value ? "Yes" : "No";

    return String(value);
  };

  useEffect(() => {
    if (previewData && Object.keys(previewData).length > 0) {
      setLoading(false);
    }
  }, [previewData]);

  // --- RENDER FUNCTIONS UPDATED TO USE `previewData` WITH CORRECT PATHS ---
  const data = previewData?.basicEligibility;
  const renderBasicEligibility = () => (
    <>
      <DataRow
        label={t("Document_for_Establishment_of_Institution")}
        value={formatDisplayValue(
          previewData &&
            previewData?.basicEligibility?.establishmentInfo
              ?.establishmentDocument?.fileId,
          "file"
        )}
      />
      <DataRow
        label={t("Month_and_Year_of_Establishment")}
        value={formatDisplayValue(
          previewData &&
            previewData?.basicEligibility?.establishmentInfo?.establishmentDate,
          "date"
        )}
      />
      <DataRow
        label={t("Two_Batches_of_Students_Graduated")}
        value={formatDisplayValue(
          previewData &&
            previewData?.basicEligibility?.graduationRecord?.recordsAvailable,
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

  const renderGeneralDetails = () => (
    <>
      <DataRow
        label={t("Name_of_the_College")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.institutionDetails?.name) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Aishe_ID")}
        value={(previewData && previewData?.basicDetails?.mhrdAisheId) || "N/A"}
      />
      <DataRow
        label={t("AISHE_Certificate")}
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.institutionDetails
              ?.aisheCertificateDocument?.fileId,
          "file"
        )}
      />
      <DataRow
        label={t("Address_Line_One")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.institutionDetails
              ?.addressLine1) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Address_Line_Two")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.institutionDetails
              ?.addressLine2) ||
          "N/A"
        }
      />
      <DataRow
        label={t("State")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.institutionDetails?.state
              ?.stateName) ||
          "N/A"
        }
      />
      <DataRow
        label={t("District")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.institutionDetails?.district
              ?.districtName) ||
          "N/A"
        }
      />
      <DataRow
        label={t("City")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.institutionDetails
              ?.townOrCity) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Pincode")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.institutionDetails
              ?.pincode) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Location")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.institutionDetails
              ?.locationType) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Website_Url")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.institutionDetails
              ?.websiteUrl) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Name of the Head of the Institution")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.communicationDetails
              ?.headOfInstitution) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Designation")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.communicationDetails
              ?.headDesignation) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Registered_Mobile_Number")}
        value={(previewData && previewData?.basicDetails?.mobileNo) || "N/A"}
      />
      <DataRow
        label={t("Alternate_Number")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.communicationDetails
              ?.alternateMobileNumber) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Registered_Email")}
        value={
          (previewData && previewData?.basicDetails?.institutionEmailId) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Alternate_mail")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.communicationDetails
              ?.alternateEmailId) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Name_of_the_IQAC_Director")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.qualityAssuranceDetails
              ?.iqacDirectorName) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Designation")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.qualityAssuranceDetails
              ?.directorDesignation) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Mobile_Number")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.qualityAssuranceDetails
              ?.primaryMobileNumber) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Alternate_Number")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.qualityAssuranceDetails
              ?.alternateMobileNumber) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Official_mail")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.qualityAssuranceDetails
              ?.officialEmailId) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Alternate_mail")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.qualityAssuranceDetails
              ?.alternateEmailId) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Nature_of_College_Gender")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.classificationForClg
              ?.genderClassification?.genderCategory) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Nature_of_College_Management")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.classificationForClg
              ?.natureByManagement?.ownership) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Private_Category")}
        value={
          (previewData &&
            previewData?.generalInformationForClg?.classificationForClg
              ?.natureByManagement?.privateCategory?.managementTypeName) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Is_it_a_Minority_Institution")}
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.minorityStatus
              ?.minorityInstitution,
          "boolean"
        )}
      />
      <DataRow
        label={t("Minority_Status_Certificate")}
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformationForClg?.minorityStatus
              ?.minorityCertificateDocument?.fileId,
          "file"
        )}
      />
      <DataRow
        label={t("Male_Students")}
        value={
          previewData.generalInformationForClg?.studentEnrollment?.male ?? "N/A" // Use ?? for 0 values
        }
      />
      <DataRow
        label={t("Female_Students")}
        value={
          previewData.generalInformationForClg?.studentEnrollment?.female ??
          "N/A"
        }
      />
      <DataRow
        label={t("Transgender_Students")}
        value={
          previewData.generalInformationForClg?.studentEnrollment
            ?.transgender ?? "N/A"
        }
      />
      <DataRow
        label={t("Total_Students")}
        value={
          previewData.generalInformationForClg?.studentEnrollment?.total ??
          "N/A"
        }
      />
      <DataRow
        label={t("Previously_Accredited_by_NAAC")}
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
          {t("Accreditation History")}
        </Typography>
        {previewData &&
          previewData?.generalInformationForClg.previousAccreditation.accreditationRecords?.map(
            (item, index) => (
              <Box
                key={index}
                sx={{ mb: 2, p: 1, borderBottom: "1px solid #ddd" }}
              >
                <DataRow
                  label={`${t("Cycle")} ${item.cycle || index + 1} ${t(
                    "Grade"
                  )}`}
                  value={item.grade?.gradeName || "N/A"} // <-- FIX: Access the gradeName property
                />
                <DataRow label={t("CGPA")} value={item.cgpa || "N/A"} />
                <DataRow
                  label={t("Date of Declaration")}
                  value={formatDisplayValue(
                    item.declarationDate &&
                      dayjs(item.declarationDate, "DD-MM-YYYY").format(
                        "YYYY-MM-DD"
                      ),
                    "date"
                  )}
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
          mb: 2,
          p: 2,
          // border: "1px solid #ccc",
          border: "1px dashed #BDBDBD",
          borderRadius: 2,
          bgcolor: "#F2F5FB",
        }}
      >
        <Typography variant="h6" gutterBottom>
          {t("University Affiliations")}
        </Typography>

        {previewData.academicInformationForClg.affiliatingUniversities.map(
          (recognition, index) => (
            <Box
              key={index}
              sx={{
                mt: 3,
                p: 2,
                mb: 2,
                // border: "1px solid #ccc",
                border: "1px dashed #BDBDBD",

                borderRadius: 2,
                bgcolor: "#fff",
              }}
            >
              <DataRow
                label={t("State")}
                value={recognition.state?.stateName || "N/A"}
              />

              <DataRow
                label={t("University_Name")}
                value={recognition.universityName?.universityName || "N/A"}
              />

              <DataRow
                label={t("Affiliation Letter Document")}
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
        label={t("Type_of_College")}
        value={
          (previewData &&
            previewData?.academicInformationForClg?.collegeAffiliationDetails
              ?.collegeType) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Document of Type Of College")}
        value={formatDisplayValue(
          previewData &&
            previewData?.academicInformationForClg?.collegeAffiliationDetails
              ?.universityAffiliationDocumentId?.fileId,
          "file"
        )}
      />
      <DataRow
        label={t("Offers_programs_recognized_by_SRA")}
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
        label={t("College_Discipline")}
        value={
          (previewData &&
            previewData?.academicInformationForClg?.collegeAffiliationDetails
              ?.collegeDiscipline?.disciplineName) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Recognized_under_Section_2(f)_of_UGC_Act")}
        value={
          (previewData &&
            previewData?.academicInformationForClg?.ugcRecognitionDetails
              ?.section2f?.recognitionStatus) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Section_2(f)_Document")}
        value={formatDisplayValue(
          previewData &&
            previewData?.academicInformationForClg?.ugcRecognitionDetails
              ?.section2f?.recognitionDocument?.fileId,
          "file"
        )}
      />
      <DataRow
        label={t("Date_of_Recognition_under_Section_2(f)")}
        value={formatDisplayValue(
          previewData?.academicInformationForClg?.ugcRecognitionDetails
            ?.section2f?.dateOfRecognition
            ? dayjs(
                previewData.academicInformationForClg.ugcRecognitionDetails
                  .section2f.dateOfRecognition,
                "DD-MM-YYYY"
              ).format("YYYY-MM-DD")
            : "",
          "date"
        )}
      />
      <DataRow
        label={t("Recognized_under_Section_12(B)_of_UGC_Act")}
        value={
          (previewData &&
            previewData?.academicInformationForClg?.ugcRecognitionDetails
              ?.section12b?.recognitionStatus) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Section_12(B)_Document")}
        value={formatDisplayValue(
          previewData &&
            previewData?.academicInformationForClg?.ugcRecognitionDetails
              ?.section12b?.recognitionDocument?.fileId,
          "file"
        )}
      />
      <DataRow
        label={t("Date_of_Recognition_under_Section_12(B)")}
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
          {levels?.map((prog, index) => (
            <Box
              key={index}
              sx={{
                mb: 2,
                p: 2,
                border: "1px dashed #BDBDBD",
                borderRadius: 2,
                backgroundColor: "#fff",
              }}
            >
              <Typography sx={{ fontWeight: "bold", mb: 1.5 }}>
                {t("Programme")} {index + 1}
              </Typography>
              <DataRow
                label={t("Level")}
                value={prog.level?.levelName || "N/A"} // <-- FIX: Access levelName
              />
              <DataRow
                label={t("Number of Programmes")}
                value={prog.numberOfPrograms ?? "N/A"} // Use ?? to allow 0
              />
              {disciplines &&
                disciplines[prog.level.levelId] && ( // <-- FIX: Use levelId for key
                  <Box sx={{ mt: 2, pl: 2 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: "bold", mb: 1.5 }}
                    >
                      {t("Discipline_Details")}:
                    </Typography>
                    {disciplines[prog.level.levelId]?.map(
                      (discipline, discIndex) => (
                        <Box
                          key={discIndex}
                          sx={{
                            mb: 2,
                            p: 2,
                            // border: "1px solid #e0e0e0",
                            border: "1px dashed #BDBDBD",
                            borderRadius: 2,
                            backgroundColor: "#fafafa",
                          }}
                        >
                          <Typography
                            variant="body1"
                            sx={{ fontWeight: "bold", mb: 1 }}
                          >
                            {t("Discipline")} {discIndex + 1}
                          </Typography>
                          <DataRow
                            label={t("Degree")}
                            value={discipline.degreeName?.programName || "N/A"} // <-- FIX
                          />
                          <DataRow
                            label={t("Specialization")}
                            value={discipline.specializationName || "N/A"}
                          />
                          <DataRow
                            label={t("Department")}
                            value={discipline.departmentName || "N/A"}
                          />
                          <DataRow
                            label={t("Affiliated_University")}
                            value={
                              discipline.universityAffiliated?.universityName ||
                              "N/A"
                            } // <-- FIX
                          />
                          <DataRow
                            label={t("SRA_Recognized")}
                            value={
                              discipline.sraRecognitionStatus?.sraName || "N/A"
                            } // <-- FIX: Corrected key from JSON
                          />
                          <DataRow
                            label={t("Affiliation_Status")}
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
        label={t("Affidavit_Document")}
        value={formatDisplayValue(
          previewData &&
            previewData?.declarationAndPayment?.affidavitDocument?.fileId,
          "file"
        )}
      />
      <DataRow
        label={t("GST_Number")}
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

  // const stepRenderers = {
  //   "Basic Eligibility": renderBasicEligibility,
  //   "General Details": renderGeneralDetails,
  //   "Academic Details": renderAcademicDetails,
  //   "Declaration & Payment": renderDeclarationPayment,
  // };

  const stepRenderers = {
    Basic_Eligibility: renderBasicEligibility,
    General_Details: renderGeneralDetails,
    Acadamic_Details: renderAcademicDetails,
    Declaration_Payment: renderDeclarationPayment,
  };

  return (
    <Box>
      <Typography
        sx={{ color: "#8E8E8E" }}
        variant="h4"
        gutterBottom
        component="h1"
      >
        {t("College Form Preview")}
      </Typography>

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
              "&:before": { display: "none" },
              boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
              borderRadius: 2,
              mb: 1,
              p: 0.3,
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              // sx={{ backgroundColor: hasClarification ? "#fffbe6" : "inherit" }}
            >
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
                    {stepName === "General_Details" &&
                      renderAccreditationHistory()}
                    {/* {stepName === "Acadamic_Details" && renderSraRecognitions()} */}
                    {stepName === "Acadamic_Details" && renderProgrammes()}
                  </>
                )}
              </Box>
            </AccordionDetails>
          </Accordion>
        ))}
      </>
    </Box>
  );
};

export default CollegePreview;
