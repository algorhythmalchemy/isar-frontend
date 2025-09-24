import React, { useEffect } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import FormControl from "@mui/material/FormControl";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import YesNoField from "@/components/InputFields/YesNoField";
import FormHelperText from "@mui/material/FormHelperText";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import HospitalDataTable from "@/components/InputFields/HospitalDataTable";
import InputTextField from "@/components/InputFields/InputTextField";
import LaboratoryInvestigationsTable from "@/components/InputFields/LaboratoryInvestigationsTable";
import { useDispatch } from "react-redux";
import { getIn, useField, useFormikContext } from "formik";
import { useTranslation } from "react-i18next";

// import AutoFieldText from "@/components/InputFields/AutoFieldText";
import FacilitiesTable from "@/components/InputFields/FacilitiesTable";
import FacilitiesTable2 from "@/components/InputFields/FacilitiesTable2";
import FinancialYearField from "@/components/InputFields/FincialYearField";
// import HelpTooltip from "@/components/InputFields/HelpTool";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";

import { getInfrastructure } from "../ISARHscAPIServices";

import { useAuth } from "@/context/AuthContext";
// import SupportingDocument from "@/components/InputFields/SuportingDocument";
import { getAllDataFormNew } from "@/lib/axiosApiServices";
const table1 = [
  { id: 1, label: "Classrooms" },
  {
    id: 2,
    label:
      "Teaching Laboratories/Clinical skill Laboratories/Teaching Hospital/Diagnostic Laboratory",
  },
  { id: 3, label: "Simulation Centre" },
  {
    id: 4,
    label:
      "Infrastructure for community based learning (Rural, Urban and Satellite Health Centre)",
  },
  { id: 5, label: "Hostel" },
  { id: 6, label: "Canteen" },
  { id: 7, label: "Sports facilities" },
  { id: 8, label: "Playground" },
  { id: 9, label: "Separate, clean washrooms for girls and for boys" },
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
  { id: 18, label: "Ladies common room" },
];

