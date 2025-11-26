import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import dayjs from "dayjs";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import NaaCLoader from "@/components/NaaCLoader";
import { PreviewFile } from "@/lib/axiosApiServices";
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

// const steps = [
//   "Basic Eligibility",
//   "General Details",
//   "Academic Details",
//   "Declaration & Payment",
// ];
const steps = [
  "Basic_Eligibility",
  "General_Details",
  "Acadamic_Details",
  "Declaration Details",
];

const DynamicStepsUI = ({ previewData, type }) => {
  const { t } = useTranslation();
  const [expandedIndex, setExpandedIndex] = useState(0);
  const [isPreviewing, setIsPreviewing] = useState(false);

  // Helper to format values for display
  const formatDisplayValue = (value, fieldType) => {
    if (value === null || value === undefined || value === "") return "N/A";
    if (fieldType === "file") {
      const handlePreview = async (e) => {
        e.preventDefault();
        setIsPreviewing(true);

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
        } finally {
          setIsPreviewing(false);
        }
      };

      return (
        <React.Fragment>
          {isPreviewing && <NaaCLoader />}
          <Button
            variant="outlined"
            size="small"
            endIcon={<OpenInNewIcon />}
            onClick={handlePreview}
            loading={isPreviewing}
          >
            {t("View_File")}
          </Button>
        </React.Fragment>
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

  // Common Details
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
        value={formatDisplayValue(
          previewData &&
            previewData?.basicEligibility?.graduationRecord
              ?.latestGraduationYear
        )}
      />
      <DataRow
        label={t("Year_of_Graduation_Second_Latest_Batch")}
        value={formatDisplayValue(
          previewData &&
            previewData?.basicEligibility?.graduationRecord
              ?.secondLatestGraduationYear
        )}
      />
    </>
  );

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

  // College Details
  const renderGeneralDetails = () => (
    <>
      <DataRow
        label={t("Name_of_the_College")}
        value={
          (previewData &&
            previewData?.generalInformation?.institutionDetails?.name) ||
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
            previewData?.generalInformation?.institutionDetails
              ?.aisheCertificateDocument?.fileId,
          "file"
        )}
      />
      <DataRow
        label={t("Address_Line_One")}
        value={
          (previewData &&
            previewData?.generalInformation?.institutionDetails
              ?.addressLine1) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Address_Line_Two")}
        value={
          (previewData &&
            previewData?.generalInformation?.institutionDetails
              ?.addressLine2) ||
          "N/A"
        }
      />
      <DataRow
        label={t("State")}
        value={
          (previewData &&
            previewData?.generalInformation?.institutionDetails?.state
              ?.stateCode) ||
          "N/A"
        }
      />
      <DataRow
        label={t("District")}
        value={
          (previewData &&
            previewData?.generalInformation?.institutionDetails?.district
              ?.districtName) ||
          "N/A"
        }
      />
      <DataRow
        label={t("City")}
        value={
          (previewData &&
            previewData?.generalInformation?.institutionDetails?.townOrCity) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Pincode")}
        value={
          (previewData &&
            previewData?.generalInformation?.institutionDetails?.pincode) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Location")}
        value={
          (previewData &&
            previewData?.generalInformation?.institutionDetails
              ?.locationType) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Website_Url")}
        value={
          (previewData &&
            previewData?.generalInformation?.institutionDetails?.websiteUrl) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Name of the Head of the Institution")}
        value={
          (previewData &&
            previewData?.generalInformation?.communicationDetails
              ?.headOfInstitution) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Designation")}
        value={
          (previewData &&
            previewData?.generalInformation?.communicationDetails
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
            previewData?.generalInformation?.communicationDetails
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
            previewData?.generalInformation?.communicationDetails
              ?.alternateEmailId) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Name_of_the_IQAC_Director")}
        value={
          (previewData &&
            previewData?.generalInformation?.qualityAssuranceDetails
              ?.iqacDirectorName) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Designation")}
        value={
          (previewData &&
            previewData?.generalInformation?.qualityAssuranceDetails
              ?.directorDesignation) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Mobile_Number")}
        value={
          (previewData &&
            previewData?.generalInformation?.qualityAssuranceDetails
              ?.primaryMobileNumber) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Alternate_Number")}
        value={
          (previewData &&
            previewData?.generalInformation?.qualityAssuranceDetails
              ?.alternateMobileNumber) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Official_mail")}
        value={
          (previewData &&
            previewData?.generalInformation?.qualityAssuranceDetails
              ?.officialEmailId) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Alternate_mail")}
        value={
          (previewData &&
            previewData?.generalInformation?.qualityAssuranceDetails
              ?.alternateEmailId) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Nature_of_College_Gender")}
        value={
          (previewData &&
            previewData?.generalInformation?.classificationForClg
              ?.genderClassification?.genderCategory) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Nature_of_College_Management")}
        value={
          (previewData &&
            previewData?.generalInformation?.classificationForClg
              ?.natureByManagement?.ownership) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Private_Category")}
        value={
          (previewData &&
            previewData?.generalInformation?.classificationForClg
              ?.natureByManagement?.privateCategory?.managementTypeName) ||
          "N/A"
        }
      />
      <DataRow
        label={t("Is_it_a_Minority_Institution")}
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformation?.minorityStatus
              ?.minorityInstitution,
          "boolean"
        )}
      />
      <DataRow
        label={t("Minority_Status_Certificate")}
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformation?.minorityStatus
              ?.minorityCertificateDocument?.fileId,
          "file"
        )}
      />
      <DataRow
        label={t("Male_Students")}
        value={previewData.generalInformation?.studentEnrollment?.male ?? "N/A"}
      />
      <DataRow
        label={t("Female_Students")}
        value={
          previewData.generalInformation?.studentEnrollment?.female ?? "N/A"
        }
      />
      <DataRow
        label={t("Transgender_Students")}
        value={
          previewData.generalInformation?.studentEnrollment?.transgender ??
          "N/A"
        }
      />
      <DataRow
        label={t("Total_Students")}
        value={
          previewData.generalInformation?.studentEnrollment?.total ?? "N/A"
        }
      />
      <DataRow
        label={t("Previously_Accredited_by_NAAC")}
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformation?.previousAccreditation
              ?.accreditedBefore,
          "boolean"
        )}
      />
    </>
  );

  const renderAccreditationHistory = () =>
    previewData &&
    previewData?.generalInformation?.previousAccreditation?.accreditedBefore &&
    previewData &&
    previewData?.generalInformation?.previousAccreditation?.accreditationRecords
      ?.length > 0 && (
      <Box
        sx={{
          mt: 2,
          p: 2,
          border: "1px dashed #BDBDBD",
          borderRadius: 2,
          backgroundColor: "#F2F5FB",
        }}
      >
        <Typography variant="h6" gutterBottom>
          {t("Accreditation History")}
        </Typography>
        <Box
          sx={{
            mt: 2,
            mb: 2,
            p: 2,
            border: "1px dashed #BDBDBD",
            borderRadius: 2,
            backgroundColor: "#FFF",
          }}
        >
          {previewData &&
            previewData?.generalInformation.previousAccreditation.accreditationRecords?.map(
              (item, index) => (
                <Box key={index} sx={{ mb: 2, p: 1 }}>
                  <DataRow
                    // label={`Cycle ${item.cycle || index + 1} Grade`}
                    label={`${t("Cycle")} ${item.cycle || index + 1} ${t(
                      "Grade"
                    )}`}
                    value={item.grade?.gradeName || "N/A"}
                  />
                  <DataRow label={t("CGPA")} value={item.cgpa || "N/A"} />
                  <DataRow
                    label={t("Date of Declaration")}
                    value={formatDisplayValue(item.declarationDate, "date")}
                  />
                </Box>
              )
            )}
        </Box>
      </Box>
    );

  const renderAcademicDetails = () => (
    <>
      <DataRow
        label={t("Type_of_College")}
        value={
          (previewData &&
            previewData?.academicInformation?.collegeAffiliationDetails
              ?.collegeType) ||
          "N/A"
        }
      />
      <DataRow
        label={t("University_Affiliation_Document")}
        value={formatDisplayValue(
          previewData?.academicInformation?.collegeAffiliationDetails
            ?.universityAffiliationDocumentId?.fileId,
          "file"
        )}
      />
      <>
        <DataRow
          label={t("Offers_programs_recognized_by_SRA")}
          value={formatDisplayValue(
            previewData &&
              previewData?.academicInformation?.sraCompliance
                ?.isOffersRecognizedPrograms,
            "boolean"
          )}
        />
        {previewData?.academicInformation?.sraCompliance
          ?.isOffersRecognizedPrograms &&
          previewData?.academicInformation?.sraCompliance?.recognizedPrograms
            ?.length > 0 && (
            <Box
              sx={{
                mt: 2,
                mb: 2,
                p: 2,
                border: "1px dashed #BDBDBD",
                borderRadius: 2,
                backgroundColor: "#F2F5FB",
              }}
            >
              <Typography variant="h6" gutterBottom>
                {t("SRA_Recognitions")}
              </Typography>
              {previewData?.academicInformation.sraCompliance.recognizedPrograms?.map(
                (recognition, index) => (
                  <Box
                    key={index}
                    sx={{
                      mb: 2,
                      p: 2,
                      border: "1px dashed #BDBDBD",
                      borderRadius: 2,
                      backgroundColor: "#FFF",
                    }}
                  >
                    <Typography sx={{ fontWeight: "bold", mb: 1.5 }}>
                      {t("Recognition")} {index + 1}
                    </Typography>
                    <DataRow
                      label={t("SRA_Recognition_Body")}
                      value={recognition.selectedSra?.sraName || "N/A"}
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
          )}
        {renderAffiliatingUniversities()}
      </>
      <DataRow
        label={t("College_Discipline")}
        value={
          (previewData &&
            previewData?.academicInformation?.collegeAffiliationDetails
              ?.collegeDiscipline?.disciplineName) ||
          "N/A"
        }
      />
      <Box
        sx={{
          p: 2,
          mb: 2,
          border: "1px dashed #BDBDBD",
          borderRadius: 2,
          backgroundColor: "#F2F5FB",
        }}
      >
        <Box
          sx={{
            m: 2,
            p: 2,
            border: "1px dashed #BDBDBD",
            borderRadius: 2,
            backgroundColor: "#fff",
          }}
        >
          <DataRow
            label={t("Recognized_under_Section_2(f)_of_UGC_Act")}
            value={
              (previewData &&
                previewData?.academicInformation?.ugcRecognitionDetails
                  ?.section2f?.recognitionStatus) ||
              "N/A"
            }
          />
          <DataRow
            label={t("Section_2(f)_Document")}
            value={formatDisplayValue(
              previewData &&
                previewData?.academicInformation?.ugcRecognitionDetails
                  ?.section2f?.recognitionDocument?.fileId,
              "file"
            )}
          />
          <DataRow
            label={t("Date_of_Recognition_under_Section_2(f)")}
            value={formatDisplayValue(
              previewData &&
                previewData?.academicInformation?.ugcRecognitionDetails
                  ?.section2f?.dateOfRecognition,
              "date"
            )}
          />
        </Box>
      </Box>

      <Box
        sx={{
          p: 2,
          mb: 2,
          border: "1px dashed #BDBDBD",
          borderRadius: 2,
          backgroundColor: "#F2F5FB",
        }}
      >
        <Box
          sx={{
            m: 2,
            p: 2,
            border: "1px dashed #BDBDBD",
            borderRadius: 2,
            backgroundColor: "#fff",
          }}
        >
          <DataRow
            label={t("Recognized_under_Section_12(B)_of_UGC_Act")}
            value={
              (previewData &&
                previewData?.academicInformation?.ugcRecognitionDetails
                  ?.section12b?.recognitionStatus) ||
              "N/A"
            }
          />
          <DataRow
            label={t("Section_12(B)_Document")}
            value={formatDisplayValue(
              previewData &&
                previewData?.academicInformation?.ugcRecognitionDetails
                  ?.section12b?.recognitionDocument?.fileId,
              "file"
            )}
          />
          <DataRow
            label={t("Date_of_Recognition_under_Section_12(B)")}
            value={formatDisplayValue(
              previewData &&
                previewData?.academicInformation?.ugcRecognitionDetails
                  ?.section12b?.dateOfRecognition,
              "date"
            )}
          />
        </Box>
      </Box>
    </>
  );

  const renderAffiliatingUniversities = () => {
    const universities =
      previewData?.academicInformation?.affiliatingUniversities;

    if (!universities || universities.length === 0) {
      return null;
    }

    return (
      <Box
        sx={{
          mt: 3,
          mb: 2,
          p: 2,
          border: "1px dashed #BDBDBD",
          borderRadius: 2,
          backgroundColor: "#F2F5FB",
        }}
      >
        <Typography variant="h6" gutterBottom>
          {t("Affiliating_Universities")}
        </Typography>
        {universities.map((uni, index) => (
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
              {t("Affiliation")} {index + 1}
            </Typography>
            <DataRow label={t("State")} value={uni.state?.stateName || "N/A"} />
            <DataRow
              label={t("University_Name")}
              value={uni.universityName?.universityName || "N/A"}
            />
            <DataRow
              label={t("Affiliation_Letter")}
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
      previewData?.academicInformation?.academicProgramDetails
        ?.totalProgramsByLevel;
    const disciplines =
      previewData &&
      previewData?.academicInformation?.academicProgramDetails
        ?.programDisciplinesByLevel;

    const levelKeys = disciplines ? Object.keys(disciplines) : [];

    return (
      levels?.length > 0 && (
        <Box
          sx={{
            mt: 3,
            p: 2,
            border: "1px dashed #BDBDBD",
            borderRadius: 2,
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
                backgroundColor: "#FFF",
              }}
            >
              <Typography sx={{ fontWeight: "bold", mb: 1.5 }}>
                {t("Programme_Entry")} {index + 1}
              </Typography>
              <DataRow
                label={t("Level")}
                value={prog.level?.levelName || "N/A"}
              />
              <DataRow
                label={t("Number_of_programmes")}
                value={prog.numberOfPrograms ?? "N/A"}
              />
              {disciplines && disciplines[prog.level.levelId] && (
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
                          value={discipline.degreeName?.programName || "N/A"}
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
                          }
                        />
                        <DataRow
                          label={t("SRA_Recognized")}
                          value={
                            discipline.sraRecognitionStatus?.sraName || "N/A"
                          }
                        />
                        <DataRow
                          label={t("Affiliation_Status")}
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

  //University Details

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
            generalInfo?.institutionDetails?.aisheCertificateDocument?.fileId,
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
          label={t("Special_Status")}
          value={
            generalInfo?.classification?.specialStatus?.statusName || "N/A"
          }
        />
        <DataRow
          label={t("Nature_by_Management")}
          value={
            generalInfo?.classification?.natureByManagement?.managementName ||
            "N/A"
          }
        />
        <DataRow
          label={t("Gender_Classification")}
          value={
            generalInfo?.classification?.genderClassification?.genderName ||
            "N/A"
          }
        />
        <DataRow
          label={t("Type")}
          value={generalInfo?.classification?.type || "N/A"}
        />
        <DataRow
          label={t("Discipline")}
          value={
            generalInfo?.classification?.discipline?.disciplineName || "N/A"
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
            generalInfo?.minorityStatus?.minorityCertificateDocument?.fileId,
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

        {renderAccreditationHistory2()}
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
          mb: 2,
          p: 2,
          border: "1px dashed #BDBDBD",
          borderRadius: 2,
          backgroundColor: "#F2F5FB",
        }}
      >
        <Typography variant="h6" gutterBottom>
          {t("Off_Campus_Regional_Centres")}
        </Typography>
        {campuses.map((campus, index) => (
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
              {t("Campus")} {index + 1}
            </Typography>
            <DataRow
              label={t("Name_of_Campus")}
              value={campus.campusName || "N/A"}
            />
            <DataRow label={t("Country")} value={campus.country || "N/A"} />
            <DataRow
              label={t("State")}
              value={campus.state?.stateName || "N/A"}
            />
            <DataRow label={t("Address")} value={campus.address || "N/A"} />
            <DataRow
              label={t("UGC_Approval_Document")}
              value={formatDisplayValue(
                campus.approvalDocument?.fileId,
                "file"
              )}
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
          mb: 2,
          p: 2,
          border: "1px dashed #BDBDBD",
          borderRadius: 2,
          // bgcolor: "#f9f9f9",
          backgroundColor: "#F2F5FB",
        }}
      >
        <Typography variant="h6" gutterBottom>
          {t("SRA_Recognized_Programs")}
        </Typography>
        {sraInfo.recognizedPrograms.map((program, index) => (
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
              {t("SRA_Program")} {index + 1}
            </Typography>
            <DataRow
              label={t("SRA_Name")}
              value={program.selectedSra?.sraName || "N/A"}
            />
            <DataRow
              label={t("Recognition_Document")}
              value={formatDisplayValue(
                program.recognitionDocument?.fileId,
                "file"
              )}
            />
          </Box>
        ))}
      </Box>
    );
  };

  const renderAcademicInformation = () => {
    const academicInfo = previewData?.academicInformation;

    const sectionBoxStyle = {
      p: 2,
      mb: 2,
      border: "1px dashed #BDBDBD",
      borderRadius: 2,
      backgroundColor: "#F2F5FB",
    };
    return (
      <>
        <DataRow
          label={t("Offers_programs_recognized_by_SRA")}
          value={formatDisplayValue(
            academicInfo?.sraCompliance?.isOffersRecognizedPrograms,
            "boolean"
          )}
        />

        {renderSraPrograms()}

        <DataRow
          label={t("Has_any_recognized_Off_campus_Regional_Centre")}
          value={formatDisplayValue(
            academicInfo?.recognizedRegionalUnits?.isRecognized,
            "boolean"
          )}
        />

        {renderCampuses()}
        <Box sx={sectionBoxStyle}>
          <Box
            sx={{
              m: 2,
              p: 2,
              border: "1px dashed #BDBDBD",
              borderRadius: 2,
              backgroundColor: "#fff",
            }}
          >
            <DataRow
              label={t("Recognized_under_Section_2(f)_of_UGC_Act")}
              value={formatDisplayValue(
                academicInfo?.ugcRecognitionDetails?.section2f
                  ?.recognitionStatus,
                "selectYesNo"
              )}
            />
            <DataRow
              label={t("Section_2(f)_Document")}
              value={formatDisplayValue(
                academicInfo?.ugcRecognitionDetails?.section2f
                  ?.recognitionDocument?.fileId,
                "file"
              )}
            />
            <DataRow
              label={t("Date_of_Recognition_under_Section_2(f)")}
              value={formatDisplayValue(
                academicInfo?.ugcRecognitionDetails?.section2f
                  ?.dateOfRecognition,
                "date"
              )}
            />
          </Box>
        </Box>
        <Box sx={sectionBoxStyle}>
          <Box
            sx={{
              m: 2,
              p: 2,
              border: "1px dashed #BDBDBD",
              borderRadius: 2,
              backgroundColor: "#fff",
            }}
          >
            <DataRow
              label={t("Recognized_under_Section_12(B)_of_UGC_Act")}
              value={formatDisplayValue(
                academicInfo?.ugcRecognitionDetails?.section12b
                  ?.recognitionStatus,
                "selectYesNo"
              )}
            />
            <DataRow
              label={t("Section_12(B)_Document")}
              value={formatDisplayValue(
                academicInfo?.ugcRecognitionDetails?.section12b
                  ?.recognitionDocument?.fileId,
                "file"
              )}
            />
            <DataRow
              label={t("Date_of_Recognition_under_Section_12(B)")}
              value={formatDisplayValue(
                academicInfo?.ugcRecognitionDetails?.section12b
                  ?.dateOfRecognition,
                "date"
              )}
            />
          </Box>
        </Box>
        <Box sx={sectionBoxStyle}>
          <Box
            sx={{
              m: 2,
              p: 2,
              border: "1px dashed #BDBDBD",
              borderRadius: 2,
              backgroundColor: "#fff",
            }}
          >
            <DataRow
              label={t("Recognized_under_Section_3_of_UGC_Act")}
              value={formatDisplayValue(
                academicInfo?.ugcRecognitionDetails?.section3
                  ?.recognitionStatus,
                "selectYesNo"
              )}
            />
            <DataRow
              label={t("Section_3_Document")}
              value={formatDisplayValue(
                academicInfo?.ugcRecognitionDetails?.section3
                  ?.recognitionDocument?.fileId,
                "file"
              )}
            />
            <DataRow
              label={t("Date_of_Recognition_under_Section_3")}
              value={formatDisplayValue(
                academicInfo?.ugcRecognitionDetails?.section3
                  ?.dateOfRecognition,
                "date"
              )}
            />
          </Box>
        </Box>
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
              ?.stateMinistryName ||
            academicInfo?.parentMinistryJurisdiction?.nameOfTheMinistry
              ?.centralMinistryName ||
            "N/A"
          }
        />
        <DataRow
          label={t("Ministry_Jurisdiction_Document")}
          value={formatDisplayValue(
            academicInfo?.parentMinistryJurisdiction?.jurisdictionDocument
              ?.fileId,
            "file"
          )}
        />

        {renderProgrammes2()}
      </>
    );
  };

  const renderProgrammes2 = () => {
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
                  border: "1px dashed #BDBDBD",
                  borderRadius: 2,
                  backgroundColor: "#fff",
                }}
              >
                <Typography sx={{ fontWeight: "bold", mb: 1.5 }}>
                  {t("Programme_Entry")} {index + 1}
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

  const renderAccreditationHistory2 = () => {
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

  // const stepRenderers = {
  //   "Basic Eligibility": renderBasicEligibility,
  //   "General Details":
  //     type === "College" ? renderGeneralDetails : renderGeneralInformation,
  //   "Academic Details":
  //     type === "College" ? renderAcademicDetails : renderAcademicInformation,
  //   "Declaration & Payment": renderDeclarationPayment,
  // };

  const stepRenderers = {
    Basic_Eligibility: renderBasicEligibility,
    General_Details:
      type === "College" ? renderGeneralDetails : renderGeneralInformation,
    Acadamic_Details:
      type === "College" ? renderAcademicDetails : renderAcademicInformation,
    "Declaration Details": renderDeclarationPayment,
  };

  return (
    <Box sx={{ px: 2 }}>
      {previewData &&
        steps?.map((stepName, index) => (
          <Accordion
            key={index}
            expanded={expandedIndex === index}
            onChange={() =>
              setExpandedIndex((prev) => (prev === index ? null : index))
            }
            // sx={{
            //   backgroundColor: (theme) => ` ${theme.palette.grey.A100}`,
            //   color: (theme) => ` ${theme.palette.common.black}`,
            //   border: 0.2,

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
              {/* <Box
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                width="98%"
              > */}
              <Typography variant="h6">{t(stepName)}</Typography>
              {/* </Box> */}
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
                {stepRenderers[stepName] ? (
                  stepRenderers[stepName]()
                ) : (
                  <Typography>No content configured for this step.</Typography>
                )}
                {stepName === "General_Details" &&
                  type === "College" &&
                  renderAccreditationHistory()}
                {stepName === "Acadamic_Details" &&
                  type === "College" &&
                  renderProgrammes()}
              </Box>
            </AccordionDetails>
          </Accordion>
        ))}
    </Box>
  );
};

export default DynamicStepsUI;
