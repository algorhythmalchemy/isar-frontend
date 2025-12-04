import React, { useEffect } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";

import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

import { useDispatch } from "react-redux";
import { getIn, useField, useFormikContext } from "formik";
import { useTranslation } from "react-i18next";

import AutoFieldText from "@/components/InputFields/AutoFieldText";
import FacilitiesTable from "@/components/InputFields/FacilitiesTable";
import FacilitiesTable2 from "@/components/InputFields/FacilitiesTable2";
import FinancialYearField from "@/components/InputFields/FincialYearField";
import HelpTooltip from "@/components/InputFields/HelpTool";
import InputTextField from "@/components/InputFields/InputTextField";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import OpdLpdTable from "@/components/InputFields/OpdLpdTable";
import SupportingDocument from "@/components/InputFields/SuportingDocument";
import YesNoField from "@/components/InputFields/YesNoField";

import { getInfrastructure } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";

import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

const table1 = [
  {
    id: 1,
    label:
      "Teaching Laboratories / Clinical skill Laboratories/ Teaching Hospital/Diagnostic Laboratory",
  },
  {
    id: 2,
    label: "Simulation Centre",
  },
  {
    id: 3,
    label:
      "Infrastructure for community-based learning (Rural, Urban and Satellite Health Centre)",
  },
  { id: 4, label: "Research labs" },
  { id: 5, label: "Smart classrooms" },
  { id: 6, label: "Hostel", detailsHint: "Capacity: (Number Max. 3 digits)" },
  { id: 7, label: "Canteen", detailsHint: "Facilities: (Max.250 characters)" },
  { id: 8, label: "Sports facilities" },
  { id: 9, label: "Playgrounds" },
  { id: 10, label: "Separate, clean washrooms for girls & boys" },
  { id: 11, label: "Potable drinking water facilities", type: "radio" },
  { id: 12, label: "Ladies Common Room" },
];

const table2 = [
  { id: 13, label: "Language lab", maxDigits: 2 },
  { id: 14, label: "Herbal Garden", maxDigits: 2 },
  { id: 15, label: "Animal House / Holding facility", maxDigits: 2 },
  {
    id: 16,
    label: "Auditoriums",
    maxDigits: 1,
    detailsHint: "Total area (in sq. m):",
  },
  {
    id: 17,
    label: "Gymnasium",
    maxDigits: 1,
    detailsHint: "Total area (in sq. m):",
  },
  {
    id: 18,
    label: "Seminar halls",
    maxDigits: 1,
    detailsHint: "Total area (in sq. m):",
  },
  {
    id: 19,
    label: "Health and wellness center",
    maxDigits: 1,
    detailsHint: "Facilities: (Max.250 characters)",
  },
  {
    id: 20,
    label: "Guest House",
    maxDigits: 1,
    detailsHint: "Number of rooms:",
  },
  {
    id: 21,
    label: "Transportation facilities",
    maxDigits: 2,
    detailsHint: "Max.250 characters",
  },
  {
    id: 22,
    label: "Museum",
    maxDigits: 1,
    detailsHint: "Total area (in sq. m):",
  },
  {
    id: 23,
    label:
      "Artifacts (classification in terms of academic/non‑curriculum/Area)",
    maxDigits: 1,
    detailsHint: "Max.250 characters",
  },
];

