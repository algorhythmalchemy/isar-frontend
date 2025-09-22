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

import { getFacultyResources } from "../ISARAutonomousAPIServices";

import { useAuth } from "@/context/AuthContext";
import SupportingDocument from "@/components/InputFields/SuportingDocument";

const FacultyResourcesATC = ({ setCountValue, onFormLoadComplete }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [form2Faculty1, errorForm2Faculty1] = useField("form2Faculty1");
  const [form2Faculty2, errorForm2Faculty2] = useField("form2Faculty2");
  const [form2Faculty3, errorForm2Faculty3] = useField("form2Faculty3");
  const [form2Faculty4Doc, errorForm2Faculty4Doc] =
    useField("form2Faculty4Doc");
  const [form2Faculty5, errorForm2Faculty5] = useField("form2Faculty5");
  const [form2Faculty6, errorForm2Faculty6] = useField("form2Faculty6");
  const [form2Faculty7Doc, errorForm2Faculty7Doc] =
    useField("form2Faculty7Doc");
  const [form2Faculty8, errorForm2Faculty8] = useField("form2Faculty8");
  const [form2Faculty9, errorForm2Faculty9] = useField("form2Faculty9");
  const [form2Faculty10Doc, errorForm2Faculty10Doc] =
    useField("form2Faculty10Doc");
  const [form2Faculty12, errorForm2Faculty12] = useField("form2Faculty12");
  const [form2Faculty13Doc, errorForm2Faculty13Doc] =
    useField("form2Faculty13Doc");

  // New fields for 2.2.3
  const [form2Faculty14, errorForm2Faculty14] = useField("form2Faculty14");
  const [form2Faculty15, errorForm2Faculty15] = useField("form2Faculty15");

  // New fields for 2.3.3
  const [form2Faculty16, errorForm2Faculty16] = useField("form2Faculty16");
  const [form2Faculty17, errorForm2Faculty17] = useField("form2Faculty17");

  const handleAdd = (fieldName, questionId) => {
    const currentData = values[fieldName] || [];
    const updatedData = [
      ...currentData,
      { purpose: "", fileId: "", questionId: questionId },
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
      fetchFacultyResources();
    }
  }, [InstId]);

  const fetchFacultyResources = () => {
    getFacultyResources(InstId)
      .then((res) => {
        if (res) {
          setCountValue(3);
          onFormLoadComplete();

          setFieldValue(
            "form2Faculty3",
            res?.facultyQualityDoctoralDto
              ?.teachersWithDoctoralOrEquivalentCount ?? ""
          );
          setFieldValue(
            "form2Faculty4Doc",
            res?.facultyQualityDoctoralDto?.supportingDocuments || [
              {
                purpose: "",
                fileId: "",
                questionId: "2.2.1.2",
                previewUrl: "",
              },
            ]
          );

          setFieldValue(
            "form2Faculty6",
            res?.facultyQualityExperienceDto
              ?.totalFacultyTeachingExperienceYears ?? ""
          );
          setFieldValue(
            "form2Faculty7Doc",
            res?.facultyQualityExperienceDto?.supportingDocuments || [
              {
                purpose: "",
                fileId: "",
                questionId: "2.2.2.2",
                previewUrl: "",
              },
            ]
          );

          setFieldValue(
            "form2Faculty9",
            res?.facultyDevelopmentDto?.teachersInDevelopmentProgramsCount ?? ""
          );
          setFieldValue(
            "form2Faculty10Doc",
            res?.facultyDevelopmentDto?.supportingDocuments || [
              {
                purpose: "",
                fileId: "",
                questionId: "2.3.1.1",
                previewUrl: "",
              },
            ]
          );

          setFieldValue(
            "form2Faculty12",
            res?.facultyDevelopmentTrainingDto
              ?.facultySponsoredForTrainingCount ?? ""
          );
          setFieldValue(
            "form2Faculty13Doc",
            res?.facultyDevelopmentTrainingDto?.supportingDocuments || [
              {
                purpose: "",
                fileId: "",
                questionId: "2.3.2.1",
                previewUrl: "",
              },
            ]
          );
          setFieldValue(
            "form2Faculty15",
            res?.facultyQualityTeacherInvolveDto
              ?.totalFacultyTeachingMoreYears ?? ""
          );
          setFieldValue(
            "form2Faculty17",
            res?.facultyQualityFdpRelatedDto?.NoOfFacultyMembersAttendedFDP ??
              ""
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
      {/* 2.1 Faculty Student Ratio */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("2.1 Faculty-Student Ratio")}
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 2.2 Faculty Quality */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">{t("2.2 Faculty Quality")}</Typography>
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography gutterBottom>
                  {t(
                    "2.2.1 Percentage of teachers with doctoral degree and other eligibilities"
                  )}
                </Typography>
                <Typography gutterBottom>
                  {t(
                    "Percentage of full-time teachers with NET/SET/Ph.D./D.M/M.Ch./D.N.BSuperspeciality/LL.D/D.Sc./D.Litt. during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography gutterBottom>
                  {t(
                    "2.2.1.2 Number of full-time teachers with NET/SET/Ph.D./D.M/M.Ch./D.N.B Superspeciality /LL.D/D.Sc./D.Litt. during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form2Faculty3.name}
                    value={form2Faculty3.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography gutterBottom>
                  {t("2.2.2 Average Experience")}
                </Typography>
                <Typography gutterBottom>
                  {t(
                    "Average teaching experience of all the full-time teachers including their previous experience (Data to be provided only for the latest completed academic year, in number of years)"
                  )}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography gutterBottom>
                  {t(
                    "2.2.2.2 Total teaching experience of all the full-time teachers including their previous experience (for the latest completed academic year)"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form2Faculty6.name}
                    value={form2Faculty6.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography gutterBottom>
                  {t(
                    "2.2.3 Percentage of teachers involved in teaching more than one discipline"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form2Faculty14.name}
                    value={form2Faculty14.value}
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography gutterBottom>
                  {t(
                    "2.2.3.1 Number of teachers involved in teaching more than one discipline"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form2Faculty15.name}
                    value={form2Faculty15.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 2.3 Faculty Development */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {t("2.3 Faculty Development")}
                </Typography>
              </Box>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography gutterBottom>
                  {t(
                    "Percentage of faculty who attended orientation programme/ faculty development programmes and/or refresher courses (Govt. of India programmes organized by MMTTC, AICTE, UGC, ARPIT and similar organisations), during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography gutterBottom>
                  {t(
                    "2.3.1 Number of full-time teachers who attended orientation programme/ faculty development programmes and/or refresher courses (Govt. of India programmes organized by MMTTC, AICTE, UGC, ARPIT and similar organisations), during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form2Faculty9.name}
                    value={form2Faculty9.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography gutterBottom>
                  {t(
                    "2.3.2 Number of faculty members sponsored for industrial training, social sector projects, fellowships, etc. during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form2Faculty12.name}
                    value={form2Faculty12.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography gutterBottom>
                  {t(
                    "2.3.3 Percentage of faculty members sponsored to attend FDPs related to multi-disciplinarity focus areas"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form2Faculty16.name}
                    value={form2Faculty16.value}
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography gutterBottom>
                  {t(
                    "2.3.3.1 Number of faculty members sponsored to attend FDPs related to multi-disciplinarity focus areas"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form2Faculty17.name}
                    value={form2Faculty17.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default FacultyResourcesATC;
