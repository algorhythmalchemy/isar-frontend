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
import HelpTooltip from "@/components/InputFields/HelpTool";
import InputTextField from "@/components/InputFields/InputTextField";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import SuportingDocument from "@/components/InputFields/SuportingDocument";
import YearField from "@/components/InputFields/YearField";

import { getInfrastructure } from "../../ISARUniversityAPIServices";

import { useAuth } from "@/context/AuthContext";

const table1 = [
  { id: 1, label: "Teaching Laboratories" },
  { id: 2, label: "Research labs" },
  { id: 3, label: "Smart classrooms" },
  { id: 4, label: "Hostel", detailsHint: "Capacity: (Number Max. 3 digits)" },
  { id: 5, label: "Canteen", detailsHint: "Facilities: (Max.250 characters)" },
  { id: 6, label: "Sports facilities" },
  { id: 7, label: "Playgrounds" },
  { id: 8, label: "Separate, clean washrooms for girls & boys" },
  { id: 9, label: "Potable drinking water facilities", type: "radio" },
  { id: 10, label: "Ladies Common Room" },
];

const table2 = [
  { id: 1, label: "Language lab", maxDigits: 2 },
  { id: 2, label: "Auditoriums", maxDigits: 1 },
  { id: 3, label: "Gymnasium", maxDigits: 1 },
  {
    id: 4,
    label: "Seminar halls",
    maxDigits: 1,
    detailsHint: "Total area (in sq. m):",
  },
  {
    id: 5,
    label: "Health and wellness center",
    maxDigits: 1,
    detailsHint: "Facilities: (Max.250 characters)",
  },
  {
    id: 6,
    label: "Guest House",
    maxDigits: 1,
    detailsHint: "Number of rooms:",
  },
  {
    id: 7,
    label: "Transportation facilities",
    maxDigits: 2,
    detailsHint: "Max.250 characters",
  },
  {
    id: 8,
    label: "Museum",
    maxDigits: 1,
    detailsHint: "Total area (in sq. m):",
  },
  {
    id: 9,
    label:
      "Artifacts (classification in terms of academic/non‑curriculum/Area)",
    maxDigits: 1,
    detailsHint: "Max.250 characters",
  },
  { id: 10, label: "Ladies Common Room", maxDigits: 1 },
];