const InfrastructureHSU = ({
  setCountValue,
  disabled,
  QuestionData,
  SubmitForm,
  Ref,
  FieldId,
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue, touched, errors } = useFormikContext();

  // const [form3InfrastructureType, errorForm3InfrastructureType] = useField(
  //   "form3InfrastructureType"
  // );

  const [form3Infrastructure1, ErrorForm3Infrastructure1] = useField(
    "form3Infrastructure1"
  );
  const [form3InfrastructureAuxilliary, errorform3InfrastructureAuxilliary] =
    useField("form3InfrastructureAuxilliary");

  const [form3Infrastructure2, errorForm3Infrastructure2] = useField(
    "form3Infrastructure2"
  );
  const [form3Infrastructure22, errorForm3Infrastructure22] = useField(
    "form3Infrastructure22"
  );
  const [form3Infrastructure21, errorForm3Infrastructure21] = useField(
    "form3Infrastructure21"
  );
  const [form3Infrastructure2Doc, errorForm3Infrastructure2Doc] = useField(
    "form3Infrastructure2Doc"
  );
  const [form3Infrastructure3, errorForm3Infrastructure3] = useField(
    "form3Infrastructure3"
  );
  const [form3Infrastructure3Other, errorForm3Infrastructure3Other] = useField(
    "form3Infrastructure3Other"
  );

  const [form3Infrastructure4, errorForm3Infrastructure4] = useField(
    "form3Infrastructure4"
  );
  const [form3Infrastructure41, errorForm3Infrastructure41] = useField(
    "form3Infrastructure41"
  );
  const [form3Infrastructure42, errorForm3Infrastructure42] = useField(
    "form3Infrastructure42"
  );
  const [form3Infrastructure4Doc, errorForm3Infrastructure4Doc] = useField(
    "form3Infrastructure4Doc"
  );

  const [form3Infrastructure43, errorForm3Infrastructure43] = useField(
    "form3Infrastructure43"
  );
  const [form3Infrastructure43Doc, errorForm3Infrastructure43Doc] = useField(
    "form3Infrastructure43Doc"
  );

  const [form3Infrastructure5, errorForm3Infrastructure5] = useField(
    "form3Infrastructure5"
  );

  const [form3Infrastructures6, errorForm3Infrastructures6] = useField(
    "form3Infrastructures6"
  );
  const [form3Infrastructures6Other, errorForm3Infrastructures6Other] =
    useField("form3Infrastructures6Other");

  const [form3InfrastructuresCM1, errorForm3InfrastructuresCM1] = useField(
    "form3InfrastructuresCM1"
  );
  const [form3InfrastructuresCM2, errorForm3InfrastructuresCM2] = useField(
    "form3InfrastructuresCM2"
  );
  const [form3InfrastructuresCM3, errorForm3InfrastructuresCM3] = useField(
    "form3InfrastructuresCM3"
  );
  const [form3InfrastructuresCM4, errorForm3InfrastructuresCM4] = useField(
    "form3InfrastructuresCM4"
  );
  const [form3InfrastructuresCM5, errorForm3InfrastructuresCM5] = useField(
    "form3InfrastructuresCM5"
  );

  const handleAdd = (fieldName, Id) => {
    const currentData = values[fieldName] || [];
    const updatedData = [
      ...currentData,
      { purpose: "", fileId: "", questionId: Id },
    ];
    setFieldValue(fieldName, updatedData);
  };

  const handleRemove = (fieldName, idx) => {
    const currentData = values[fieldName] || [];

    if (Array.isArray(currentData) && idx >= 0 && idx < currentData.length) {
      const updated = [...currentData];
      updated.splice(idx, 1); // remove item at index
      setFieldValue(fieldName, updated);
    }
  };

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchInfrastructure();
    }
  }, [InstId, FieldId]);

  const fetchInfrastructure = async () => {
    try {
      const res = await getInfrastructure(
        InstId,
        API_VARIANT_TYPE?.HS_UNIVERSITY
      );

      if (res) {
        setCountValue(6);

        const essentials = res?.physicalInfrastructure?.facilities
          .filter((item) => item.facilityType === "ESSENTIAL")
          .map((item, idx) => {
            // now `idx` is the index *within* the filtered list
            if (idx == 3 || idx == 4) {
              return {
                number: item.details?.capacity,
                details: item.details?.facilitiesDescription,
                supportingDocuments: item.supportingDocuments[0],
              };
            } else if (idx == 10) {
              return {
                number: item.booleanValue?.isAvailable.toString(),
                details: item.booleanValue?.details,
                supportingDocuments: item.supportingDocuments[0],
              };
            } else {
              return {
                number: item.details?.text,
                details: item.details?.facilitiesDescription,
                supportingDocuments: item.supportingDocuments[0],
              };
            }
          });

        const auxiliaries = res?.physicalInfrastructure?.facilities
          .filter((item) => item.facilityType === "AUXILIARY")
          .map((item, idx) => {
            // you can consolidate the multiple `index === ...` checks here too
            const useCapacity = idx >= 3 && idx <= 8;
            return {
              number: useCapacity ? item.details?.capacity : item.details?.text,
              details: item.details?.facilitiesDescription,
              supportingDocuments: item.supportingDocuments[0],
            };
          });

        setFieldValue("form3Infrastructure1", essentials);
        setFieldValue("form3InfrastructureAuxilliary", auxiliaries);

        setFieldValue("form3Infrastructure22", [
          res?.learningResources?.expenditureOnBooks ?? {
            year1: "",
            year2: "",
            year3: "",
          },
        ]);
        setFieldValue("form3Infrastructure21", [
          res?.learningResources?.totalExpenditureExcludingSalary ?? {
            year1: "",
            year2: "",
            year3: "",
          },
        ]);

        // setFieldValue(
        //   "form3Infrastructure2",
        //   res?.learningResources?.percentageOfExpenditure
        // );

        setFieldValue(
          "form3Infrastructure2Doc",
          res?.learningResources?.supportingDocuments || [
            {
              purpose: "",
              fileId: "",
              questionId: "3.2",
              previewUrl: "",
            },
          ]
        );

        setFieldValue(
          "form3InfrastructuresCM2",
          res?.learningResources?.clinicalMaterials?.outpatients || ""
        );

        setFieldValue("form3InfrastructuresCM3", [
          res?.learningResources?.clinicalMaterials?.opdAttendance,
          res?.learningResources?.clinicalMaterials?.casualtyAttendance,
          res?.learningResources?.clinicalMaterials?.admissions,
          res?.learningResources?.clinicalMaterials?.discharges,
          res?.learningResources?.clinicalMaterials?.bedOccupancy,
          res?.learningResources?.clinicalMaterials?.medicoLegalCases,
          res?.learningResources?.clinicalMaterials?.births,
          res?.learningResources?.clinicalMaterials?.deaths,
          res?.learningResources?.clinicalMaterials?.majorSurgicalOperations,
          res?.learningResources?.clinicalMaterials?.minorSurgicalOperations,
          res?.learningResources?.clinicalMaterials?.normalDeliveries,
          res?.learningResources?.clinicalMaterials?.caesarianSections,
        ]);

        setFieldValue("form3InfrastructuresCM4", [
          res?.learningResources?.clinicalMaterials?.radiologicalInvestigations
            ?.xray,
          res?.learningResources?.clinicalMaterials?.radiologicalInvestigations
            ?.ultrasonography,
          res?.learningResources?.clinicalMaterials?.radiologicalInvestigations
            ?.contrastXrays,
          res?.learningResources?.clinicalMaterials?.radiologicalInvestigations
            ?.ctScans,
          res?.learningResources?.clinicalMaterials?.radiologicalInvestigations
            ?.mri,
          res?.learningResources?.clinicalMaterials?.radiologicalInvestigations
            ?.angiography,
        ]);

        setFieldValue("form3InfrastructuresCM5", [
          res?.learningResources?.clinicalMaterials?.laboratoryInvestigations
            ?.biochemistry,
          res?.learningResources?.clinicalMaterials?.laboratoryInvestigations
            ?.microbiology,
          res?.learningResources?.clinicalMaterials?.laboratoryInvestigations
            ?.serology,
          res?.learningResources?.clinicalMaterials?.laboratoryInvestigations
            ?.virology,
          res?.learningResources?.clinicalMaterials?.laboratoryInvestigations
            ?.hematology,
          res?.learningResources?.clinicalMaterials?.laboratoryInvestigations
            ?.clinicalPathology,
          res?.learningResources?.clinicalMaterials?.laboratoryInvestigations
            ?.histopathology,
          res?.learningResources?.clinicalMaterials?.laboratoryInvestigations
            ?.immunohistoChemistry,
          res?.learningResources?.clinicalMaterials?.laboratoryInvestigations
            ?.cytopathology,
        ]);

        setFieldValue(
          "form3Infrastructure3",
          res?.researchResources?.supportingDocuments.map((item) => ({
            optionId: item?.optionId,
            documents: item,
          }))
        );
        setFieldValue(
          "form3Infrastructure3Other",
          res?.researchResources?.otherResourceDetails
        );

        // setFieldValue(
        //   "form3Infrastructure41",
        //   res?.itInfrastructure?.studentComputerRatio
        // );

        setFieldValue(
          "form3Infrastructure4",
          res?.itInfrastructure?.totalBandwidthMbps
        );
        setFieldValue(
          "form3Infrastructure42",
          res?.itInfrastructure?.desktopsLaptopsForStudentsCount
        );
        setFieldValue(
          "form3Infrastructure4Doc",
          res?.itInfrastructure?.supportingDocuments || [
            {
              purpose: "",
              fileId: "",
              questionId: "3.4",
              previewUrl: "",
            },
          ]
        );

        setFieldValue(
          "form3Infrastructure43",
          res?.itInfrastructure?.hasTelemedicineFacility.toString()
        );
        // setFieldValue(
        //   "form3Infrastructure43Doc",
        //   res?.itInfrastructure?.telemedicineFacility?.supportingDocuments[0]
        // );

        setFieldValue(
          "form3Infrastructure5",
          res?.divyangjanFriendlyFacilities?.supportingDocuments.map(
            (item) => ({
              optionId: item?.optionId,
              documents: item,
            })
          )
        );
        setFieldValue(
          "form3Infrastructures6",
          res?.innovationResources?.supportingDocuments.map((item) => ({
            optionId: item?.optionId,
            documents: item,
          }))
        );
        setFieldValue(
          "form3Infrastructures6Other",
          res?.innovationResources?.otherResourcesdetails
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Grid container direction="column" spacing={3}>
      {/* 3.1 Physical Infrastructure */}
      <Grid size={{ xs: 12 }}>
        <Card
          id="3.1"
          key={"3.1"}
          ref={Ref}
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography variant="h6">
                {t("3.1 Physical Infrastructure")}
              </Typography>
            </Box>

            <Typography variant="body1" sx={{ mb: 2 }}>
              {t(
                "3.1.1 The physical infrastructure facilities available in the institution includes (as per the requirements stipulated by the statutory authorities)"
              )}
            </Typography>

            {/* Essential Facilities Table */}
            <Typography
              variant="subtitle1"
              sx={{ mt: 3, mb: 1, fontWeight: "bold" }}
            >
              {t("Essential Facilities")}
            </Typography>
            <FacilitiesTable
              disabled={
                disabled ||
                QuestionData?.["3.1"]?.review2?.reviewer2Decision != "rejected"
              }
              name={form3Infrastructure1.name}
              value={form3Infrastructure1.value}
              FACILITIES={table1}
            />
            {getIn(touched, "form3Infrastructure1") &&
              typeof getIn(errors, "form3Infrastructure1") === "string" && (
                <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                  {getIn(errors, "form3Infrastructure1")}
                </Typography>
              )}

            {/* Auxiliary Facilities Table */}
            <Typography
              variant="subtitle1"
              sx={{ mt: 4, mb: 1, fontWeight: "bold" }}
            >
              {t("Auxiliary Facilities")}
            </Typography>
            <FacilitiesTable2
              disabled={
                disabled ||
                QuestionData?.["3.1"]?.review2?.reviewer2Decision != "rejected"
              }
              name={form3InfrastructureAuxilliary.name}
              value={form3InfrastructureAuxilliary.value}
              FACILITIES={table2}
            />
            {getIn(touched, "form3InfrastructureAuxilliary") &&
              typeof getIn(errors, "form3InfrastructureAuxilliary") ===
                "string" && (
                <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                  {getIn(errors, "form3InfrastructureAuxilliary")}
                </Typography>
              )}
          </CardContent>
          {QuestionData?.["3.1"]?.review2?.reviewer2Decision == "rejected" &&
            !disabled && (
              <CommonClarificationField
                SubmitForm={SubmitForm}
                FormName={`3.questions[3.1]clarification.heiResponse`}
                ClarificationMessage={
                  QuestionData?.["3.1"]?.review2?.reviewer2Message
                }
                groupId="a"
                sectionId="3"
                questionId="3.1"
              />
            )}
          {QuestionData?.["3.1"]?.review2?.reviewer2Decision === "rejected" &&
            disabled && (
              <CommonCalrificationReplay
                message={QuestionData?.["3.1"]?.review2?.reviewer2Message}
                reply={QuestionData?.["3.1"]?.clarification?.heiResponse}
              />
            )}
        </Card>
      </Grid>

      {/* 3.2 Learning Resources */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3 }}
          id="3.2"
          key={"3.2"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("3.2 Learning Resources")}
              </Typography>
              <HelpTooltip
                title={t(
                  "Expenditure on purchase of Newspapers and Magazines to be excluded"
                )}
              />
            </Box>

            <Grid container spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "3.2.1 Percentage of expenditure on purchase/subscription of books, e-books and digital resources during last three years (INR in lakhs)"
                  )}
                </Typography>
                <AutoFieldText
                  name={form3Infrastructure2.name}
                  value={form3Infrastructure2.value}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "3.2.1.1 Expenditure on purchase/subscription of books, e-books and digital resources year-wise during last three years (INR in Lakhs)"
                  )}
                </Typography>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["3.2"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form3Infrastructure22.name}
                  value={form3Infrastructure22.value}
                  option={[
                    "Expenditure on purchase/subscription of books, e-books and digital resources (INR in Lakhs)",
                  ]}
                  label={t("Financial Year")}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "3.2.1.2 Total Revenue Expenditure excluding salary year-wise during the last three years (INR in Lakhs)"
                  )}
                </Typography>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["3.2"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form3Infrastructure21.name}
                  value={form3Infrastructure21.value}
                  option={[
                    "Total revenue expenditure excluding salary (INR in Lakhs)",
                  ]}
                  label={t("Financial Year")}
                  InputMode="decimal"
                  Pattern="[0-9]*[.,]?[0-9]*"
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "Audited income and expenditure statement of the institution to be signed by CA/ competent authority highlighting relevant expenditure claimed for purchase of books e-books /subscription and digital resources",
                          "Invoices of the purchases/subscriptions",
                          "Duly certified extract of expenditure in the prescribed format (Refer Annexure III)",
                          "Library advisory committee report for assessment period",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form3Infrastructure2Doc.value.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                      position: "relative",
                    }}
                  >
                    <SupportingDocument
                      disabled={
                        disabled ||
                        QuestionData?.["3.2"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"3.2"}
                      nameFile={`form3Infrastructure2Doc[${idx}].fileId`}
                      namepreviewUrl={`form3Infrastructure2Doc[${idx}].previewUrl`}
                      namePurpose={`form3Infrastructure2Doc[${idx}].purpose`}
                      value={item.fileItem}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                      onChange={(file) => {
                        const updated = form3Infrastructure2Doc.value.map(
                          (d, i) => (i === idx ? { ...d, fileItem: file } : d)
                        );
                        dispatch(
                          saveHSUniversityStep({
                            form3Infrastructure2Doc: updated,
                          })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form3Infrastructure2Doc.value.map(
                          (d, i) =>
                            i === idx ? { ...d, discription: desc } : d
                        );
                        dispatch(
                          saveHSUniversityStep({
                            form3Infrastructure2Doc: updated,
                          })
                        );
                      }}
                    />

                    {form3Infrastructure2Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["3.2"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() =>
                          handleRemove("form3Infrastructure2Doc", idx)
                        }
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form3Infrastructure2Doc.value.length - 1 &&
                      form3Infrastructure2Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["3.2"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form3Infrastructure2Doc", "3.2")
                          }
                          sx={{ color: "#162F6A", ml: 1 }}
                          aria-label="Add another document"
                        >
                          <AddIcon fontSize="small" />
                        </IconButton>
                      )}
                  </Box>
                ))}
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography variant="h6" gutterBottom>
                  {t("Clinical Materials")}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "3.2.2 Average number of patients per year treated as outpatients and inpatients in the teaching hospital for the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form3InfrastructuresCM1.name}
                    value={form3InfrastructuresCM1.value}
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "3.2.2.1 Number of patients treated as outpatients in the teaching hospital year-wise during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["3.2"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form3InfrastructuresCM2.name}
                    value={form3InfrastructuresCM2.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "3.2.2.2 Number of patients treated as inpatients in the teaching hospital year-wise during the last three years"
                  )}
                </Typography>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["3.2"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form3InfrastructuresCM3.name}
                  value={form3InfrastructuresCM3.value}
                  option={[
                    "O.P.D. attendance",
                    "Casualty attendance",
                    "No. of admissions",
                    "No. of discharges",
                    "Bed occupancy% ",
                    "No. of Medico-legal cases",
                    "No. of Births",
                    "No. of Deaths",
                    "Operative Work",
                    "No. of major surgical operations",
                    "No. of minor/day-care surgical procedures",
                    "No. of normal deliveries",
                    "No. of caesarian sections",
                  ]}
                  label={t("Item")}
                  InputMode="decimal"
                  Pattern="[0-9]*[.,]?[0-9]*"
                />
                <OpdLpdTable
                  disabled={
                    disabled ||
                    QuestionData?.["3.2"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  label="Radiological Investigations (No. of cases)"
                  option={[
                    "X-ray ",
                    "Ultrasonography",
                    "Contrast X-rays",
                    "C.T. Scans",
                    "MRI",
                    "Angiography",
                  ]}
                  name={form3InfrastructuresCM4.name}
                  value={form3InfrastructuresCM4.value}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom mt={4}>
                  {t(
                    "3.2.3 Average number of investigations in the teaching hospital for the last three years"
                  )}
                </Typography>
                <OpdLpdTable
                  disabled={
                    disabled ||
                    QuestionData?.["3.2"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  label="Laboratory Investigations  (No. of cases)"
                  option={[
                    "Biochemistry",
                    "Microbiology",
                    "Serology",
                    "Virology",
                    "Hematology",
                    "Clinical pathology / Lab medicine",
                    "Histopathology",
                    "Immunohisto chemistry",
                    "Cytopathology",
                  ]}
                  name={form3InfrastructuresCM5.name}
                  value={form3InfrastructuresCM5.value}
                />
              </Grid>
            </Grid>
            {QuestionData?.["3.2"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`3.questions[3.2]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["3.2"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="3"
                  questionId="3.2"
                />
              )}

            {QuestionData?.["3.2"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["3.2"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["3.2"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 3.3 Research Resources */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3 }}
          id="3.3"
          key={"3.3"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("3.3 Research Resources")}
              </Typography>
            </Box>
            <Typography sx={{ mb: 1 }}>
              {t(
                "3.3.1 Research resources available at the institution during the last three years"
              )}
            </Typography>
            <MultiSelectCheckboxField
              disabled={
                disabled ||
                QuestionData?.["3.3"]?.review2?.reviewer2Decision != "rejected"
              }
              QuestionId="3.3"
              name="form3Infrastructure3"
              value={form3Infrastructure3.value}
              otherDetailsName="form3Infrastructure3Other"
              options={[
                t("e – journals / consortia membership/subscription"),
                t("Membership/subscription of e – Shodh Sindhu"),
                t("Discipline-specific Databases"),
                t("Plagiarism Check software"),
                t("Licensed statistical software"),
                t("Discipline-specific simulation software"),
                t("Any other to be specified"),
                t("None of the above"),
              ]}
            />
            {QuestionData?.["3.3"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`3.questions[3.3]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["3.3"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="3"
                  questionId="3.3"
                />
              )}

            {QuestionData?.["3.3"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["3.3"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["3.3"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 3.4 IT Infrastructure */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3 }}
          id="3.4"
          key={"3.4"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">{t("3.4 IT Infrastructure")}</Typography>
              <HelpTooltip title="Computers/laptops provided to HEI through government/ corporate scheme for student usage to be considered" />
            </Box>

            <Typography sx={{ mt: 1 }}>
              {t(
                "The IT infrastructure facilities available in the institution viz"
              )}
            </Typography>

            <Grid container direction={"column"} spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography>
                  {t(
                    "3.4.1 Total available bandwidth of internet connection in the Institution (in MBPS) for the latest completed academic year"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["3.4"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form3Infrastructure4.name}
                    value={form3Infrastructure4.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mt: 2 }}>
                  {t(
                    "3.4.2 Student-Computer ratio for the latest completed academic year"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form3Infrastructure41.name}
                    value={form3Infrastructure41.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography>
                  {t(
                    "3.4.2.1 Number of desktops/laptops available for student’s usage"
                  )}
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(
                    errorForm3Infrastructure42.touched &&
                      errorForm3Infrastructure42.error
                  )}
                >
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["3.4"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form3Infrastructure42.name}
                    value={form3Infrastructure42.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "Bills with GST numbers of the latest completed academic year highlighting internet connection plan, speed and bandwidth",
                          "Purchase bills with GST numbers of the purchases/Stock registers accounting for the number of computers claimed",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form3Infrastructure4Doc.value.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                      position: "relative",
                    }}
                  >
                    <SupportingDocument
                      disabled={
                        disabled ||
                        QuestionData?.["3.4"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"3.4"}
                      nameFile={`form3Infrastructure4Doc[${idx}].fileId`}
                      namepreviewUrl={`form3Infrastructure4Doc[${idx}].previewUrl`}
                      namePurpose={`form3Infrastructure4Doc[${idx}].purpose`}
                      value={item.fileItem}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                      onChange={(file) => {
                        const updated = form3Infrastructure4Doc.value.map(
                          (d, i) => (i === idx ? { ...d, fileItem: file } : d)
                        );
                        dispatch(
                          saveHSUniversityStep({
                            form3Infrastructure4Doc: updated,
                          })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form3Infrastructure4Doc.value.map(
                          (d, i) =>
                            i === idx ? { ...d, discription: desc } : d
                        );
                        dispatch(
                          saveHSUniversityStep({
                            form3Infrastructure4Doc: updated,
                          })
                        );
                      }}
                    />

                    {form3Infrastructure4Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["3.4"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() =>
                          handleRemove("form3Infrastructure4Doc", idx)
                        }
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form3Infrastructure4Doc.value.length - 1 &&
                      form3Infrastructure4Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["3.4"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form3Infrastructure4Doc", "3.4")
                          }
                          sx={{ color: "#162F6A", ml: 1 }}
                          aria-label="Add another document"
                        >
                          <AddIcon fontSize="small" />
                        </IconButton>
                      )}
                  </Box>
                ))}
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
                  {t("3.4.3 Institution has the telemedicine facility")}
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(
                    errorForm3Infrastructure43.touched &&
                      errorForm3Infrastructure43.error
                  )}
                >
                  <YesNoField
                    disabled={
                      disabled ||
                      QuestionData?.["3.4"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form3Infrastructure43.name}
                    value={form3Infrastructure43.value}
                  />
                  {errorForm3Infrastructure43.touched &&
                    errorForm3Infrastructure43.error && (
                      <FormHelperText>
                        {errorForm3Infrastructure43.error}
                      </FormHelperText>
                    )}
                </FormControl>
                {/* {form3Infrastructure43?.value?.toString() == "true" && (
                  <Box>
                    <Box sx={{ display: "flex", mt: 2 }}>
                      <Typography>{t("Supporting Document")}</Typography>
                      <HelpTooltip
                        title={t(
                          "Approved Minutes of BoS/Academic Council / Senate meetings, highlighting the articulation of the POs, COs and PEOs / PSOs"
                        )}
                      />
                    </Box>
                    <SupportingDocument
                      QuestionId={"3.4.3"}
                      namePurpose={`${form3Infrastructure43Doc.name}.purpose`}
                      nameFile={`${form3Infrastructure43Doc.name}.fileId`}
                      namepreviewUrl={`${form3Infrastructure43Doc.name}.previewUrl`}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      fullWidth
                      title="Choose a file"
                      placeholder="Choose a file"
                    />
                  </Box>
                )} */}
              </Grid>
            </Grid>
            {QuestionData?.["3.4"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`3.questions[3.4]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["3.4"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="3"
                  questionId="3.4"
                />
              )}

            {QuestionData?.["3.4"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["3.4"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["3.4"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 3.5 Divyangjan-friendly Facilities */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3 }}
          id="3.5"
          key={"3.5"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("3.5 Divyangjan-friendly Facilities")}
              </Typography>
            </Box>
            <Typography sx={{ mb: 1 }}>
              {t(
                "3.5.1 The institution has Divyangjan-friendly, barrier-free environment facilities like"
              )}
            </Typography>
            <MultiSelectCheckboxField
              disabled={
                disabled ||
                QuestionData?.["3.5"]?.review2?.reviewer2Decision != "rejected"
              }
              QuestionId="3.5"
              name="form3Infrastructure5"
              value={form3Infrastructure5.value}
              options={[
                t(
                  "Built environment with ramps/lifts and other facilities for easy access to classrooms."
                ),
                t("Divyangjan-friendly washrooms"),
                t(
                  "Signage including tactile path, lights, display boards and sign posts"
                ),
                t(
                  "Assistive technology and facilities for Divyangjan- accessible website, screen-reading software, mechanized equipment"
                ),
                t(
                  "Provision for enquiry and information: Human assistance, reader, scribe, soft copies of reading material."
                ),
                t("None of the above"),
              ]}
            />
            {QuestionData?.["3.5"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`3.questions[3.5]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["3.5"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="3"
                  questionId="3.5"
                />
              )}
            {QuestionData?.["3.5"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["3.5"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["3.5"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 3.6 Innovation Resources */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3 }}
          id="3.6"
          key={"3.6"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("3.6 Innovation Resources")}
              </Typography>
              <HelpTooltip title="AMC for resources claimed wherever applicable may be sought during verification" />
            </Box>
            <Typography sx={{ mb: 1 }}>{t("3.6.1 Availability of")}</Typography>
            <MultiSelectCheckboxField
              QuestionId="3.6"
              disabled={
                disabled ||
                QuestionData?.["3.6"]?.review2?.reviewer2Decision != "rejected"
              }
              name="form3Infrastructures6"
              value={form3Infrastructures6.value}
              options={[
                t("Innovation/tinkering labs"),
                t("Any other, please specify"),
                t("None of the above"),
              ]}
              otherDetailsName="form3Infrastructures6Other"
            />
            {QuestionData?.["3.6"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`3.questions[3.6]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["3.6"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="3"
                  questionId="3.6"
                />
              )}

            {QuestionData?.["3.6"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["3.6"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["3.6"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default InfrastructureHSU;