const InfrastructureHSC = ({ setCountValue }) => {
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
  const [form3Infrastructure43, errorForm3Infrastructure43] = useField(
    "form3Infrastructure43"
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
  }, [InstId]);

  const fetchInfrastructure = () => {
    getAllDataFormNew(InstId, 3)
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
            "form3Infrastructure7",
            res?.divyangjanFriendlyFacilities?.supportingDocuments.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          setFieldValue(
            "form3Infrastructure3Auto",
            res?.learningResources?.percentageOfExpenditure
          );

          setFieldValue("form3Infrastructure5", [
            res?.learningResources?.expenditureOnBooks,
            res?.learningResources?.totalExpenditureExcludingSalary,
          ]);

          setFieldValue(
            "form3Infrastructure6Doc",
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
            "form3Infrastructure9Auto",
            res?.itInfrastructure?.studentComputerRatio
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
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">3.1 Physical Infrastructure</Typography>
              {/* <HelpTooltip title="Physical infrastructure facilities" /> */}
            </Box>
            <Typography variant="body1" sx={{ mb: 2 }}>
              The physical infrastructure facilities available in the
              institution include:
            </Typography>

            <Box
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
                  Essential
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
                  Auxilliary
                </Button>
                {getIn(touched, "form3InfrastructureAuxilliary2") &&
                  typeof getIn(errors, "form3InfrastructureAuxilliary2") ===
                    "string" && (
                    <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                      {getIn(errors, "form3InfrastructureAuxilliary2")}
                    </Typography>
                  )}
              </Box>
            </Box>

            {values?.form3InfrastructureType === "Essential" ? (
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
            )}
          </CardContent>
        </Card>
      </Grid>

      {/* 3.2 Learning Resources */}
      <Grid size={{ xs: 12 }}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("3.2 Learning Resources")}
              </Typography>
              {/* <HelpTooltip
                title={t(
                  "Expenditure on purchase of Newspapers and Magazines to be excluded"
                )}
              /> */}
            </Box>

            <Grid container>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mt: 1 }}>
                  {t(
                    " 3.2.1 Percentage of expenditure on purchase/subscription of books, e-books and digital resources during last three years (INR in lakhs)"
                  )}
                </Typography>
                {/* <AutoFieldText
                  name={form3Infrastructure2.name}
                  value={form3Infrastructure2.value}
                /> */}
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mt: 2 }}>
                  {t(
                    "3.2.1.1 Expenditure on purchase/subscription of books, e-books and digital resources year-wise during last three years (INR in Lakhs)"
                  )}
                </Typography>
                {/* <FinancialYearField
                  name={form3Infrastructure4.name}
                  value={form3Infrastructure4.value}
                  option={[
                    "Expenditure on purchase/subscription of books, e-books and digital resources (INR in Lakhs)",
                  ]}
                  label={t("Financial Year")}
                /> */}
                {/* <Box sx={{ display: "flex", gap: 2, mt: 2, mb: 2 }}>
              <YearField
                name={form3Infrastructure2Year1.name}
                value={form3Infrastructure2Year1.value}
                label={t("Year 1")}
              />
              <YearField
                name={form3Infrastructure2Year2.name}
                value={form3Infrastructure2Year2.value}
                label={t("Year 2")}
              />
              <YearField
                name={form3Infrastructure2Year3.name}
                value={form3Infrastructure2Year3.value}
                label={t("Year 3")}
              />
            </Box> */}
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography>
                  {t(
                    "3.2.1.2 Total expenditure excluding salary year-wise during the last three years (INR in Lakhs)"
                  )}
                </Typography>
                <FinancialYearField
                  name={form3Infrastructure5.name}
                  value={form3Infrastructure5.value}
                  option={[
                    "Expenditure on purchase/subscription of books, e-books and digital resources added (INR in Lakhs)",
                    "Total revenue expenditure excluding salary (INR in Lakhs)",
                  ]}
                  label={t("Financial Year")}
                />
              </Grid>

              {/* <Grid size={{ xs: 12 }}>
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
                      QuestionId={"3.2"}
                      nameFile={`form3Infrastructure2Doc[${idx}].fileId`}
                      namepreviewUrl={`form3Infrastructure2Doc[${idx}].previewUrl`}
                      namePurpose={`form3Infrastructure2Doc[${idx}].purpose`}
                      value={item.fileItem}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = form3Infrastructure2Doc.value.map(
                          (d, i) => (i === idx ? { ...d, fileItem: file } : d)
                        );
                        dispatch(
                          saveStep({ form3Infrastructure2Doc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form3Infrastructure2Doc.value.map(
                          (d, i) =>
                            i === idx ? { ...d, discription: desc } : d
                        );
                        dispatch(
                          saveStep({ form3Infrastructure2Doc: updated })
                        );
                      }}
                    />

                    {form3Infrastructure2Doc.value.length > 1 && (
                      <IconButton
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
              </Grid> */}

              <Grid size={{ xs: 12 }}>
                <Typography variant="h6" gutterBottom>
                  Clinical Materials
                </Typography>
                <Typography sx={{ mt: 1 }}>
                  {t(
                    "3.2.2 Average number of patients per year treated as outpatients and inpatients in the teaching hospital for the last three years"
                  )}
                </Typography>
                {/* <FormControl component="fieldset">
                  <AutoFieldText
                    name={form3InfrastructuresCM1.name}
                    value={form3InfrastructuresCM1.value}
                  />
                </FormControl> */}
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mt: 1 }}>
                  {t(
                    "3.2.2.1 Number of patients treated as outpatients in the teaching hospital year-wise during the last three years"
                  )}
                </Typography>
                {/* <FormControl component="fieldset">
                  <InputTextField
                    name={form3InfrastructuresCM2.name}
                    value={form3InfrastructuresCM2.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl> */}
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mt: 1 }}>
                  {t(
                    "3.2.2.2 Number of patients treated as inpatients in the teaching hospital year-wise during the last three years"
                  )}
                </Typography>
                {/* use this variable name 'form3InfrastructuresCM3' for HospitalDataTable */}
                <HospitalDataTable />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom mt={4}>
                  {t(
                    "3.2.3 Average number of investigations in the teaching hospital for the last three years"
                  )}
                </Typography>
                <Typography gutterBottom mt={4}>
                  {t(
                    "3.2.3.1 Number of investigations as outpatients in the teaching hospital year-wise during the last three years."
                  )}
                </Typography>
                <Typography gutterBottom mt={4}>
                  {t(
                    "3.2.3.2 Number of investigations as inpatients in the teaching hospital year-wise during the last three years."
                  )}
                </Typography>
                {/* use this variable name 'form3InfrastructuresCM4' for LaboratoryInvestigationsTable */}
                <LaboratoryInvestigationsTable />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 3.3 Research Resources */}
      <Grid size={{ xs: 12 }}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t(" 3.3 Divyangjan-friendly Facilities")}
              </Typography>
            </Box>
            <Typography sx={{ mt: 1 }}>
              {t(
                "The institution has Divyangjan-friendly, barrierfree environment facilities like:"
              )}
            </Typography>
            <MultiSelectCheckboxField
              QuestionId="3.3"
              name="form3Infrastructure7"
              value={form3Infrastructure7.value}
              otherDetailsName="form3Infrastructure3Other"
              options={[
                "Built environment with ramps/lifts and other facilities for easy access to classrooms.",
                "Divyangjan-friendly washrooms",
                "Signage including tactile path, lights, display boards and sign posts",
                "Assistive technology and facilities for Divyangjan- accessible",
                "Website, screen-reading software, mechanized equipment",
              ]}
            />
          </CardContent>
        </Card>
      </Grid>

      {/* 3.4 IT Infrastructure */}
      <Grid size={{ xs: 12 }}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">{t("3.4 IT Infrastructure")}</Typography>
              {/* <HelpTooltip title="Computers/laptops provided to HEI through government/ corporate scheme for student usage to be considered" /> */}
            </Box>

            <Typography sx={{ mt: 1 }}>
              {t(
                "The IT infrastructure facilities available in the institution viz:"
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
                    name={form3Infrastructure8.name}
                    value={form3Infrastructure8.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mt: 2 }}>
                  {
                    "3.4.2 Student-Computer ratio for the latest completed academic year"
                  }
                </Typography>
                {/* <FormControl component="fieldset">
                  <AutoFieldText
                    name={form3Infrastructure41.name}
                    value={form3Infrastructure41.value}
                  />
                </FormControl> */}
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography>
                  {t(
                    "3.4.2.1 Number of desktops/laptops available for student’s usage"
                  )}
                </Typography>
                <FormControl
                  component="fieldset"
                  // error={Boolean(
                  //   errorForm3Infrastructure42.touched &&
                  //     errorForm3Infrastructure42.error
                  // )}
                >
                  <InputTextField
                    name={form3Infrastructure10.name}
                    value={form3Infrastructure10.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t("3.4.3 Institution has the telemedicine facility")}
                </Typography>
                <FormControl
                  component="fieldset"
                  // error={Boolean(
                  //   errorForm3Infrastructure43.touched &&
                  //     errorForm3Infrastructure43.error
                  // )}
                >
                  <YesNoField
                    name={form3Infrastructure43.name}
                    value={form3Infrastructure43.value}
                  />
                  {/* {errorForm3Infrastructure43.touched &&
                    errorForm3Infrastructure43.error && (
                      <FormHelperText>
                        {errorForm3Infrastructure43.error}
                      </FormHelperText>
                    )} */}
                </FormControl>
              </Grid>

              {/* <Grid size={{ xs: 12 }}>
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
                      QuestionId={"3.4"}
                      nameFile={`form3Infrastructure4Doc[${idx}].fileId`}
                      namepreviewUrl={`form3Infrastructure4Doc[${idx}].previewUrl`}
                      namePurpose={`form3Infrastructure4Doc[${idx}].purpose`}
                      value={item.fileItem}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = form3Infrastructure4Doc.value.map(
                          (d, i) => (i === idx ? { ...d, fileItem: file } : d)
                        );
                        dispatch(
                          saveStep({ form3Infrastructure4Doc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form3Infrastructure4Doc.value.map(
                          (d, i) =>
                            i === idx ? { ...d, discription: desc } : d
                        );
                        dispatch(
                          saveStep({ form3Infrastructure4Doc: updated })
                        );
                      }}
                    />

                    {form3Infrastructure4Doc.value.length > 1 && (
                      <IconButton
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
              </Grid> */}
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default InfrastructureHSC;
