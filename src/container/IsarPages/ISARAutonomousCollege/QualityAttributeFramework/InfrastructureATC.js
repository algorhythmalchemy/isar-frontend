import React from "react";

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

import { getIn, useField, useFormikContext } from "formik";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { useAuth } from "@/context/AuthContext";

import AutoFieldText from "@/components/InputFields/AutoFieldText";
import FacilitiesTable from "@/components/InputFields/FacilitiesTable";
import FacilitiesTable2 from "@/components/InputFields/FacilitiesTable2";
import FinancialYearField from "@/components/InputFields/FincialYearField";
import HelpTooltip from "@/components/InputFields/HelpTool";
import InputTextField from "@/components/InputFields/InputTextField";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import SuportingDocument from "@/components/InputFields/SuportingDocument";
import YearField from "@/components/InputFields/YearField";

const InfrastructureATC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue, touched, errors } = useFormikContext();

  const [form1InfrastructureType, errorInfrastructureType] = useField(
    "form1InfrastructureType"
  );

  const [infra1, meta1] = useField("form1Infrastructure1");
  const [form1InfrastructureAuxilliary, errorform1InfrastructureAuxilliary] =
    useField("form1InfrastructureAuxilliary");

  const [infra2, meta2] = useField("form1Infrastructure2");
  const [infra2Y1, meta2Y1] = useField("form1Infrastructure2Year1");
  const [infra2Y2, meta2Y2] = useField("form1Infrastructure2Year2");
  const [infra2Y3, meta2Y3] = useField("form1Infrastructure2Year3");
  const [infra21, meta21] = useField("form1Infrastructure21");
  const [form1Infrastructure2Doc, meta2Doc] = useField(
    "form1Infrastructure2Doc"
  );

  const [form1Infrastructure3, meta3] = useField("form1Infrastructure3");

  const [infra4, meta4] = useField("form1Infrastructure4");
  const [infra41, meta41] = useField("form1Infrastructure41");
  const [infra42, meta42] = useField("form1Infrastructure42");
  const [form1Infrastructure4Doc, meta4Doc] = useField(
    "form1Infrastructure4Doc"
  );

  const [form1Infrastructure5, meta5] = useField("form1Infrastructure5");

  const [form1Infrastructures6, meta6] = useField("form1Infrastructures6");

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
              <Typography variant="h6">
                {t("3.1 Physical Infrastructure")}
              </Typography>
              {/* <HelpTooltip title={t("Physical infrastructure facilities")} /> */}
            </Box>
            <Typography variant="body1" sx={{ mb: 2 }}>
              {t(
                "The physical infrastructure facilities available in the institution include (as per the requirements stipulated by the statutory authorities)"
              )}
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
                    values?.form1InfrastructureType === "Essential"
                      ? "contained"
                      : "outlined"
                  }
                  onClick={() => {
                    setFieldValue("form1InfrastructureType", "Essential");
                  }}
                >
                  {t("Essential")}
                </Button>
                {getIn(touched, "form1Infrastructure1") &&
                  typeof getIn(errors, "form1Infrastructure1") === "string" && (
                    <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                      {getIn(errors, "form1Infrastructure1")}
                    </Typography>
                  )}
              </Box>
              <Box>
                <Button
                  variant={
                    values?.form1InfrastructureType === "Auxilliary"
                      ? "contained"
                      : "outlined"
                  }
                  onClick={() => {
                    setFieldValue("form1InfrastructureType", "Auxilliary");
                  }}
                >
                  {t("Auxilliary")}
                </Button>
                {getIn(touched, "form1InfrastructureAuxilliary") &&
                  typeof getIn(errors, "form1InfrastructureAuxilliary") ===
                    "string" && (
                    <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                      {getIn(errors, "form1InfrastructureAuxilliary")}
                    </Typography>
                  )}
              </Box>
            </Box>
            {values?.form1InfrastructureType === "Essential" ? (
              <FacilitiesTable name={infra1.name} value={infra1.value} />
            ) : (
              <FacilitiesTable2
                name={form1InfrastructureAuxilliary.name}
                value={form1InfrastructureAuxilliary.value}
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
              <HelpTooltip
                title={t(
                  "Expenditure on purchase of Newspapers and Magazines to be excluded "
                )}
              />
            </Box>
            <Typography sx={{ mt: 1 }}>
              {
                "Percentage expenditure for purchase/subscription of books, e-books and digital resources during last three years (INR in lakhs) "
              }
            </Typography>
            <AutoFieldText name={infra2.name} value={infra2.value} />

            <Typography sx={{ mt: 2 }}>
              {t(
                "3.2.1 Expenditure on purchase/subscription of books, e-books and digital resources year-wise during last three years (INR in Lakhs)"
              )}
            </Typography>
            <FinancialYearField
              name={infra21.name}
              value={infra21.value}
              option={[
                "Expenditure on purchase/subscription of books, e-books and digital resources added (INR in Lakhs)",
              ]}
              label={t("Financial Year")}
            />

            <Typography>
              {t(
                "3.2.2 Total Revenue Expenditure excluding salary year-wise during the last three years (INR in Lakhs)"
              )}
            </Typography>
            <FinancialYearField
              name={infra21.name}
              value={infra21.value}
              option={[
                "Total Revenue expenditure excluding salary (INR in Lakhs)",
              ]}
              label={t("Financial Year")}
            />

            <Grid container>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "List of courses with a focus on practicals, industry, skill-based training, and/or field work certified by Head of the institutions.",
                          "List of Programme with focus on projects / internship, certified by the Head of the institutions",
                          "Approved minutes of BoS / Academic Council meeting highlighting the claims made",
                          "Copies of correspondence / MoUs may be sought during verification",
                        ].map((item, index) => (
                          <li key={index}>{t(item)}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                {form1Infrastructure2Doc.value.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                      position: "relative",
                    }}
                  >
                    <SuportingDocument
                      QuestionId={"3.2"}
                      nameFile={`form1Infrastructure2Doc[${idx}].fileId`}
                      namepreviewUrl={`form1Infrastructure2Doc[${idx}].previewUrl`}
                      namePurpose={`form1Infrastructure2Doc[${idx}].purpose`}
                      value={item.fileItem}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Choose a file"
                      onChange={(file) => {
                        const updated = form1Curriculum7Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileItem: file } : d
                        );
                        dispatch(saveStep({ form1Curriculum7Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form1Curriculum7Doc.value.map((d, i) =>
                          i === idx ? { ...d, discription: desc } : d
                        );
                        dispatch(saveStep({ form1Curriculum7Doc: updated }));
                      }}
                    />
                    {form1Infrastructure2Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() =>
                          handleRemove("form1Infrastructure2Doc", idx)
                        }
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                    {idx === form1Infrastructure2Doc.value.length - 1 &&
                      form1Infrastructure2Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleAdd("form1Infrastructure2Doc", "3.2")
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
                {t("3.3 Research Resources")}
              </Typography>
              {/* <HelpTooltip title="Research resources" /> */}
            </Box>
            <Typography gutterBottom>
              {t(
                "Research resources available at the institution during the last three years"
              )}
            </Typography>
            <MultiSelectCheckboxField
              name="form1Infrastructure3"
              value={form1Infrastructure3.value}
              options={[
                "e – journals / consortia membership/subscription",
                "Membership/subscription of e – Shodh Sindhu",
                "Discipline-specific Databases",
                "Plagiarism Check software",
                "Licensed statistical software",
                "Discipline-specific simulation software",
                "Any other to be specified",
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
              <HelpTooltip
                title={t(
                  "Computers/lap tops provided to HEI through government/ corporate scheme for student usage to be considered"
                )}
              />
            </Box>

            <Typography sx={{ mt: 1 }}>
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
                    name={infra4.name}
                    value={infra4.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>
              <Grid>
                <Typography sx={{ mt: 2 }}>
                  {t(
                    "3.4.2 Student-Computer ratio for the latest completed academic year"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText name={infra41.name} value={infra41.value} />
                </FormControl>
              </Grid>
              <Grid>
                <Typography>
                  {t(
                    "3.4.3 Number of desktops/laptops available for student’s usage"
                  )}
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta42.touched && meta42.error)}
                >
                  <InputTextField
                    name={infra42.name}
                    value={infra42.value}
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
                          <li key={index}>{t(item)}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                {form1Infrastructure4Doc.value.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                      position: "relative",
                    }}
                  >
                    <SuportingDocument
                      QuestionId={"3.4"}
                      nameFile={`form1Infrastructure4Doc[${idx}].fileId`}
                      namepreviewUrl={`form1Infrastructure4Doc[${idx}].previewUrl`}
                      namePurpose={`form1Infrastructure4Doc[${idx}].purpose`}
                      value={item.fileItem}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Choose a file"
                      onChange={(file) => {
                        const updated = form1Infrastructure4Doc.value.map(
                          (d, i) => (i === idx ? { ...d, fileItem: file } : d)
                        );
                        dispatch(
                          saveStep({ form1Infrastructure4Doc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form1Infrastructure4Doc.value.map(
                          (d, i) =>
                            i === idx ? { ...d, discription: desc } : d
                        );
                        dispatch(
                          saveStep({ form1Infrastructure4Doc: updated })
                        );
                      }}
                    />
                    {form1Infrastructure4Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() =>
                          handleRemove("form1Infrastructure4Doc", idx)
                        }
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                    {idx === form1Infrastructure4Doc.value.length - 1 &&
                      form1Infrastructure4Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleAdd("form1Infrastructure4Doc", "3.4")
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
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 3.5 Divyangjan-friendly Facilities */}
      <Grid size={{ xs: 12 }}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("3.5 Divyangjan-friendly Facilities")}
              </Typography>
              {/* <HelpTooltip title="Accessibility facilities" /> */}
            </Box>
            <Typography gutterBottom>
              {t(
                "The institution has Divyangjan-friendly, barrier- free environment facilities like:"
              )}
            </Typography>
            <MultiSelectCheckboxField
              name="form1Infrastructure5"
              value={form1Infrastructure5.value}
              options={[
                "Built environment with ramps/lifts and other facilities for easy access to classrooms.",
                "Divyangjan-friendly washrooms",
                "Signage including tactile path, lights, display boards and sign posts",
                "Assistive technology and facilities for Divyangjan- accessible website, screen-reading software, mechanized equipment",
                "website, screen-reading software, mechanized equipment",
                "Provision for enquiry and information: Human assistance, reader, scribe, soft copies of reading material.",
              ]}
            />
          </CardContent>
        </Card>
      </Grid>

      {/* 3.6 Innovation Resources */}
      {/* <Grid size={{ xs: 12 }}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">3.6 Innovation Resources</Typography>
              <HelpTooltip title="Innovation resources" />
            </Box>

            <MultiSelectCheckboxField
              name="form1Infrastructures6"
              value={form1Infrastructures6.value}
              options={["Innovation/tinkering labs", "Any other"]}
            />
          </CardContent>
        </Card>
      </Grid> */}
    </Grid>
  );
};

export default InfrastructureATC;
