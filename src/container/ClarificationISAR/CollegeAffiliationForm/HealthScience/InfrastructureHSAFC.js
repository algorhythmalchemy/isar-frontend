import React, { useEffect } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import FormControl from "@mui/material/FormControl";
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
import OpdLpdTable from "@/components/InputFields/OpdLpdTable";
import HelpTooltip from "@/components/InputFields/HelpTool";
import InputTextField from "@/components/InputFields/InputTextField";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import SupportingDocument from "@/components/InputFields/SuportingDocument";
import YesNoField from "@/components/InputFields/YesNoField";

import { getInfrastructure } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";
import FormHelperText from "@mui/material/FormHelperText";

import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

const table1 = [
  { id: 1, label: "Classrooms" },
  {
    id: 2,
    label:
      "Teaching Laboratories / Clinical skill Laboratories/ Teaching Hospital/Diagnostic Laborator ",
  },
  { id: 3, label: "Simulation Centre" },
  {
    id: 4,
    label:
      "Infrastructure for community- based learning (Rural, Urban and Satellite Health Centre ",
  },
  { id: 5, label: "Hostel" },
  { id: 6, label: "Canteen" },
  { id: 7, label: "Sports facilities" },
  { id: 8, label: "Playground" },
  { id: 9, label: "Separate, 	clean washrooms for girls and for boys" },
  { id: 10, label: "Potable drinking water facilities" },
  { id: 11, label: "Smart class rooms" },
];

const table2 = [
  { id: 12, label: "Language Lab" },
  { id: 13, label: "Herbal Garden" },
  { id: 14, label: "Animal House/Holding facility" },
  { id: 15, label: "Gymnasium" },
  { id: 16, label: "Seminar halls" },
  { id: 17, label: "Faculty common room" },
  { id: 18, label: "Ladies 	common room" },
];

