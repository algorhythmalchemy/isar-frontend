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
import YesNoField from "@/components/InputFields/YesNoField";

import { getInfrastructure } from "../ISARAutonomousAPIServices";

import { useAuth } from "@/context/AuthContext";
import SupportingDocument from "@/components/InputFields/SuportingDocument";

const table1 = [
  { id: 1, label: "Teaching Laboratories" },
  { id: 2, label: "Research labs" },
  {
    id: 3,
    label:
      "Flexible Learning Spaces for multidisciplinary and Interdisciplinary studies and Collaboration Hubs",
  },
  { id: 4, label: "Smart classrooms" },
  { id: 5, label: "Hostel", detailsHint: "Capacity: (Number Max. 3 digits)" },
  { id: 6, label: "Canteen", detailsHint: "Facilities: (Max.250 characters)" },
  { id: 7, label: "Sports facilities" },
  { id: 8, label: "Playgrounds" },
  { id: 9, label: "Separate, clean washrooms for girls & boys" },
  { id: 10, label: "Potable drinking water facilities", type: "radio" },
  { id: 11, label: "Ladies Common Room" },
];

const table2 = [
  { id: 12, label: "Language lab", maxDigits: 2 },
  { id: 13, label: "Auditoriums", maxDigits: 1 },
  { id: 14, label: "Gymnasium", maxDigits: 1 },
  {
    id: 15,
    label: "Seminar halls",
    maxDigits: 1,
    detailsHint: "Total area (in sq. m):",
  },
  {
    id: 16,
    label: "Health and wellness center",
    maxDigits: 1,
    detailsHint: "Facilities: (Max.250 characters)",
  },
  {
    id: 17,
    label: "Guest House",
    maxDigits: 1,
    detailsHint: "Number of rooms:",
  },
  {
    id: 18,
    label: "Transportation facilities",
    maxDigits: 2,
    detailsHint: "Max.250 characters",
  },
  {
    id: 19,
    label: "Museum",
    maxDigits: 1,
    detailsHint: "Total area (in sq. m):",
  },
  {
    id: 20,
    label:
      "Artifacts (classification in terms of academic/non‑curriculum/Area)",
    maxDigits: 1,
    detailsHint: "Max.250 characters",
  },
];