export default function InfrastructureForm({ setCountValue }) {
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

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchInfrastructure();
    }
  }, [InstId]);

  const fetchInfrastructure = async () => {
    try {
      const res = await getInfrastructure(InstId);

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
          } else if (idx == 8) {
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

      setFieldValue("form1Infrastructure1", essentials);
      setFieldValue("form1InfrastructureAuxilliary", auxiliaries);

      setFieldValue(
        "form1Infrastructure2",
        res?.learningResources?.percentageOfExpenditure
      );

      setFieldValue(
        "form1Infrastructure2Year1",
        res?.learningResources?.expenditureOnBooks?.year1
      );
      setFieldValue(
        "form1Infrastructure2Year2",
        res?.learningResources?.expenditureOnBooks?.year2
      );
      setFieldValue(
        "form1Infrastructure2Year3",
        res?.learningResources?.expenditureOnBooks?.year3
      );
      setFieldValue("form1Infrastructure21", [
        res?.learningResources?.totalExpenditureExcludingSalary,
      ]);
      setFieldValue(
        "form1Infrastructure2Doc",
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
        "form1Infrastructure3",
        res?.researchResources?.supportingDocuments.map((item) => ({
          optionId: item?.optionId,
          documents: item,
        }))
      );

      setFieldValue(
        "form1Infrastructure41",
        res?.itInfrastructure?.studentComputerRatio
      );

      setFieldValue(
        "form1Infrastructure4",
        res?.itInfrastructure?.totalBandwidthMbps
      );
      setFieldValue(
        "form1Infrastructure42",
        res?.itInfrastructure?.desktopsLaptopsForStudentsCount
      );
      setFieldValue(
        "form1Infrastructure4Doc",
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
        "form1Infrastructure5",
        res?.divyangjanFriendlyFacilities?.supportingDocuments.map((item) => ({
          optionId: item?.optionId,
          documents: item,
        }))
      );
      setFieldValue(
        "form1Infrastructures6",
        res?.innovationResources?.supportingDocuments.map((item) => ({
          optionId: item?.optionId,
          documents: item,
        }))
      );
      setCountValue(6);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Grid container direction="column" spacing={3}>
      {/* 3.1 Physical Infrastructure */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">3.1 Physical Infrastructure</Typography>
              <HelpTooltip title="Physical infrastructure facilities" />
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
                    values?.form1InfrastructureType === "Essential"
                      ? "contained"
                      : "outlined"
                  }
                  onClick={() => {
                    setFieldValue("form1InfrastructureType", "Essential");
                  }}
                >
                  Essential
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
                  Auxilliary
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
              <FacilitiesTable
                name={infra1.name}
                value={infra1.value}
                FACILITIES={table1}
              />
            ) : (
              <FacilitiesTable2
                name={form1InfrastructureAuxilliary.name}
                value={form1InfrastructureAuxilliary.value}
                FACILITIES={table2}
              />
            )}
          </CardContent>
        </Card>
      </Grid>

      {/* 3.2 Learning Resources */}
      <Grid item xs={12}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">3.2 Learning Resources</Typography>
              <HelpTooltip title="Resources expenditure" />
            </Box>
            <Typography sx={{ mt: 1 }}>
              Percentage of expenditure on books, e-books and digital resources
              (INR in lakhs)
            </Typography>
            <AutoFieldText name={infra2.name} value={infra2.value} />

            <Typography sx={{ mt: 2 }}>
              3.2.1 Expenditure year-wise during last three years (INR in lakhs)
            </Typography>
            <Box sx={{ display: "flex", gap: 2, mt: 2, mb: 2 }}>
              <YearField
                name={infra2Y1.name}
                value={infra2Y1.value}
                label="Year 1"
              />
              <YearField
                name={infra2Y2.name}
                value={infra2Y2.value}
                label="Year 2"
              />
              <YearField
                name={infra2Y3.name}
                value={infra2Y3.value}
                label="Year 3"
              />
            </Box>

            <Typography>
              3.2.2 Total revenue expenditure excluding salary year-wise
            </Typography>
            <FinancialYearField
              name={infra21.name}
              value={infra21.value}
              option={[
                "Total revenueexpenditure excluding salary (INR in Lakhs)",
              ]}
              label="Financial Year"
            />

            <Grid container>
              <Grid item xs={12}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
                  <HelpTooltip title="Upload your curriculum‐6 supporting docs here" />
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
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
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
      <Grid item xs={12}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">3.3 Research Resources</Typography>
              <HelpTooltip title="Research resources" />
            </Box>

            <MultiSelectCheckboxField
              QuestionId="3.3"
              name="form1Infrastructure3"
              value={form1Infrastructure3.value}
              otherDetailsName="form1Infrastructure3Other"
              options={[
                "e – journals / consortia membership/subscription",
                "Membership/subscription of e – Shodh Sindhu",
                "Discipline-specific Databases",
                "Plagiarism Check software",
                "Licensed statistical software",
                "Discipline-specific simulation software",
                "Any other, please specify",
              ]}
            />
          </CardContent>
        </Card>
      </Grid>

      {/* 3.4 IT Infrastructure */}
      <Grid item xs={12}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">3.4 IT Infrastructure</Typography>
              <HelpTooltip title="IT infrastructure facilities" />
            </Box>

            <Typography sx={{ mt: 1 }}>
              The IT infrastructure facilities available in the institution viz:
            </Typography>

            <Grid container direction={"column"} spacing={2}>
              <Grid>
                <Typography>
                  3.4.1 Total available bandwidth of internet connection in the
                  Institution (in MBPS) for the latest completed academic year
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
                  3.4.2.1 Number of desktops/laptops available for student usage
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText name={infra41.name} value={infra41.value} />
                </FormControl>
              </Grid>
              <Grid>
                <Typography>
                  3.4.2.1 Number of desktops/laptops available for student’s
                  usage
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

              <Grid item xs={12}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
                  <HelpTooltip title="Upload your curriculum‐6 supporting docs here" />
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
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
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
      <Grid item xs={12}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                3.5 Divyangjan-friendly Facilities
              </Typography>
              <HelpTooltip title="Accessibility facilities" />
            </Box>

            <MultiSelectCheckboxField
              QuestionId="3.5"
              name="form1Infrastructure5"
              value={form1Infrastructure5.value}
              options={[
                "Built environment with ramps/lifts and other facilities for easy access to classrooms.",
                "Divyangjan-friendly washrooms",
                "Signage including tactile path, lights, display boards and sign posts",
                "Assistive technology and facilities for Divyangjan- accessible website, screen-reading software, mechanized equipment",
                "Provision for enquiry and information: Human assistance, reader, scribe, soft copies of reading material.",
              ]}
            />
          </CardContent>
        </Card>
      </Grid>

      {/* 3.6 Innovation Resources */}
      <Grid item xs={12}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">3.6 Innovation Resources</Typography>
              <HelpTooltip title="Innovation resources" />
            </Box>

            <MultiSelectCheckboxField
              name="form1Infrastructures6"
              value={form1Infrastructures6.value}
              options={[
                "Innovation/tinkering labs",
                "Any other, please specify",
              ]}
              otherDetailsName="form1Infrastructures6Other"
            />
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
