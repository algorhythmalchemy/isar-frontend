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

import { getFacultyResources } from "../ISARAffiliateAPIServices";

import { useAuth } from "@/context/AuthContext";

const FacultyResourcesAC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [facultyRatio, errorFacultyRatio] = useField("facultyRatio");
  const [
    facultyTeachersWithDoctoralOrEquivalentPercentage,
    errorFacultyTeachersWithDoctoralOrEquivalentPercentage,
  ] = useField("facultyTeachersWithDoctoralOrEquivalentPercentage");
  const [
    facultyTeachersWithDoctoralOrEquivalentCount,
    errorFacultyTeachersWithDoctoralOrEquivalentCount,
  ] = useField("facultyTeachersWithDoctoralOrEquivalentCount");

  // For array fields, you can still use useField to hook into the array as a whole
  const [facultyQualityDoctoralDoc1, errorFacultyQualityDoctoralDoc1] =
    useField("facultyQualityDoctoralDoc1");
  const [facultyAverageExperienceYears, errorFacultyAverageExperienceYears] =
    useField("facultyAverageExperienceYears");
  const [
    facultyTotalFacultyTeachingExperienceYears,
    errorFacultyTotalFacultyTeachingExperienceYears,
  ] = useField("facultyTotalFacultyTeachingExperienceYears");
  const [facultyQualityExperienceDoc2, errorFacultyQualityExperienceDoc2] =
    useField("facultyQualityExperienceDoc2");
  const [
    facultyTeachersInDevelopmentProgramsPercentage,
    errorFacultyTeachersInDevelopmentProgramsPercentage,
  ] = useField("facultyTeachersInDevelopmentProgramsPercentage");
  const [
    FacultyTeachersInDevelopmentProgramsCount,
    errorFacultyTeachersInDevelopmentProgramsCount,
  ] = useField("FacultyTeachersInDevelopmentProgramsCount");
  const [facultyDevelopmentDoc, errorFacultyDevelopmentDoc] = useField(
    "facultyDevelopmentDoc"
  );
  const [
    facultySponsoredForTrainingPercentage,
    errorFacultySponsoredForTrainingPercentage,
  ] = useField("facultySponsoredForTrainingPercentage");
  const [
    facultySponsoredForTrainingCount,
    errorFacultySponsoredForTrainingCount,
  ] = useField("facultySponsoredForTrainingCount");
  const [facultyDevelopmentTrainingDoc2, errorFacultyDevelopmentTrainingDoc2] =
    useField("facultyDevelopmentTrainingDoc2");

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

  const fetchFacultyResources = async () => {
    try {
      const data = await getFacultyResources(InstId);
      if (data) {
        // Faculty-Student Ratio

        setFieldValue("facultyRatio", data?.facultyStudentRatio || 0);

        setFieldValue(
          "facultyTeachersWithDoctoralOrEquivalentCount",
          data?.facultyQualityDoctoralDto?.teachersWithDoctoralOrEquivalentCount
        );
        setFieldValue(
          "facultyTeachersWithDoctoralOrEquivalentPercentage",
          data?.facultyQualityDoctoralDto
            ?.teachersWithDoctoralOrEquivalentPercentage || 0
        );
        setFieldValue(
          "facultyQualityDoctoralDoc1",
          data?.facultyQualityDoctoralDto?.supportingDocuments
        );

        setFieldValue(
          "facultyTotalFacultyTeachingExperienceYears",
          data?.facultyQualityExperienceDto?.totalFacultyTeachingExperienceYears
        );
        setFieldValue(
          "facultyAverageExperienceYears",
          data?.facultyQualityExperienceDto?.averageExperienceYears || 0
        );
        setFieldValue(
          "facultyQualityExperienceDoc2",
          data?.facultyQualityExperienceDto?.supportingDocuments
        );

        setFieldValue(
          "FacultyTeachersInDevelopmentProgramsCount",
          data?.facultyDevelopmentDto?.teachersInDevelopmentProgramsCount || 0
        );
        setFieldValue(
          "facultyTeachersInDevelopmentProgramsPercentage",
          data?.facultyDevelopmentDto
            ?.teachersInDevelopmentProgramsPercentage || 0
        );
        setFieldValue(
          "facultyDevelopmentDoc",
          data?.facultyDevelopmentDto?.supportingDocuments || 0
        );

        setFieldValue(
          "facultySponsoredForTrainingCount",
          data?.facultyDevelopmentTrainingDto
            ?.facultySponsoredForTrainingCount || 0
        );
        setFieldValue(
          "facultySponsoredForTrainingPercentage",
          data?.facultyDevelopmentTrainingDto
            ?.facultySponsoredForTrainingPercentage || 0
        );
        setFieldValue(
          "facultyDevelopmentTrainingDoc2",
          data?.facultyDevelopmentTrainingDto?.supportingDocuments || 0
        );
      } else {
        console.error("No data found");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Grid container direction="column" spacing={3}>
      {/* 2.1 Outcome-based curriculum */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">2.1 Faculty-Student Ratio</Typography>
            </Box>

            <FormControl component="fieldset">
              <AutoFieldText
                name={facultyRatio.name}
                value={facultyRatio.value}
              />
            </FormControl>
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
            {/* <Box sx={{ display: "flex" }}>
              <Typography variant="h6">2.2 Faculty Quality</Typography>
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
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                }
              />
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">2.2 Faculty Quality</Typography>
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
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"2.2"}
                  attributeType={"affiliated"}
                />
              </Box>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  2.2.1 Percentage of teachers with doctoral degree and similar
                  qualifications
                </Typography>
                <Typography sx={{ mb: 1 }}>
                  Percentage of full-time teachers with Ph.D./D.M/M.Ch./D.N.B
                  Superspeciality/ LL.D/ D.Sc./ D.Litt./NET/SET during the last
                  three years
                </Typography>

                <FormControl component="fieldset">
                  <AutoFieldText
                    name={
                      facultyTeachersWithDoctoralOrEquivalentPercentage.name
                    }
                    value={
                      facultyTeachersWithDoctoralOrEquivalentPercentage.value
                    }
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  2.2.1.1 Number of full-time teachers with
                  Ph.D./D.M/M.Ch./D.N.B Superspeciality
                  /LL.D/D.Sc./D.Litt./NET/SET during the last three years
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={facultyTeachersWithDoctoralOrEquivalentCount.name}
                    value={facultyTeachersWithDoctoralOrEquivalentCount.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "List of teachers with qualifications and their total experience, certified by the competent authority",
                          "Random 5% sample (system generated) copies of doctoral degree and similar qualifications, certificates of faculty members may be sought during verification",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {facultyQualityDoctoralDoc1.value?.map((item, idx) => (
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
                      nameFile={`facultyQualityDoctoralDoc1[${idx}].fileId`}
                      namepreviewUrl={`facultyQualityDoctoralDoc1[${idx}].previewUrl`}
                      namePurpose={`facultyQualityDoctoralDoc1[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={2}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = facultyQualityDoctoralDoc1.value.map(
                          (d, i) => (i === idx ? { ...d, fileId: file } : d)
                        );
                        dispatch(
                          setCollegeAfStep({
                            facultyQualityDoctoralDoc1: updated,
                          })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = facultyQualityDoctoralDoc1.value.map(
                          (d, i) => (i === idx ? { ...d, purpose: desc } : d)
                        );
                        dispatch(
                          setCollegeAfStep({
                            facultyQualityDoctoralDoc1: updated,
                          })
                        );
                      }}
                    />

                    {/* 2. Always show a remove button for every item */}
                    {facultyQualityDoctoralDoc1.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() =>
                          handleRemove("facultyQualityDoctoralDoc1", idx)
                        }
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === facultyQualityDoctoralDoc1.value.length - 1 &&
                      facultyQualityDoctoralDoc1.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleAdd("facultyQualityDoctoralDoc1", "2.2.1.1")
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
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>2.2.2 Average Experience</Typography>
                <Typography sx={{ mb: 1 }}>
                  Average teaching experience of all the full-time teachers
                  including their previous experience (Data to be provided only
                  for the latest completed academic year, in number of years)
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={facultyAverageExperienceYears.name}
                    value={facultyAverageExperienceYears.value}
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  2.2.2.1 Total teaching experience of all the full-time
                  teachers including their previous experience for the latest
                  completed academic year
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={facultyTotalFacultyTeachingExperienceYears.name}
                    value={facultyTotalFacultyTeachingExperienceYears.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "List of teachers with qualifications and their total experience, certified by the competent authority",
                          "Random 5% sample (system generated) copies of doctoral degree and similar qualifications, certificates of faculty members may be sought during verification",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {facultyQualityExperienceDoc2.value?.map((item, idx) => (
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
                      nameFile={`facultyQualityExperienceDoc2[${idx}].fileId`}
                      namepreviewUrl={`facultyQualityExperienceDoc2[${idx}].previewUrl`}
                      namePurpose={`facultyQualityExperienceDoc2[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = facultyQualityExperienceDoc2.value.map(
                          (d, i) => (i === idx ? { ...d, fileId: file } : d)
                        );
                        dispatch(
                          setCollegeAfStep({
                            facultyQualityExperienceDoc2: updated,
                          })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = facultyQualityExperienceDoc2.value.map(
                          (d, i) => (i === idx ? { ...d, purpose: desc } : d)
                        );
                        dispatch(
                          setCollegeAfStep({
                            facultyQualityExperienceDoc2: updated,
                          })
                        );
                      }}
                    />

                    {/* 2. Always show a remove button for every item */}
                    {facultyQualityExperienceDoc2.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() =>
                          handleRemove("facultyQualityExperienceDoc2", idx)
                        }
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === facultyQualityExperienceDoc2.value.length - 1 &&
                      facultyQualityExperienceDoc2.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleAdd("facultyQualityExperienceDoc2", "2.2.2.1")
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

      {/* 2.2 Faculty Quality */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            {/* <Box sx={{ display: "flex" }}>
              <Typography variant="h6">2.3 Faculty Development</Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "Random 5% sample (system generated) e-copies of certificate for completing training programme etc. may be sought during verification",
                      "One teacher attending more than one professional development programme / industrial training in a year to be counted as one only",
                    ].map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                }
              />
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">2.3 Faculty Development</Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        "Random 5% sample (system generated) e-copies of certificate for completing training programme etc. may be sought during verification",
                        "One teacher attending more than one professional development programme / industrial training in a year to be counted as one only",
                      ].map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"2.3"}
                  attributeType={"affiliated"}
                />
              </Box>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  2.3.1 Percentage of faculty who attended orientation
                  programme/ faculty development programmes and/or refresher
                  courses (Govt. of India programmes organized by MMTTC, AICTE,
                  UGC, ARPIT and similar organisations), during the last three
                  years
                </Typography>

                <FormControl component="fieldset">
                  <AutoFieldText
                    name={facultyTeachersInDevelopmentProgramsPercentage.name}
                    value={facultyTeachersInDevelopmentProgramsPercentage.value}
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  2.3.1.1 Number of full-time teachers who attended orientation
                  programme/ faculty development programmes and/or refresher
                  courses (Govt. of India programmes organized by MMTTC, AICTE,
                  UGC, ARPIT and similar organisations), during the last three
                  years
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={FacultyTeachersInDevelopmentProgramsCount.name}
                    value={FacultyTeachersInDevelopmentProgramsCount.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "List of faculty members who have attended Orientation programme/ faculty development programmes and/or refresher courses (Govt. of India programme such as MMTTC, AICTE, UGC, ARPIT and similar courses of minimum three days offline/online) certified by the competent authority",
                          "List of faculty members sponsored along with the letter of sponsorship for industrial training, social sector projects, fellowships etc. certified by the competent authority",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {facultyDevelopmentDoc.value?.map((item, idx) => (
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
                      nameFile={`facultyDevelopmentDoc[${idx}].fileId`}
                      namepreviewUrl={`facultyDevelopmentDoc[${idx}].previewUrl`}
                      namePurpose={`facultyDevelopmentDoc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = facultyDevelopmentDoc.value.map(
                          (d, i) => (i === idx ? { ...d, fileId: file } : d)
                        );
                        dispatch(
                          setCollegeAfStep({ facultyDevelopmentDoc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = facultyDevelopmentDoc.value.map(
                          (d, i) => (i === idx ? { ...d, purpose: desc } : d)
                        );
                        dispatch(
                          setCollegeAfStep({ facultyDevelopmentDoc: updated })
                        );
                      }}
                    />

                    {/* 2. Always show a remove button for every item */}
                    {facultyDevelopmentDoc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() =>
                          handleRemove("facultyDevelopmentDoc", idx)
                        }
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === facultyDevelopmentDoc.value.length - 1 &&
                      facultyDevelopmentDoc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleAdd("facultyDevelopmentDoc", "2.3.1.1")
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

              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  2.3.2 Percentage of faculty sponsored for industrial training,
                  social sector projects, fellowships, etc. during the last
                  three years)
                </Typography>

                <FormControl component="fieldset">
                  <AutoFieldText
                    name={facultySponsoredForTrainingPercentage.name}
                    value={facultySponsoredForTrainingPercentage.value}
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  2.3.2.1 Number of faculty members sponsored for industrial
                  training, social sector projects,fellowship, etc. during the
                  last three years
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={facultySponsoredForTrainingCount.name}
                    value={facultySponsoredForTrainingCount.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "List of faculty members who have attended Orientation programme/ faculty development programmes and/or refresher courses (Govt. of India programme such as MMTTC, AICTE, UGC, ARPIT and similar courses of minimum three days offline/online) certified by the competent authority",
                          "List of faculty members sponsored along with the letter of sponsorship for industrial training, social sector projects, fellowships etc. certified by the competent authority",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {facultyDevelopmentTrainingDoc2.value?.map((item, idx) => (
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
                      nameFile={`facultyDevelopmentTrainingDoc2[${idx}].fileId`}
                      namepreviewUrl={`facultyDevelopmentTrainingDoc2[${idx}].previewUrl`}
                      namePurpose={`facultyDevelopmentTrainingDoc2[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated =
                          facultyDevelopmentTrainingDoc2.value.map((d, i) =>
                            i === idx ? { ...d, fileId: file } : d
                          );
                        dispatch(
                          setCollegeAfStep({
                            facultyDevelopmentTrainingDoc2: updated,
                          })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated =
                          facultyDevelopmentTrainingDoc2.value.map((d, i) =>
                            i === idx ? { ...d, purpose: desc } : d
                          );
                        dispatch(
                          setCollegeAfStep({
                            facultyDevelopmentTrainingDoc2: updated,
                          })
                        );
                      }}
                    />

                    {/* 2. Always show a remove button for every item */}
                    {facultyDevelopmentTrainingDoc2.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() =>
                          handleRemove("facultyDevelopmentTrainingDoc2", idx)
                        }
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === facultyDevelopmentTrainingDoc2.value.length - 1 &&
                      facultyDevelopmentTrainingDoc2.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleAdd(
                              "facultyDevelopmentTrainingDoc2",
                              "2.3.2.1"
                            )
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

export default FacultyResourcesAC;