const InfrastructureHSAFC = ({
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

  const [form3InfrastructureType, errorForm3InfrastructureType] = useField(
    "form3InfrastructureType"
  );
  const [form3Infrastructure1, errorForm3Infrastructure1] = useField(
    "form3Infrastructure1"
  );
  const [form3InfrastructureAuxilliary2, errorForm3InfrastructureAuxilliary2] =
    useField("form3InfrastructureAuxilliary2");

  const [form3Infrastructure3Auto, errorForm3Infrastructure3Auto] = useField(
    "form3Infrastructure3Auto"
  );
  const [form3Infrastructure4, errorForm3Infrastructure4] = useField(
    "form3Infrastructure4"
  );

  const [form3Infrastructure5, errorForm3Infrastructure5] = useField(
    "form3Infrastructure5"
  );
  const [form3Infrastructure6Doc, errorForm3Infrastructure6Doc] = useField(
    "form3Infrastructure6Doc"
  );

  const [form3Infrastructure7, errorForm3Infrastructure7] = useField(
    "form3Infrastructure7"
  );

  const [form3Infrastructure8, errorForm3Infrastructure8] = useField(
    "form3Infrastructure8"
  );

  const [form3Infrastructure9Auto, errorForm3Infrastructure9Auto] = useField(
    "form3Infrastructure9Auto"
  );

  const [form3Infrastructure10, errorForm3Infrastructure10] = useField(
    "form3Infrastructure10"
  );

  const [form3Infrastructure11Doc, errorForm3Infrastructure11Doc] = useField(
    "form3Infrastructure11Doc"
  );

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

  const [form3WifiAvailable, errorform3WifiAvailable] =
    useField("form3WifiAvailable");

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

  const fetchInfrastructure = () => {
    getInfrastructure(InstId, API_VARIANT_TYPE?.HS_COLLEGE)
      .then((res) => {
        if (res) {
          setCountValue(4);

          const essentials = res?.physicalInfrastructure?.facilities
            .filter((item) => item.facilityType === "ESSENTIAL")
            .map((item, idx) => {
              // now `idx` is the index *within* the filtered list
              return {
                number: item.details?.text,
                details: item.details?.facilitiesDescription,
                supportingDocuments: item.supportingDocuments[0],
              };
            });

          const auxiliaries = res?.physicalInfrastructure?.facilities
            .filter((item) => item.facilityType === "AUXILIARY")
            .map((item, idx) => {
              // you can consolidate the multiple `index === ...` checks here too
              return {
                number: item.details?.text,
                details: item.details?.facilitiesDescription,
                supportingDocuments: item.supportingDocuments[0],
              };
            });

          setFieldValue("form3Infrastructure1", essentials);
          setFieldValue("form3InfrastructureAuxilliary2", auxiliaries);

          setFieldValue(
            "form3Infrastructure4",
            res?.learningResources?.expenditureYearWise || 0
          );

          setFieldValue(
            "form3Infrastructure7",
            res?.divyangjanFriendlyFacilities?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          setFieldValue("form3Infrastructure5", [
            res?.learningResources?.expenditureOnBooks,
            res?.learningResources?.totalExpenditureExcludingSalary,
          ]);

          setFieldValue(
            "form3Infrastructure6Doc",
            res?.learningResources?.supportingDocuments?.length > 0 &&
              res?.learningResources?.supportingDocuments != null
              ? res?.learningResources?.supportingDocuments
              : [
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

            [
              res?.learningResources?.clinicalMaterials?.opdAttendance,
              res?.learningResources?.clinicalMaterials?.casualtyAttendance,
              res?.learningResources?.clinicalMaterials?.admissions,
              res?.learningResources?.clinicalMaterials?.discharges,
              res?.learningResources?.clinicalMaterials?.bedOccupancy,
              res?.learningResources?.clinicalMaterials?.medicoLegalCases,
              res?.learningResources?.clinicalMaterials?.births,
              res?.learningResources?.clinicalMaterials?.deaths,
              res?.learningResources?.clinicalMaterials?.operativeWork,
              res?.learningResources?.clinicalMaterials
                ?.majorSurgicalOperations,
              res?.learningResources?.clinicalMaterials
                ?.minorSurgicalOperations,
              res?.learningResources?.clinicalMaterials?.normalDeliveries,
              res?.learningResources?.clinicalMaterials?.caesarianSections,
            ]
          );

          setFieldValue(
            "form3InfrastructuresCM3",

            [
              res?.learningResources?.clinicalMaterials
                ?.radiologicalInvestigations?.xray,
              res?.learningResources?.clinicalMaterials
                ?.radiologicalInvestigations?.ultrasonography,
              res?.learningResources?.clinicalMaterials
                ?.radiologicalInvestigations?.contrastXrays,
              res?.learningResources?.clinicalMaterials
                ?.radiologicalInvestigations?.ctScans,
              res?.learningResources?.clinicalMaterials
                ?.radiologicalInvestigations?.mri,
              res?.learningResources?.clinicalMaterials
                ?.radiologicalInvestigations?.angiography,
            ]
          );

          setFieldValue(
            "form3InfrastructuresCM4",

            [
              res?.learningResources?.clinicalMaterials
                ?.laboratoryInvestigations?.biochemistry,
              res?.learningResources?.clinicalMaterials
                ?.laboratoryInvestigations?.microbiology,
              res?.learningResources?.clinicalMaterials
                ?.laboratoryInvestigations?.serology,
              res?.learningResources?.clinicalMaterials
                ?.laboratoryInvestigations?.virology,
              res?.learningResources?.clinicalMaterials
                ?.laboratoryInvestigations?.hematology,
              res?.learningResources?.clinicalMaterials
                ?.laboratoryInvestigations?.clinicalPathology,
              res?.learningResources?.clinicalMaterials
                ?.laboratoryInvestigations?.histopathology,
              res?.learningResources?.clinicalMaterials
                ?.laboratoryInvestigations?.immunohistoChemistry,
              res?.learningResources?.clinicalMaterials
                ?.laboratoryInvestigations?.cytopathology,
            ]
          );

          setFieldValue(
            "form3Infrastructure8",
            res?.itInfrastructure?.totalBandwidthMbps
          );
          setFieldValue(
            "form3Infrastructure10",
            res?.itInfrastructure?.desktopsLaptopsForStudentsCount
          );
          setFieldValue(
            "form3Infrastructure11Doc",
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
            "form3WifiAvailable",
            res?.itInfrastructure?.hasTelemedicineFacility !== null &&
              res?.itInfrastructure?.hasTelemedicineFacility.toString()
          );
        } else {
          console.error("No data found");
        }
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {});
  };

  return (
    <Grid container direction="column" spacing={3}>
      {/* 3.1 Physical Infrastructure */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="3.1"
          key={"3.1"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("3.1 Physical Infrastructure")}
              </Typography>
            </Box>
            <Typography variant="body1" sx={{ mb: 2 }}>
              {t(
                "3.1.1 The physical infrastructure facilities available in the institution includes (as per the requirements stipulated by the statutory authorities)"
              )}
            </Typography>

            {/* <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                gap: 1, // optional spacing between buttons
                mt: 2, // optional margin‑top
              }}
            >
              <Box>
                <Button
                  variant={
                    values?.form3InfrastructureType === "Essential"
                      ? "contained"
                      : "outlined"
                  }
                  onClick={() => {
                    setFieldValue("form3InfrastructureType", "Essential");
                  }}
                >
                  {t("Essential")}
                </Button>
                {getIn(touched, "form3Infrastructure1") &&
                  typeof getIn(errors, "form3Infrastructure1") === "string" && (
                    <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                      {getIn(errors, "form3Infrastructure1")}
                    </Typography>
                  )}
              </Box>

              <Box>
                <Button
                  variant={
                    values?.form3InfrastructureType === "Auxilliary"
                      ? "contained"
                      : "outlined"
                  }
                  onClick={() => {
                    setFieldValue("form3InfrastructureType", "Auxilliary");
                  }}
                >
                  {t("Auxilliary")}
                </Button>
                {getIn(touched, "form3InfrastructureAuxilliary2") &&
                  typeof getIn(errors, "form3InfrastructureAuxilliary2") ===
                    "string" && (
                    <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                      {getIn(errors, "form3InfrastructureAuxilliary2")}
                    </Typography>
                  )}
              </Box>
            </Box> */}

            {/* {values?.form3InfrastructureType === "Essential" ? (
              <FacilitiesTable
                name={form3Infrastructure1.name}
                value={form3Infrastructure1.value}
                FACILITIES={table1}
              />
            ) : (
              <FacilitiesTable2
                name={form3InfrastructureAuxilliary2.name}
                value={form3InfrastructureAuxilliary2.value}
                FACILITIES={table2}
              />
            )} */}
            <Typography variant="h6" sx={{ mt: 2, mb: 1, fontSize: "1.1rem" }}>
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
            <Typography variant="h6" sx={{ mt: 4, mb: 1, fontSize: "1.1rem" }}>
              {t("Auxiliary Facilities")}
            </Typography>
            <FacilitiesTable2
              disabled={
                disabled ||
                QuestionData?.["3.1"]?.review2?.reviewer2Decision != "rejected"
              }
              name={form3InfrastructureAuxilliary2.name}
              value={form3InfrastructureAuxilliary2.value}
              FACILITIES={table2}
            />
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
            <Typography sx={{ mt: 1 }}>
              {t(
                "3.2.1 Percentage of expenditure on purchase/subscription of books, e-books and digital resources during last three years (INR in lakhs)"
              )}
            </Typography>
            <AutoFieldText
              name={form3Infrastructure3Auto.name}
              value={form3Infrastructure3Auto.value}
            />

            <Typography sx={{ mt: 2 }}>
              {t(
                "3.2.1.1 Expenditure on purchase/subscription of books, e-books and digital resources year-wise during last three years (INR in Lakhs)"
              )}
            </Typography>

            <FormControl>
              <InputTextField
                disabled={
                  disabled ||
                  QuestionData?.["3.2"]?.review2?.reviewer2Decision !=
                    "rejected"
                }
                name={form3Infrastructure4.name}
                value={form3Infrastructure4.value}
                label={"Please Enter Number"}
              />
            </FormControl>

            <Typography>
              {t(
                "3.2.1.2 Total expenditure excluding salary year-wise during the last three years (INR in Lakhs)"
              )}
            </Typography>
            <FinancialYearField
              disabled={
                disabled ||
                QuestionData?.["3.2"]?.review2?.reviewer2Decision != "rejected"
              }
              name={form3Infrastructure5.name}
              value={form3Infrastructure5.value}
              option={[
                "Expenditure on purchase/subscription of books, e-books and digital resources added (INR in Lakhs) ",
                "Total revenue expenditure excluding salary (INR in Lakhs)",
              ]}
              label={t("Financial Year")}
              InputMode="decimal"
              Pattern="[0-9]*[.,]?[0-9]*"
            />

            <Grid container>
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

                {form3Infrastructure6Doc.value.map((item, idx) => (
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
                      nameFile={`form3Infrastructure6Doc[${idx}].fileId`}
                      namepreviewUrl={`form3Infrastructure6Doc[${idx}].previewUrl`}
                      namePurpose={`form3Infrastructure6Doc[${idx}].purpose`}
                      value={item.fileItem}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                    />

                    {form3Infrastructure6Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["3.2"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() =>
                          handleRemove("form3Infrastructure6Doc", idx)
                        }
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form3Infrastructure6Doc.value.length - 1 &&
                      form3Infrastructure6Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["3.2"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form3Infrastructure6Doc", "3.2")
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
                  Clinical Materials
                </Typography>
                <Typography sx={{ mt: 1 }}>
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
                <Typography sx={{ mt: 1 }}>
                  {t(
                    "3.2.2.1 Number of patients treated as outpatients in the teaching hospital year-wise during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mt: 1 }}>
                  {t(
                    "3.2.2.2 Number of patients treated as inpatients in the teaching hospital year-wise during the last three years"
                  )}
                </Typography>
                {/* use this variable name 'form3InfrastructuresCM3' for HospitalDataTable */}

                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["3.2"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form3InfrastructuresCM2.name}
                  value={form3InfrastructuresCM2.value}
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
                  name={form3InfrastructuresCM3.name}
                  value={form3InfrastructuresCM3.value}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mt: 5 }}>
                  {t(
                    "3.2.3.1 Number of investigations as outpatients in the teaching hospital year-wise during the last three years"
                  )}
                </Typography>

                <Typography sx={{ mt: 5, mb: 2 }}>
                  {t(
                    " 3.2.3.2 Number of investigations as inpatients in the teaching hospital year-wise during the last three years."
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
                  name={form3InfrastructuresCM4.name}
                  value={form3InfrastructuresCM4.value}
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

      {/* 3.5 Divyangjan-friendly Facilities */}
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
                {t("3.3 Divyangjan-friendly Facilities")}
              </Typography>
            </Box>
            <Typography variant="h6">
              {t(
                "3.3.1 The institution has Divyangjan-friendly, barrierfree environment facilities like"
              )}
            </Typography>

            <MultiSelectCheckboxField
              disabled={
                disabled ||
                QuestionData?.["3.3"]?.review2?.reviewer2Decision != "rejected"
              }
              name="form3Infrastructure7"
              value={form3Infrastructure7.value}
              options={[
                t(
                  "Built environment with ramps/lifts and other facilities for easy access to classrooms."
                ),
                t("Divyangjan-friendly washrooms"),
                t(
                  "Signage including tactile path, lights, display boards and sign posts"
                ),
                t(
                  "Assistive technology and facilities for Divyangjan- accessible "
                ),
                t("website, screen-reading software, mechanized equipment"),
                t("None of the above"),

                // t(
                //   "Provision for enquiry and information: Human assistance, reader, scribe, soft copies of reading material."
                // ),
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

            <Typography gutterBottom sx={{ mt: 1 }}>
              {t(
                "The IT infrastructure facilities available in the institution viz:"
              )}
            </Typography>

            <Grid container direction={"column"} spacing={2}>
              <Grid>
                <Typography>
                  {t(
                    "3.4.1 Total available bandwidth of internet connection in the Institution (in MBPS) for the latest completed academic year"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form3Infrastructure8.name}
                    value={form3Infrastructure8.value}
                    label={"Please Enter Number"}
                    disabled={
                      disabled ||
                      QuestionData?.["3.4"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                  />
                </FormControl>
              </Grid>
              {/* <Grid>
                <Typography sx={{ mt: 2 }}>
                  {t(
                    "3.4.2.1 Number of desktops/laptops available for student usage"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form3Infrastructure9Auto.name}
                    value={form3Infrastructure9Auto.value}
                  />
                </FormControl>
              </Grid> */}
              <Grid>
                <Typography>
                  {t(
                    "3.4.2.1 Number of desktops/laptops available for student’s usage"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form3Infrastructure10.name}
                    value={form3Infrastructure10.value}
                    label={t("Please Enter Number")}
                    disabled={
                      disabled ||
                      QuestionData?.["3.4"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
                  <HelpTooltip title="Upload your curriculum‐6 supporting docs here" />
                </Box>

                {form3Infrastructure11Doc.value.map((item, idx) => (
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
                      nameFile={`form3Infrastructure11Doc[${idx}].fileId`}
                      namepreviewUrl={`form3Infrastructure11Doc[${idx}].previewUrl`}
                      namePurpose={`form3Infrastructure11Doc[${idx}].purpose`}
                      value={item.fileItem}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                    />

                    {form3Infrastructure11Doc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["3.4"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        size="small"
                        onClick={() =>
                          handleRemove("form3Infrastructure11Doc", idx)
                        }
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form3Infrastructure11Doc.value.length - 1 &&
                      form3Infrastructure11Doc.value.length < 5 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["3.4"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() =>
                            handleAdd("form3Infrastructure11Doc", "3.4")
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
                <Typography variant="body1" gutterBottom>
                  3.4.3 Institution has the telemedicine facility
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(
                    errorform3WifiAvailable.touched &&
                      errorform3WifiAvailable.error
                  )}
                >
                  <YesNoField
                    disabled={
                      disabled ||
                      QuestionData?.["3.4"]?.review2?.reviewer2Decision !=
                        "rejected"
                    }
                    name={form3WifiAvailable.name}
                    value={form3WifiAvailable.value}
                  />
                  {errorform3WifiAvailable.touched &&
                    errorform3WifiAvailable.error && (
                      <FormHelperText>
                        {errorform3WifiAvailable.error}
                      </FormHelperText>
                    )}
                </FormControl>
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
    </Grid>
  );
};

export default InfrastructureHSAFC;
