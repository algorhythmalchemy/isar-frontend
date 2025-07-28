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

const steps = [
  "Basic Eligibility",
  "General Details",
  "Academic Details",
  "Declaration & Payment",
];

const DynamicStepsUI = ({ previewData, type }) => {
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
          console.log("mediaId", mediaId);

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
        <Box>
          {isPreviewing && <NaaCLoader />}
          <Button
            variant="outlined"
            size="small"
            endIcon={<OpenInNewIcon />}
            onClick={handlePreview}
            loading={isPreviewing}
          >
            View File
          </Button>
        </Box>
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
        label="Document for Establishment of Institution"
        value={formatDisplayValue(
          previewData &&
            previewData?.basicEligibility?.establishmentInfo
              ?.establishmentDocument?.fileId,
          "file"
        )}
      />
      <DataRow
        label="Month and Year of Establishment"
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

  // College Details
  const renderGeneralDetails = () => (
    <>
      <DataRow
        label="Name of the College"
        value={
          (previewData &&
            previewData?.generalInformation?.institutionDetails?.name) ||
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
            previewData?.generalInformation?.institutionDetails
              ?.aisheCertificateDocument?.fileId,
          "file"
        )}
      />
      <DataRow
        label="Address Line 1"
        value={
          (previewData &&
            previewData?.generalInformation?.institutionDetails
              ?.addressLine1) ||
          "N/A"
        }
      />
      <DataRow
        label="Address Line 2"
        value={
          (previewData &&
            previewData?.generalInformation?.institutionDetails
              ?.addressLine2) ||
          "N/A"
        }
      />
      <DataRow
        label="State"
        value={
          (previewData &&
            previewData?.generalInformation?.institutionDetails?.state
              ?.stateCode) ||
          "N/A"
        }
      />
      <DataRow
        label="District"
        value={
          (previewData &&
            previewData?.generalInformation?.institutionDetails?.district
              ?.districtName) ||
          "N/A"
        }
      />
      <DataRow
        label="City"
        value={
          (previewData &&
            previewData?.generalInformation?.institutionDetails?.townOrCity) ||
          "N/A"
        }
      />
      <DataRow
        label="Pincode"
        value={
          (previewData &&
            previewData?.generalInformation?.institutionDetails?.pincode) ||
          "N/A"
        }
      />
      <DataRow
        label="Location"
        value={
          (previewData &&
            previewData?.generalInformation?.institutionDetails
              ?.locationType) ||
          "N/A"
        }
      />
      <DataRow
        label="Website"
        value={
          (previewData &&
            previewData?.generalInformation?.institutionDetails?.websiteUrl) ||
          "N/A"
        }
      />
      <DataRow
        label="Head of Institution Name"
        value={
          (previewData &&
            previewData?.generalInformation?.communicationDetails
              ?.headOfInstitution) ||
          "N/A"
        }
      />
      <DataRow
        label="Designation"
        value={
          (previewData &&
            previewData?.generalInformation?.communicationDetails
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
            previewData?.generalInformation?.communicationDetails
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
            previewData?.generalInformation?.communicationDetails
              ?.alternateEmailId) ||
          "N/A"
        }
      />
      <DataRow
        label="Name of the IQAC Director"
        value={
          (previewData &&
            previewData?.generalInformation?.qualityAssuranceDetails
              ?.iqacDirectorName) ||
          "N/A"
        }
      />
      <DataRow
        label="Designation"
        value={
          (previewData &&
            previewData?.generalInformation?.qualityAssuranceDetails
              ?.directorDesignation) ||
          "N/A"
        }
      />
      <DataRow
        label="Mobile Number"
        value={
          (previewData &&
            previewData?.generalInformation?.qualityAssuranceDetails
              ?.primaryMobileNumber) ||
          "N/A"
        }
      />
      <DataRow
        label="Alternate Number"
        value={
          (previewData &&
            previewData?.generalInformation?.qualityAssuranceDetails
              ?.alternateMobileNumber) ||
          "N/A"
        }
      />
      <DataRow
        label="Official e-mail"
        value={
          (previewData &&
            previewData?.generalInformation?.qualityAssuranceDetails
              ?.officialEmailId) ||
          "N/A"
        }
      />
      <DataRow
        label="Alternate e-mail"
        value={
          (previewData &&
            previewData?.generalInformation?.qualityAssuranceDetails
              ?.alternateEmailId) ||
          "N/A"
        }
      />
      <DataRow
        label="Nature of College (Gender)"
        value={
          (previewData &&
            previewData?.generalInformation?.classificationForClg
              ?.genderClassification?.genderCategory) ||
          "N/A"
        }
      />
      <DataRow
        label="Nature of College (Management)"
        value={
          (previewData &&
            previewData?.generalInformation?.classificationForClg
              ?.natureByManagement?.ownership) ||
          "N/A"
        }
      />
      <DataRow
        label="Private Category"
        value={
          (previewData &&
            previewData?.generalInformation?.classificationForClg
              ?.natureByManagement?.privateCategory?.managementTypeName) ||
          "N/A"
        }
      />
      <DataRow
        label="Is it a Minority Institution?"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformation?.minorityStatus
              ?.minorityInstitution,
          "boolean"
        )}
      />
      <DataRow
        label="Minority Status Certificate"
        value={formatDisplayValue(
          previewData &&
            previewData?.generalInformation?.minorityStatus
              ?.minorityCertificateDocument?.fileId,
          "file"
        )}
      />
      <DataRow
        label="Male Students"
        value={previewData.generalInformation?.studentEnrollment?.male ?? "N/A"}
      />
      <DataRow
        label="Female Students"
        value={
          previewData.generalInformation?.studentEnrollment?.female ?? "N/A"
        }
      />
      <DataRow
        label="Transgender Students"
        value={
          previewData.generalInformation?.studentEnrollment?.transgender ??
          "N/A"
        }
      />
      <DataRow
        label="Total Students"
        value={
          previewData.generalInformation?.studentEnrollment?.total ?? "N/A"
        }
      />
      <DataRow
        label="Previously Accredited by NAAC?"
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
      <Box sx={{ mt: 2, p: 2, border: "1px solid #ccc", borderRadius: 1 }}>
        <Typography variant="h6" gutterBottom>
          Accreditation History
        </Typography>
        {previewData &&
          previewData?.generalInformation.previousAccreditation.accreditationRecords?.map(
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
            previewData?.academicInformation?.collegeAffiliationDetails
              ?.collegeType) ||
          "N/A"
        }
      />
      <DataRow
        label="University Affiliation Document"
        value={formatDisplayValue(
          previewData?.academicInformation?.collegeAffiliationDetails
            ?.universityAffiliationDocumentId?.fileId,
          "file"
        )}
      />
      <>
        <DataRow
          label="Offers programs recognized by SRA?"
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
                border: "1px solid #ccc",
                borderRadius: 2,
                bgcolor: "#f9f9f9",
              }}
            >
              <Typography variant="h6" gutterBottom>
                SRA Recognitions
              </Typography>
              {previewData?.academicInformation.sraCompliance.recognizedPrograms?.map(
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
            previewData?.academicInformation?.collegeAffiliationDetails
              ?.collegeDiscipline?.disciplineName) ||
          "N/A"
        }
      />
      <DataRow
        label="Recognized under Section 2(f) of UGC Act"
        value={
          (previewData &&
            previewData?.academicInformation?.ugcRecognitionDetails?.section2f
              ?.recognitionStatus) ||
          "N/A"
        }
      />
      <DataRow
        label="Section 2(f) Document"
        value={formatDisplayValue(
          previewData &&
            previewData?.academicInformation?.ugcRecognitionDetails?.section2f
              ?.recognitionDocument?.fileId,
          "file"
        )}
      />
      <DataRow
        label="Date of Recognition under Section 2(f)"
        value={formatDisplayValue(
          previewData &&
            previewData?.academicInformation?.ugcRecognitionDetails?.section2f
              ?.dateOfRecognition,
          "date"
        )}
      />
      <DataRow
        label="Recognized under Section 12(B) of UGC Act"
        value={
          (previewData &&
            previewData?.academicInformation?.ugcRecognitionDetails?.section12b
              ?.recognitionStatus) ||
          "N/A"
        }
      />
      <DataRow
        label="Section 12(B) Document"
        value={formatDisplayValue(
          previewData &&
            previewData?.academicInformation?.ugcRecognitionDetails?.section12b
              ?.recognitionDocument?.fileId,
          "file"
        )}
      />
      <DataRow
        label="Date of Recognition under Section 12(B)"
        value={formatDisplayValue(
          previewData &&
            previewData?.academicInformation?.ugcRecognitionDetails?.section12b
              ?.dateOfRecognition,
          "date"
        )}
      />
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

  //University Details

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

  const stepRenderers = {
    "Basic Eligibility": renderBasicEligibility,
    "General Details":
      type === "College" ? renderGeneralDetails : renderGeneralInformation,
    "Academic Details":
      type === "College" ? renderAcademicDetails : renderAcademicInformation,
    "Declaration & Payment": renderDeclarationPayment,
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
            sx={{
              backgroundColor: (theme) => ` ${theme.palette.grey.A100}`,
              color: (theme) => ` ${theme.palette.common.black}`,
              border: 0.2,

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

            <AccordionDetails>
              {stepRenderers[stepName] ? (
                stepRenderers[stepName]()
              ) : (
                <Typography>No content configured for this step.</Typography>
              )}
              {stepName === "General Details" &&
                type === "College" &&
                renderAccreditationHistory()}
              {stepName === "Academic Details" &&
                type === "College" &&
                renderProgrammes()}
            </AccordionDetails>
          </Accordion>
        ))}
    </Box>
  );
};

export default DynamicStepsUI;
