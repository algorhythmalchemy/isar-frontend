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
import { useField, useFormikContext } from "formik";
import { useTranslation } from "react-i18next";

// import AutoFieldText from "@/components/InputFields/AutoFieldText";
import GlobalTemplateDownload from "@/components/GlobalTemplateDownload/GlobalTemplateDownload";
// import HelpTooltip from "@/components/InputFields/HelpTool";
import InputTextField from "@/components/InputFields/InputTextField";
import LevelTableField from "@/components/InputFields/LevelTableField";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";

import { getExtendedCurricularEngagements } from "../ISARTecAPIServices";
import { getAllDataFormNew } from "@/lib/axiosApiServices";
import { useAuth } from "@/context/AuthContext";
// import SupportingDocument from "@/components/InputFields/SuportingDocument";

const ExtendedCurricularTEC = ({ setCountValue }) => {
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

  // Document arrays
  const [form6Field6Doc, errorForm6Field6Doc] = useField("form6Field6Doc");

  // Nested object arrays
  const [form6Field7, errorForm6Field7] = useField("form6Field7");
  const [form6Field8, errorForm6Field8] = useField("form6Field8");
  const [form6Field8sports, errorform6Field8sports] =
    useField("form6Field8sports");

  // Another document array
  const [form6Field9Doc, errorForm6Field9Doc] = useField("form6Field9Doc");

  // More arrays
  const [form6Field10, errorForm6Field10] = useField("form6Field10");
  const [form6Field11, errorForm6Field11] = useField("form6Field11");
  const [form6Field12, errorForm6Field12] = useField("form6Field12");

  // ADD THESE NEW FIELD HOOKS FOR SECTIONS 6.4 AND 6.5
  const [form6Field4Activities, errorForm6Field4Activities] = useField(
    "form6Field4Activities"
  );
  const [form6Field5Community, errorForm6Field5Community] = useField(
    "form6Field5Community"
  );
  const [form6Field5Health, errorForm6Field5Health] =
    useField("form6Field5Health");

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
      fetchExtendedCurricular();
    }
  }, [InstId]);

  const fetchExtendedCurricular = () => {
    getAllDataFormNew(InstId, 6)
      .then((res) => {
        if (res) {
          setCountValue(6);

          setFieldValue(
            "form6Field7",
            res?.sportsParticipation?.percentageOfStudentParticipated
          );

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

          // ADD THESE NEW FIELD MAPPINGS
          // Map value education activities data if availabl

          setFieldValue(
            "form6Field4Activities",
            res?.valueEducation?.supportingDocuments === null
              ? []
              : res?.valueEducation?.supportingDocuments?.map((item) => ({
                  optionId: item?.optionId,
                  documents: item,
                }))
          );

          setFieldValue(
            "form6Field5Community",
            res?.sportsParticipation?.supportingDocuments === null
              ? []
              : res?.sportsParticipation?.supportingDocuments?.map((item) => ({
                  optionId: item?.optionId,
                  documents: item,
                }))
          );

          setFieldValue(
            "form6Field5Health",
            res?.communityAndHealth?.supportingDocuments === null
              ? []
              : res?.communityAndHealth?.supportingDocuments?.map((item) => ({
                  optionId: item?.optionId,
                  documents: item,
                }))
          );

          // Map community activities data if available
          // setFieldValue(
          //   "form6Field5Community",
          //   res?.communityAndHealth?.communityActivities || []
          // );

          // Map health activities data if available
          // setFieldValue(
          //   "form6Field5Health",
          //   res?.communityAndHealth?.healthActivities || []
          // );

          // if you still want the raw docs array
          setFieldValue(
            "form6Field6Doc",
            res?.valueEducation?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "6.4", previewUrl: "" },
            ]
          );

          setFieldValue("form6Field8sports", [
            res?.sportsParticipation?.participationData?.district,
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

          // other‑details field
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

          setFieldValue(
            "form6Field12",
            res?.communityAndHealth?.villageAdopted?.supportingDocuments ===
              null
              ? []
              : res?.communityAndHealth?.villageAdopted?.supportingDocuments?.map(
                  (item) => ({
                    optionId: item?.optionId,
                    documents: item,
                  })
                )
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
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                6.1 Domain-related Clubs and Activities
              </Typography>
              {/* <HelpTooltip title="Year of graduation of latest Batch" /> */}
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  Institution has established domain-related clubs
                </Typography>

                <MultiSelectCheckboxField
                  name="form6Field1"
                  value={form6Field1.value}
                  options={[
                    "Domain Clubs",
                    "Workshops, Seminars, any other activities conducted by the clubs",
                    "Participation of other institutions in such activities conducted by the clubs",
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                6.2 Cultural Clubs, Sports Clubs, Activities and Festivals
              </Typography>
              {/* <HelpTooltip title="Year of graduation of latest Batch" /> */}
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  6.2.1 Institution has established Cultural Clubs
                </Typography>

                <MultiSelectCheckboxField
                  name="form6Field2"
                  value={form6Field2.value}
                  options={[
                    "Cultural Clubs",
                    "Ek Bharat Shreshta Bharat, Cultural activities, any other activities/festivals conducted by the clubs",
                    "Participation of other institutions in the activities of the clubs",
                    "Involvement of Cultural/Professional organizations in the activities of the clubs",
                  ]}
                />
              </Grid>
            </Grid>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  6.2.2 Percentage of students who participated in sports events
                  organized by other institutions at the Inter-Collegiate
                  (University), District, State, Regional and National levels
                  during the last three years
                </Typography>
                <Typography variant="body1" gutterBottom>
                  6.2.2.1 Number of students who participated in sports
                </Typography>

                <LevelTableField
                  name="form6Field8sports"
                  value={values.form6Field8sports}
                  // CORRECTED: Match these keys to your data structure
                  fieldKeys={[
                    "interCollegiate",
                    "state",
                    "regional",
                    "national",
                  ]}
                  // CORRECTED: These are the headers for the data columns
                  colLabels={[
                    "Level",
                    "Inter-Collegiate (University) /District",
                    "State",
                    "Regional",
                    "National",
                  ]}
                  rowHeader="Number of students who participated"
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                6.3 Mental Well-being Clubs and Activities
              </Typography>
              {/* <HelpTooltip title="Attendance certificates of selected students' and faculty members may be sought during verification" /> */}
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  Activities or clubs involved in promoting mental well-being of
                  students/faculty/staff
                </Typography>

                <MultiSelectCheckboxField
                  name="form6Field3"
                  value={form6Field3.value}
                  options={[
                    "Yoga",
                    "Counselling",
                    "Meditation",
                    "Availability of trained counsellors",
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">6.4 Value Education </Typography>
              {/* <HelpTooltip title="Year of graduation of latest Batch" /> */}
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid>
                <Typography variant="h6">
                  Activities which focus on inculcating values, ethics, morals,
                  etc., during the last three years.
                </Typography>
                {/* FIXED: Changed from form6Field3 to form6Field4Activities */}
                <MultiSelectCheckboxField
                  name="form6Field4Activities"
                  value={form6Field4Activities.value}
                  options={[
                    "Courses on Value Education (credit)",
                    "Lectures/seminars on Value Education",
                    "Brainstorming and other regular practices related to lecture/seminars Value Educationion",
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            {/* <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                6.5 Sports Clubs/Teams and Activities
              </Typography>
              <HelpTooltip title="Random 5% sample (system generated) certificate of students' participation may be asked during validation" />
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  6.5 Community Related Activities
                </Typography>
                {/* <HelpTooltip title="Random 5% sample (system generated) certificate of students' participation may be asked during validation" /> */}
              </Box>
              {/* <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"6.5"}
                  attributeType={"affiliated"}
                />
              </Box> */}
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  6.5.1 Community focused social awareness activities conducted
                  by the institution on communities can be illustrated through
                </Typography>
                {/* FIXED: Changed from form6Field3 to form6Field5Community */}
                <MultiSelectCheckboxField
                  name="form6Field5Community"
                  value={form6Field5Community.value}
                  otherDetailsName="form6OtherCommunityDetails"
                  options={[
                    t("Improved gender ratio"),
                    t("Improved GER"),
                    t("Clean Village / Swachh Bharat"),
                    t("Disease-free village"),
                    t("Awareness on finiteness of resources"),
                    t("Constitutional awareness"),
                    t("Eco-friendly communities/villages"),
                    t("Improved literacy levels / NIPUN Bharat"),
                    t("Empowered women communities"),
                    t("School reach-out programmes"),
                    t("Energy literacy awareness"),
                    t("Electoral literacy"),
                    t("Any other, please specify"),
                  ]}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  6.5.2 Health and Hygiene-related activities
                </Typography>
                {/* FIXED: Changed from form6Field3 to form6Field5Health */}
                <MultiSelectCheckboxField
                  name="form6Field5Health"
                  value={form6Field5Health.value}
                  options={[
                    "Medical camps",
                    "Blood donation camps",
                    "Promoting village sports",
                    "Educating rural students",
                    "Preventive camps for disease / disorder",
                    "Awareness camps for disease / disorder",
                    "Sex education camp",
                    "Vaccination awareness",
                  ]}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default ExtendedCurricularTEC;
