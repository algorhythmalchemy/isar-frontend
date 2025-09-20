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

  const [form2FacultyRes223, errorForm2FacultyRes223] =
    useField("form2FacultyRes223");
  const [form2FacultyRes2231, errorForm2FacultyRes2231] =
    useField("form2FacultyRes2231");

  const [form2Faculty8, errorForm2Faculty8] = useField("form2Faculty8");
  const [form2Faculty9, errorForm2Faculty9] = useField("form2Faculty9");
  const [form2Faculty10Doc, errorForm2Faculty10Doc] =
    useField("form2Faculty10Doc");
  // const [form2Faculty11, errorForm2Faculty11] = useField("form2Faculty11");
  const [form2Faculty12, errorForm2Faculty12] = useField("form2Faculty12");
  const [form2Faculty13Doc, errorForm2Faculty13Doc] =
    useField("form2Faculty13Doc");

  const [form2FacultyRes233, errorForm2FacultyRes233] =
    useField("form2FacultyRes233");
  const [form2FacultyRes2331, errorForm2FacultyRes2331] =
    useField("form2FacultyRes2331");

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
      updated.splice(idx, 1); // remove item at index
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

          // 2.1 Faculty-Student Ratio
          // setFieldValue("form2Faculty1", res?.facultyStudentRatio || "");

          // 2.2 Faculty Quality
          // 2.2.1 Percentage of teachers with doctoral degrees
          // setFieldValue(
          //   "form2Faculty2",
          //   res?.facultyQualityDoctoralDto
          //     ?.teachersWithDoctoralOrEquivalentPercentage || ""
          // );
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
                questionId: "2.2.1.1",
                previewUrl: "",
              },
            ]
          );

          // 2.2.2 Average Experience
          // setFieldValue(
          //   "form2Faculty5",
          //   res?.facultyQualityExperienceDto?.averageExperienceYears || ""
          // );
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
                questionId: "2.2.2.1",
                previewUrl: "",
              },
            ]
          );

          // 2.2.3 Industry/Research Experience
          setFieldValue(
            "form2FacultyRes2231",
            res?.facultyQualityResearchExpDto?.teachersWithIndustryOrResearchExperienceCount ?? ""
          );

          // 2.3 Faculty Development
          // 2.3.1 Teachers in development programs
          // setFieldValue(
          //   "form2Faculty8",
          //   res?.facultyDevelopmentDto
          //     ?.teachersInDevelopmentProgramsPercentage || ""
          // );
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

          // 2.3.2 Faculty Sponsored for Training
          // setFieldValue(
          //   "form2Faculty11",
          //   res?.facultyDevelopmentTrainingDto
          //     ?.facultySponsoredForTrainingPercentage || ""
          // );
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

          // 2.3.3 Programs with Research Focus
          setFieldValue(
            "form2FacultyRes2331",
            res?.facultyDevelopmentResearchDto?.teachersInResearchProgramsCount ?? ""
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
      {/* 2.1 Faculty Student Ratio */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("2.1 Faculty-Student Ratio")}
              </Typography>
              {/* <HelpTooltip title="Year of graduation of latest Batch" /> */}
            </Box>
            {/* <FormControl component="fieldset">
              <AutoFieldText
                name={form2Faculty1.name}
                value={form2Faculty1.value}
                label={""}
              />
            </FormControl> */}
          </CardContent>
        </Card>
      </Grid>

      {/* 2.2 Faculty Quality */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">{t("2.2 Faculty Quality")}</Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        "“Without repeat count” means one full-time teacher to be counted only once during the last three years",
                        "Previous experience of the teachers may be considered",
                        "Honorary Doctorate Degrees are not to be included/considered",
                        "Provisional Degree Certificate may be considered wherever Degree Certificate has not been not awarded",
                        "Certified list of teachers with their total industrial/ corporate/ professional/ research experience attested by the competent authority",
                        "Faculty with Research experience means- faculty with funded projects, PDF, experience from research organisation/institutes",
                      ].map((item, index) => (
                        <li key={index}>{t(item)}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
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
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "2.2.1.1 Number of full-time teachers with NET/SET/Ph.D./D.M/M.Ch./D.N.B Superspeciality /LL.D/D.Sc./D.Litt. during the last three years"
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

              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t("2.2.2 Average Experience")}
                </Typography>
                <Typography gutterBottom>
                  {t(
                    "Average teaching experience of all the full-time teachers including their previous experience (Data to be provided only for the latest completed academic year, in number of years)"
                  )}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "2.2.2.1 Total teaching experience of all the full-time teachers including their previous experience (for the latest completed academic year)"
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

              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "2.2.3 Percentage of teachers having Industry/Research Experience during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "2.2.3.1 Number of full-time teachers having Industry/Research Experience during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form2FacultyRes2231.name}
                    value={form2FacultyRes2231.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 2.3 Faculty Development */}
      <Grid size={{ xs: 12 }}>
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
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        "Random 5% sample (system generated) e-copies of certificate for completing training programme etc. may be sought during verification",
                        "One teacher attending more than one professional development programme / industrial training in a year to be counted as one only",
                      ].map((item, index) => (
                        <li key={index}>{t(item)}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "Percentage of faculty who attended orientation programme/ faculty development programmes and/or refresher courses (Govt. of India programmes organized by MMTTC, AICTE, UGC, ARPIT and similar organisations), faculty sponsored for industrial training, social sector projects, fellowships, etc. during the last three years."
                  )}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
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

              <Grid size={{ xs: 12 }}>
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

              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "2.3.3 Percentage of faculty who attended programs with research focus during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "2.3.3.1 Number of full-time teachers who attended programs with research focus during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form2FacultyRes2331.name}
                    value={form2FacultyRes2331.value}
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
