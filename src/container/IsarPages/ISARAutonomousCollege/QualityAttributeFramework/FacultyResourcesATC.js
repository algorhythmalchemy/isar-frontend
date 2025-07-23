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
import SuportingDocument from "@/components/InputFields/SuportingDocument";

import { getFacultyResources } from "../ISARAutonomousAPIServices";

import { useAuth } from "@/context/AuthContext";

const FacultyResourcesATC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [form2faculty1, errorForm2faculty1] = useField("form2faculty1");
  const [form2faculty2, errorForm2faculty2] = useField("form2faculty2");
  const [form2faculty3, errorForm2faculty3] = useField("form2faculty3");
  const [form2faculty4Doc, errorForm2faculty4Doc] =
    useField("form2faculty4Doc");
  const [form2faculty5, errorForm2faculty5] = useField("form2faculty5");
  const [form2faculty6, errorForm2faculty6] = useField("form2faculty6");
  const [form2faculty7Doc, errorForm2faculty7Doc] =
    useField("form2faculty7Doc");
  const [form2faculty8, errorForm2faculty8] = useField("form2faculty8");
  const [form2faculty9, errorForm2faculty9] = useField("form2faculty9");
  const [form2faculty10Doc, errorForm2faculty10Doc] =
    useField("form2faculty10Doc");
  const [form2faculty11, errorForm2faculty11] = useField("form2faculty11");
  const [form2faculty12, errorForm2faculty12] = useField("form2faculty12");
  const [form2faculty13Doc, errorForm2faculty13Doc] =
    useField("form2faculty13Doc");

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
          // 2.1 Faculty-Student Ratio
          setFieldValue("form2faculty1", res?.facultyStudentRatio || "");

          // 2.2 Faculty Quality
          // 2.2.1 Percentage of teachers with doctoral degrees
          setFieldValue(
            "form2faculty2",
            res?.facultyQualityDoctoralDto
              ?.teachersWithDoctoralOrEquivalentPercentage || ""
          );
          setFieldValue(
            "form2faculty3",
            res?.facultyQualityDoctoralDto
              ?.teachersWithDoctoralOrEquivalentCount || ""
          );
          setFieldValue(
            "form2faculty4Doc",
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
          setFieldValue(
            "form2faculty5",
            res?.facultyQualityExperienceDto?.averageExperienceYears || ""
          );
          setFieldValue(
            "form2faculty6",
            res?.facultyQualityExperienceDto
              ?.totalFacultyTeachingExperienceYears || ""
          );
          setFieldValue(
            "form2faculty7Doc",
            res?.facultyQualityExperienceDto?.supportingDocuments || [
              {
                purpose: "",
                fileId: "",
                questionId: "2.2.2.1",
                previewUrl: "",
              },
            ]
          );

          // 2.3 Faculty Development
          // 2.3.1 Teachers in development programs
          setFieldValue(
            "form2faculty8",
            res?.facultyDevelopmentDto
              ?.teachersInDevelopmentProgramsPercentage || ""
          );
          setFieldValue(
            "form2faculty9",
            res?.facultyDevelopmentDto?.teachersInDevelopmentProgramsCount || ""
          );
          setFieldValue(
            "form2faculty10Doc",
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
          //   "form2faculty11",
          //   res?.facultyDevelopmentTrainingDto
          //     ?.facultySponsoredForTrainingPercentage || ""
          // );
          setFieldValue(
            "form2faculty12",
            res?.facultyDevelopmentTrainingDto
              ?.facultySponsoredForTrainingCount || ""
          );
          setFieldValue(
            "form2faculty13Doc",
            res?.facultyDevelopmentTrainingDto?.supportingDocuments || [
              {
                purpose: "",
                fileId: "",
                questionId: "2.3.2.1",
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
            <FormControl component="fieldset">
              <AutoFieldText
                name={form2faculty1.name}
                value={form2faculty1.value}
                label={""}
              />
            </FormControl>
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
            {/* <Box sx={{ display: "flex" }}>
              <Typography variant="h6">{t("2.2 Faculty Quality")}</Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "“Without repeat count” means one full-time teacher to be counted only once during the last three years",
                      "Previous experience of the teachers may be considered",
                      "Honorary Doctorate Degrees are not to be included",
                      "Provisional Degree Certificate may be considered wherever Degree Certificate has not been not awarded",
                      "Certified list of teachers with their total industrial/ corporate/ professional/ research experience attested by the competent authority",
                    ].map((item, index) => (
                      <li key={index}>{t(item)}</li>
                    ))}
                  </ul>
                }
              />
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">{t("2.2 Faculty Quality")}</Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        "“Without repeat count” means one full-time teacher to be counted only once during the last three years",
                        "Previous experience of the teachers may be considered",
                        "Honorary Doctorate Degrees are not to be included",
                        "Provisional Degree Certificate may be considered wherever Degree Certificate has not been not awarded",
                        "Certified list of teachers with their total industrial/ corporate/ professional/ research experience attested by the competent authority",
                      ].map((item, index) => (
                        <li key={index}>{t(item)}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"2.2"}
                  attributeType={"autonomous"}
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
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form2faculty2.name}
                    value={form2faculty2.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "2.2.1.1 Number of full-time teachers with NET/SET/Ph.D./D.M/M.Ch./D.N.B Superspeciality /LL.D/D.Sc./D.Litt. during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form2faculty3.name}
                    value={form2faculty3.value}
                    label={t("Please Enter Number")}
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
                          "List of teachers with qualifications and their total experience, certified by the competent authority",
                          "Random 5% sample (system generated) copies of doctoral degree and similar qualifications, certificates of faculty members may be sought during verification",
                        ].map((item, index) => (
                          <li key={index}>{t(item)}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                {form2faculty4Doc.value?.map((item, idx) => (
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
                      nameFile={`form2faculty4Doc[${idx}].fileId`}
                      namepreviewUrl={`form2faculty4Doc[${idx}].previewUrl`}
                      namePurpose={`form2faculty4Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={2}
                      title="Choose a file"
                      placeholder="Choose a file"
                      onChange={(file) => {
                        const updated = form2faculty4Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(saveStep({ form2faculty4Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form2faculty4Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(saveStep({ form2faculty4Doc: updated }));
                      }}
                    />
                    {/* 2. Always show a remove button for every item */}
                    {form2faculty4Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemove("form2faculty4Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === form2faculty4Doc.value.length - 1 &&
                      form2faculty4Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleAdd("form2faculty4Doc", "2.2.1.1")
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
                <Typography gutterBottom>
                  {t("2.2.2 Average Experience")}
                </Typography>
                <Typography gutterBottom>
                  {t(
                    "Average teaching experience of all the full-time teachers including their previous experience (Data to be provided only for the latest completed academic year, in number of years)"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form2faculty5.name}
                    value={form2faculty5.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "2.2.2.1 Total teaching experience of all the full-time teachers including their previous experience (for the latest completed academic year)"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form2faculty6.name}
                    value={form2faculty6.value}
                    label={t("Please Enter Number")}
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
                          "List of teachers with qualifications and their total experience, certified by the competent authority",
                          "Random 5% sample (system generated) copies of doctoral degree and similar qualifications, certificates of faculty members may be sought during verification",
                        ].map((item, index) => (
                          <li key={index}>{t(item)}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                {form2faculty7Doc.value?.map((item, idx) => (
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
                      nameFile={`form2faculty7Doc[${idx}].fileId`}
                      namepreviewUrl={`form2faculty7Doc[${idx}].previewUrl`}
                      namePurpose={`form2faculty7Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Choose a file"
                      onChange={(file) => {
                        const updated = form2faculty7Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(saveStep({ form2faculty7Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form2faculty7Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(saveStep({ form2faculty7Doc: updated }));
                      }}
                    />
                    {/* 2. Always show a remove button for every item */}
                    {form2faculty7Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemove("form2faculty7Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === form2faculty7Doc.value.length - 1 &&
                      form2faculty7Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleAdd("form2faculty7Doc", "2.2.2.1")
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

      {/* 2.2 Faculty Development */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            {/* <Box sx={{ display: "flex" }}>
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
            </Box> */}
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
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"2.3"}
                  attributeType={"autonomous"}
                />
              </Box>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {
                    "Percentage of faculty who attended orientation programme/ faculty development programmes and/or refresher courses (Govt. of India programmes organized by MMTTC, AICTE, UGC, ARPIT and similar organisations), during the last three years"
                  }
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form2faculty8.name}
                    value={form2faculty8.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "2.3.1 Number of full-time teachers who attended orientation programme/ faculty development programmes and/or refresher courses (Govt. of India programmes organized by MMTTC, AICTE, UGC, ARPIT and similar organisations), during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form2faculty9.name}
                    value={form2faculty9.value}
                    label={t("Please Enter Number")}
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
                          "List of faculty members who have attended Orientation programme/ faculty development programmes and/or refresher courses (Govt. of India programme such as MMTTC, AICTE, UGC, ARPIT and similar courses of minimum three days offline/online) certified by the competent authority",
                          "List of faculty members sponsored along with the letter of sponsorship for industrial training, social sector projects, fellowships etc. certified by the competent authority",
                        ].map((item, index) => (
                          <li key={index}>{t(item)}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                {form2faculty10Doc.value?.map((item, idx) => (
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
                      nameFile={`form2faculty10Doc[${idx}].fileId`}
                      namepreviewUrl={`form2faculty10Doc[${idx}].previewUrl`}
                      namePurpose={`form2faculty10Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Choose a file"
                      onChange={(file) => {
                        const updated = form2faculty10Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(saveStep({ form2faculty10Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form2faculty10Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(saveStep({ form2faculty10Doc: updated }));
                      }}
                    />
                    {/* 2. Always show a remove button for every item */}
                    {form2faculty10Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemove("form2faculty10Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === form2faculty10Doc.value.length - 1 &&
                      form2faculty10Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleAdd("form2faculty10Doc", "2.3.1.1")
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

              {/* <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "2.3.2 Percentage of faculty sponsored for industrial training, social sector projects, fellowships, etc. during the last three years)"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form2faculty11.name}
                    value={form2faculty11.value}
                  />
                </FormControl>
              </Grid> */}

              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "2.3.2 Number of faculty members sponsored for industrial training, social sector projects, fellowships, etc. during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form2faculty12.name}
                    value={form2faculty12.value}
                    label={t("Please Enter Number")}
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
                          "List of faculty members who have attended Orientation programme/ faculty development programmes and/or refresher courses (Govt. of India programme such as MMTTC, AICTE, UGC, ARPIT and similar courses of minimum three days offline/online) certified by the competent authority",
                          "List of faculty members sponsored along with the letter of sponsorship for industrial training, social sector projects, fellowships etc. certified by the competent authority",
                        ].map((item, index) => (
                          <li key={index}>{t(item)}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                {form2faculty13Doc.value?.map((item, idx) => (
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
                      nameFile={`form2faculty13Doc[${idx}].fileId`}
                      namepreviewUrl={`form2faculty13Doc[${idx}].previewUrl`}
                      namePurpose={`form2faculty13Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Choose a file"
                      onChange={(file) => {
                        const updated = form2faculty13Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(saveStep({ form2faculty13Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form2faculty13Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(saveStep({ form2faculty13Doc: updated }));
                      }}
                    />
                    {form2faculty13Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemove("form2faculty13Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                    {idx === form2faculty13Doc.value.length - 1 &&
                      form2faculty13Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleAdd("form2faculty13Doc", "2.3.2.1")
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
    </Grid>
  );
};

export default FacultyResourcesATC;