const InfrastructureATC = ({ setCountValue, onFormLoadComplete }) => {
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
  const [form3InfrastructureAuxilliary, errorForm3InfrastructureAuxilliary] =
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
  const [form3Infrastructure23, errorForm3Infrastructure23] = useField(
    "form3Infrastructure23"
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

  const [form3Infrastructure5, errorForm3Infrastructure5] = useField(
    "form3Infrastructure5"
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
      updated.splice(idx, 1);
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
    getInfrastructure(InstId)
      .then((res) => {
        if (res) {
          setCountValue(5);
          onFormLoadComplete();

          const essentials = res?.physicalInfrastructure?.facilities
            .filter((item) => item.facilityType === "ESSENTIAL")
            .map((item, idx) => {
              if (idx == 3 || idx == 4) {
                return {
                  number: item.details?.capacity,
                  details: item.details?.facilitiesDescription,
                  supportingDocuments: item.supportingDocuments[0],
                };
              } else if (idx == 8) {
                return {
                  number: item?.details?.text,
                  details: item.booleanValue?.details,
                  supportingDocuments: item.supportingDocuments[0],
                };
              }
              // if (item.facilityId === 5) {
              //   return {
              //     number: item.details?.capacity,
              //     details: item.details?.facilitiesDescription,
              //     supportingDocuments: item.supportingDocuments[0],
              //   };
              //   // } else if (item.facilityId === 10) {
              //   //   return {
              //   //     number: item.booleanValue?.isAvailable.toString(),
              //   //     details: item.booleanValue?.details,
              //   //     supportingDocuments: item.supportingDocuments[0],
              //   //   };
              // }
              else {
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
              const useCapacity = idx >= 3 && idx <= 8;
              return {
                number: useCapacity
                  ? item.details?.capacity
                  : item.details?.text,
                details: item.details?.facilitiesDescription,
                supportingDocuments: item.supportingDocuments[0],
              };
            });

          setFieldValue("form3Infrastructure1", essentials);
          setFieldValue("form3InfrastructureAuxilliary", auxiliaries);

          setFieldValue("form3Infrastructure21", [
            res?.learningResources?.expenditureOnBooks,
          ]);
          setFieldValue("form3Infrastructure22", [
            res?.learningResources?.totalExpenditureExcludingSalary,
          ]);
          setFieldValue(
            "form3Infrastructure2Doc",
            res?.learningResources?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "3.2", previewUrl: "" },
            ]
          );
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
              { purpose: "", fileId: "", questionId: "3.4", previewUrl: "" },
            ]
          );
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
            "form3Infrastructure23",
            res?.learningResources?.upgradeLibrary
          );
        } else {
          console.error("No data found");
        }
      })
      .catch((err) => {
        console.error(err);
      });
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
              <Typography variant="h6">
                {t("3.1 Physical Infrastructure")}
              </Typography>
            </Box>
            <Typography variant="body1" sx={{ mb: 2 }}>
              {t(
                "The physical infrastructure facilities available in the institution includes (as per the requirements stipulated by the statutory authorities)"
              )}
            </Typography>
            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                gap: 1,
                mt: 2,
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
                {getIn(touched, "form3InfrastructureAuxilliary") &&
                  typeof getIn(errors, "form3InfrastructureAuxilliary") ===
                    "string" && (
                    <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                      {getIn(errors, "form3InfrastructureAuxilliary")}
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
                name={form3InfrastructureAuxilliary.name}
                value={form3InfrastructureAuxilliary.value}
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
              {t(
                "Percentage expenditure for purchase/subscription of books, e-books and digital resources during last three years (INR in lakhs)"
              )}
            </Typography>

            <Typography sx={{ mt: 2 }}>
              {t(
                "3.2.1 Expenditure on purchase/subscription of books, e-books and digital resources year-wise during last three years (INR in Lakhs)"
              )}
            </Typography>
            <FinancialYearField
              name={form3Infrastructure21.name}
              value={form3Infrastructure21.value}
              option={[
                "Expenditure on purchase/subscription of books, e-books and digital resources added (INR in Lakhs)",
              ]}
              label={t("Financial Year")}
              InputMode="decimal"
              Pattern="[0-9]*[.,]?[0-9]*"
            />

            <Typography>
              {t(
                "3.2.2 Total Revenue Expenditure excluding salary year-wise during the last three years (INR in Lakhs)"
              )}
            </Typography>
            <FinancialYearField
              name={form3Infrastructure22.name}
              value={form3Infrastructure22.value}
              option={[
                "Total Revenue expenditure excluding salary (INR in Lakhs)",
              ]}
              label={t("Financial Year")}
              InputMode="decimal"
              Pattern="[0-9]*[.,]?[0-9]*"
            />

            <Typography sx={{ mt: 2 }}>
              {t(
                "3.2.3 Whether upgraded Libraries with specific resources are there to promote Multidisciplinary learning ?"
              )}
            </Typography>
            <FormControl component="fieldset">
              <YesNoField
                name={form3Infrastructure23.name}
                value={form3Infrastructure23.value}
              />
            </FormControl>
          </CardContent>
        </Card>
      </Grid>

      {/* 3.3 Research Resources */}
      <Grid item xs={12}>
        <Card variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("3.3 Research Resources")}
              </Typography>
            </Box>
            <Typography gutterBottom>
              {t(
                "Research resources available at the institution during the last three years"
              )}
            </Typography>
            <MultiSelectCheckboxField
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
                t("Multidisciplinary research centers/facilities"),
                t("Any other, please specify"),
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
              <Grid item>
                <Typography>
                  {t(
                    "3.4.1 Total available bandwidth of internet connection in the Institution (in MBPS) for the latest completed academic year"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form3Infrastructure4.name}
                    value={form3Infrastructure4.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
              <Grid item>
                <Typography sx={{ mt: 2 }}>
                  {t(
                    "3.4.2 Student-Computer ratio for the latest completed academic year"
                  )}
                </Typography>
              </Grid>
              <Grid item>
                <Typography>
                  {t(
                    "3.4.3 Number of desktops/laptops available for student’s usage"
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
                    name={form3Infrastructure42.name}
                    value={form3Infrastructure42.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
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
                {t("3.5 Divyangjan-friendly Facilities")}
              </Typography>
            </Box>
            <Typography gutterBottom>
              {t(
                "The institution has Divyangjan-friendly, barrier- free environment facilities like"
              )}
            </Typography>
            <MultiSelectCheckboxField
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
                t("website, screen-reading software, mechanized equipment"),
                t(
                  "Provision for enquiry and information: Human assistance, reader, scribe, soft copies of reading material."
                ),
              ]}
            />
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default InfrastructureATC;
