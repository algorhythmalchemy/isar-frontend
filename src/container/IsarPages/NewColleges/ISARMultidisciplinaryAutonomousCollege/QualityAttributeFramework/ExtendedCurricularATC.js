import React, { useEffect } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import FormControl from "@mui/material/FormControl";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";

import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

import { useDispatch } from "react-redux";
import { useField, useFormikContext } from "formik";
import { useTranslation } from "react-i18next";

import AutoFieldText from "@/components/InputFields/AutoFieldText";
import GlobalTemplateDownload from "@/components/GlobalTemplateDownload/GlobalTemplateDownload";
import HelpTooltip from "@/components/InputFields/HelpTool";
import InputTextField from "@/components/InputFields/InputTextField";
import LevelTableField from "@/components/InputFields/LevelTableField";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import { getExtendedCurricularEngagements } from "../ISARAutonomousAPIServices";

import { useAuth } from "@/context/AuthContext";
import SupportingDocument from "@/components/InputFields/SuportingDocument";
import LevelTableFieldAutonomousGeneral from "@/components/InputFields/LevelTableFieldAutonomousGeneral";
import RadioGroup from "@mui/material/RadioGroup";
import Radio from "@mui/material/Radio";
import FormControlLabel from "@mui/material/FormControlLabel";

const ExtendedCurricularATC = ({ setCountValue, onFormLoadComplete }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [form6Field1, errorForm6Field1] = useField("form6Field1");
  const [form6Field2, errorForm6Field2] = useField("form6Field2");
  const [form6Field3, errorForm6Field3] = useField("form6Field3");
  const [form6Field4, errorForm6Field4] = useField("form6Field4");
  const [form6Field5, errorForm6Field5] = useField("form6Field5");

  const [form6Field6Doc, errorForm6Field6Doc] = useField("form6Field6Doc");

  const [form6Field7, errorForm6Field7] = useField("form6Field7");
  const [form6Field8, errorForm6Field8] = useField("form6Field8");

  const [form6Field9Doc, errorForm6Field9Doc] = useField("form6Field9Doc");

  const [form6Field10, errorForm6Field10] = useField("form6Field10");
  const [form6Field11, errorForm6Field11] = useField("form6Field11");
  const [form6Field12, errorForm6Field12] = useField("form6Field12");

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
      fetchExtendedCurricular();
    }
  }, [InstId]);

  const fetchExtendedCurricular = () => {
    getExtendedCurricularEngagements(InstId)
      .then((res) => {
        if (res) {
          setCountValue(6);
          onFormLoadComplete();

          setFieldValue(
            "form6Field1",
            res?.domainRelatedEngagements?.supportingDocuments === null
              ? []
              : res?.domainRelatedEngagements?.supportingDocuments?.map(
                  (item) => ({
                    optionId: item?.optionId,
                    documents: item,
                  })
                )
          );

          setFieldValue(
            "form6Field2",
            res?.culturalEngagements?.supportingDocuments === null
              ? []
              : res?.culturalEngagements?.supportingDocuments?.map((item) => ({
                  optionId: item?.optionId,
                  documents: item,
                }))
          );

          setFieldValue(
            "form6Field3",
            res?.mentalWellbeing?.supportingDocuments === null
              ? []
              : res?.mentalWellbeing?.supportingDocuments?.map((item) => ({
                  optionId: item?.optionId,
                  documents: item,
                }))
          );

          setFieldValue("form6Field4", res?.valueEducation?.coursesCount);
          setFieldValue(
            "form6Field5",
            res?.valueEducation?.lecturesSeminarsCount
          );

          setFieldValue(
            "form6Field6Doc",
            res?.valueEducation?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "6.4", previewUrl: "" },
            ]
          );

          setFieldValue("form6Field8", [
            res?.sportsParticipation?.participationData?.university,
            res?.sportsParticipation?.participationData?.state,
            res?.sportsParticipation?.participationData?.regional,
            res?.sportsParticipation?.participationData?.national,
          ]);

          setFieldValue(
            "form6Field9Doc",
            res?.sportsParticipation?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "6.5", previewUrl: "" },
            ]
          );

          setFieldValue(
            "form6Field10",
            res?.communityAndHealth?.supportingDocuments === null
              ? []
              : res?.communityAndHealth?.communityFocus?.supportingDocuments?.map(
                  (item) => ({
                    optionId: item?.optionId,
                    documents: item,
                  })
                )
          );

          setFieldValue(
            "form6OtherCommunityDetails",
            res?.communityAndHealth?.communityFocus?.otherCommunityDetails
          );

          setFieldValue(
            "form6Field11",
            res?.communityAndHealth?.supportingDocuments === null
              ? []
              : res?.communityAndHealth?.healthRelated?.supportingDocuments?.map(
                  (item) => ({
                    optionId: item?.optionId,
                    documents: item,
                  })
                )
          );

          // setFieldValue(
          //   "form6Field12",
          //   res?.communityAndHealth?.villageAdopted?.supportingDocuments ===
          //     null
          //     ? []
          //     : res?.communityAndHealth?.villageAdopted?.supportingDocuments?.map(
          //         (item) => ({
          //           optionId: item?.optionId,
          //           documents: item,
          //         })
          //       )
          // );
          setFieldValue(
            "form6Field12",
            res?.communityAndHealth?.adoption[0]?.optionId?.toString() || "0"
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
      {/* Domain-related Clubs, Activities and Festivals */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("6.1 Domain-related Clubs and Activities")}
              </Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t("Institution has established domain-related clubs")}
                </Typography>
                <MultiSelectCheckboxField
                  name="form6Field1"
                  value={form6Field1.value}
                  options={[
                    t("Domain Clubs"),
                    t("Multi-disciplinary Clubs"),
                    t(
                      "Hackathons, Workshops, Seminars, any other activities conducted by the clubs"
                    ),
                    t(
                      "Participation of other institutions in the activities of the clubs"
                    ),
                    t(
                      "Involvement of Industry/Professional bodies in the activities of the clubs"
                    ),
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* Cultural Clubs, Activities and Festivals */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("6.2 Cultural Clubs, Activities and Festivals")}
              </Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t("Institution has established cultural clubs")}
                </Typography>
                <MultiSelectCheckboxField
                  name="form6Field2"
                  value={form6Field2.value}
                  options={[
                    t("Cultural Clubs"),
                    t(
                      "Ek Bharat Shreshta Bharat, Cultural activities, any other activities/festivals conducted by the clubs"
                    ),
                    t(
                      "Participation of other institutions in the activities of the clubs"
                    ),
                    t(
                      "Involvement of Cultural/Professional organizations in the activities of the clubs"
                    ),
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* Mental Well-being Clubs and Activities */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("6.3 Mental Well-being Clubs and Activities")}
              </Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "Clubs and activities involved in promoting mental well-being of students/faculty/staff"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  name="form6Field3"
                  value={form6Field3.value}
                  options={[
                    t("Yoga"),
                    t("Counselling"),
                    t("Meditation"),
                    t("Mentoring"),
                    t("Availability of trained counsellors"),
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* Value Education */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">{t("6.4 Value Education")}</Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid item>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "Activities which focus on inculcating values, ethics, morals, etc., during the last three years."
                  )}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "6.4.1 Number of courses on Value Education (credit/non-credit) during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form6Field4.name}
                    value={form6Field4.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "6.4.2 Number of lectures/seminars on Value Education during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form6Field5.name}
                    value={form6Field5.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* Sports Clubs/Teams and Activities*/}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {t("6.5 Sports Clubs/Teams and Activities")}
                </Typography>
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "Percentage of students who participated in sports events organized by other institutions at the University, State, Regional and National levels during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "6.5.1 Number of students who participated in sports events organized by other institutions at the University, State, Regional and National levels year-wise during the last three years"
                  )}
                </Typography>
                {/* <LevelTableField
                  name="form6Field8"
                  value={values.form6Field8}
                  fieldKeys={["year1", "year2", "year3"]}
                  colLabels={[
                    t("Level"),
                    t("State"),
                    t("Regional"),
                    t("National"),
                  ]}
                  rowHeader={t("Number of students who participated")}
                /> */}
                <LevelTableFieldAutonomousGeneral
                  name="form6Field8"
                  value={form6Field8.value}
                  // CORRECTED: Match these keys to your data structure
                  fieldKeys={["university", "state", "regional", "national"]}
                  // CORRECTED: These are the headers for the data columns
                  colLabels={[
                    "Level",
                    "University",
                    "State (2024-2025",
                    "Regional (2023-2024)",
                    "National (2022-2023)",
                  ]}
                  rowHeader="Number of students who participated"
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* Community Focused Activities */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("6.6 Community Focused Activities")}
              </Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "6.6.1 Community focused social awareness activities conducted by the institution can be illustrated through"
                  )}
                </Typography>
                <MultiSelectCheckboxField
                  name="form6Field10"
                  value={form6Field10.value}
                  otherDetailsName={"form6OtherCommunityDetails"}
                  options={[
                    t(
                      "Multidisciplinary focused environmental Sustainability Projects"
                    ),
                    t("Improved gender ratio"),
                    t("Improved GER"),
                    t("Clean Village"),
                    t("Disease-free village"),
                    t("Awareness on finiteness of resources"),
                    t("Constitutional awareness"),
                    t("Eco-friendly communities/villages"),
                    t("Improved literacy levels"),
                    t("Empowered women communities"),
                    t("School reach-out programmes"),
                    t("Energy literacy awareness"),
                    t("Electoral literacy"),
                    t("Any other, please specify"),
                  ]}
                  QuestionId="6.6.1"
                />
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t("6.6.2 Health and Hygiene-related activities")}
                </Typography>
                <MultiSelectCheckboxField
                  name="form6Field11"
                  value={form6Field11.value}
                  options={[
                    t("Medical camps"),
                    t("Blood donation camps"),
                    t("Promoting village sports"),
                    t("Educating rural students"),
                  ]}
                  QuestionId="6.6.2"
                />
              </Grid>
              {/* <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  6.6.3
                </Typography>
                <MultiSelectCheckboxField
                  name="form6Field12"
                  value={form6Field12.value}
                  options={[t("Adoption of villages (such as UBA)")]}
                  QuestionId="6.6.3"
                />
              </Grid> */}
              <Grid size={{ xs: 12 }}>
                <FormControl component="fieldset">
                  <Typography variant="body1" gutterBottom>
                    6.6.3 {t("Adoption of villages (such as UBA)")}
                  </Typography>
                  <RadioGroup
                    row
                    aria-label="form6Field12"
                    name="form6Field12"
                    value={form6Field12.value}
                    onChange={(event) => {
                      setFieldValue("form6Field12", event.target.value);
                    }}
                  >
                    <FormControlLabel
                      value="yes"
                      control={<Radio />}
                      label={t("Yes")}
                    />
                    <FormControlLabel
                      value="no"
                      control={<Radio />}
                      label={t("No")}
                    />
                  </RadioGroup>
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default ExtendedCurricularATC;
