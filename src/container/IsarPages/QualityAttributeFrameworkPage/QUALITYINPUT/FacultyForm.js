import React, { useEffect } from "react";
import { useField, useFormikContext } from "formik";
import {
  Grid,
  Typography,
  FormControl,
  FormHelperText,
  Card,
  CardContent,
  Paper,
  Box,
  TextField,
  IconButton,
} from "@mui/material";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import YesNoField from "@/components/InputFields/YesNoField";
import HelpTooltip from "@/components/InputFields/HelpTool";
import AutoFieldText from "@/components/InputFields/AutoFieldText";
import InputTextField from "@/components/InputFields/InputTextField";
import SuportingDocument from "@/components/InputFields/SuportingDocument";
import AddIcon from "@mui/icons-material/Add";
import { useDispatch } from "react-redux";
import { FastField } from "formik";
import { getFacultyResources } from "../../ISARUniversity/ISARUniversityAPIServices";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { useAuth } from "@/context/AuthContext";

export default function FacultyForm() {
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { setFieldValue, values } = useFormikContext();

  const [form2faculty1, meta1] = useField("form2faculty1");
  const [form2faculty2, meta2] = useField("form2faculty2");
  const [form2faculty3, meta2a] = useField("form2faculty3");

  const [form2faculty4Doc, meta2b] = useField("form2faculty4Doc");
  const [form2faculty5, meta2c] = useField("form2faculty5");

  const [form2faculty6, meta2Doc] = useField("form2faculty6");
  const [form2faculty7Doc, meta3] = useField("form2faculty7Doc");
  const [form2faculty8, meta3a] = useField("form2faculty8");
  const [form2faculty9, meta3b] = useField("form2faculty9");
  const [form2faculty10Doc, meta3c] = useField("form2faculty10Doc");
  const [form2faculty11, meta34] = useField("form2faculty11");

  const [form2faculty12, meta5] = useField("form2faculty12");
  const [form2faculty13Doc, meta13] = useField("form2faculty13Doc");

  const fetchFacultyResources = async () => {
    try {
      const data = await getFacultyResources(InstId);
      if (data) {
        // Faculty-Student Ratio
        setFieldValue("form2faculty1", data?.facultyStudentRatio || "");

        // 2.2.1 Percentage of teachers with doctoral degrees
        setFieldValue(
          "form2faculty2",
          data?.facultyQualityDoctoralDto
            ?.teachersWithDoctoralOrEquivalentPercentage || ""
        );
        setFieldValue(
          "form2faculty3",
          data?.facultyQualityDoctoralDto
            ?.teachersWithDoctoralOrEquivalentCount || ""
        );
        setFieldValue(
          "form2faculty4Doc",
          data?.facultyQualityDoctoralDto?.supportingDocuments || []
        );

        // 2.2.2 Average Experience
        setFieldValue(
          "form2faculty5",
          data?.facultyQualityExperienceDto?.averageExperienceYears || ""
        );
        setFieldValue(
          "form2faculty6",
          data?.facultyQualityExperienceDto
            ?.totalFacultyTeachingExperienceYears || ""
        );
        setFieldValue(
          "form2faculty7Doc",
          data?.facultyQualityExperienceDto?.supportingDocuments || []
        );

        // 2.3.1 Teachers in development programs
        setFieldValue(
          "form2faculty8",
          data?.facultyDevelopmentDto
            ?.teachersInDevelopmentProgramsPercentage || ""
        );
        setFieldValue(
          "form2faculty9",
          data?.facultyDevelopmentDto?.teachersInDevelopmentProgramsCount || ""
        );
        setFieldValue(
          "form2faculty10Doc",
          data?.facultyDevelopmentDto?.supportingDocuments || []
        );

        // 2.3.2 Faculty Sponsored for Training
        setFieldValue(
          "form2faculty11",
          data?.facultyDevelopmentTrainingDto
            ?.facultySponsoredForTrainingPercentage || ""
        );
        setFieldValue(
          "form2faculty12",
          data?.facultyDevelopmentTrainingDto
            ?.facultySponsoredForTrainingCount || ""
        );
        setFieldValue(
          "form2faculty13Doc",
          data?.facultyDevelopmentTrainingDto?.supportingDocuments || []
        );
      } else {
        console.error("No data received from the API");
      }
    } catch (err) {
      console.error("Failed to fetch faculty data:", err);
    }
  };

  useEffect(() => {
    fetchFacultyResources();
  }, []);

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

  const dispatch = useDispatch();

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
              {/* <HelpTooltip title="Year of graduation of latest Batch" /> */}
            </Box>

            <FormControl
              component="fieldset"
              error={Boolean(meta1.touched && meta1.error)}
            >
              <AutoFieldText
                name={form2faculty1.name}
                value={form2faculty1.value}
                label={""}
              />
              {meta1.touched && meta1.error && (
                <FormHelperText>{meta1.error}</FormHelperText>
              )}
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
            <Box sx={{ display: "flex" }}>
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

                <FormControl
                  component="fieldset"
                  error={Boolean(meta2.touched && meta2.error)}
                >
                  <AutoFieldText
                    name={form2faculty2.name}
                    value={form2faculty2.value}
                  />
                  {meta2.touched && meta2.error && (
                    <FormHelperText>{meta2.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  2.2.1.1 Number of full-time teachers with
                  Ph.D./D.M/M.Ch./D.N.B Superspeciality
                  /LL.D/D.Sc./D.Litt./NET/SET during the last three years
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta2a.touched && meta2a.error)}
                >
                  <InputTextField
                    name={form2faculty3.name}
                    value={form2faculty3.value}
                  />
                  {meta2a.touched && meta2a.error && (
                    <FormHelperText>{meta2a.error}</FormHelperText>
                  )}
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
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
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
                          onClick={() => handleAdd("form2faculty4Doc", "2.2")}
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
                <FormControl
                  component="fieldset"
                  error={Boolean(meta2b.touched && meta2b.error)}
                >
                  <AutoFieldText
                    name={form2faculty5.name}
                    value={form2faculty5.value}
                  />
                  {meta2b.touched && meta2b.error && (
                    <FormHelperText>{meta2b.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  2.2.2.1 Total teaching experience of all the full-time
                  teachers including their previous experience for the latest
                  completed academic year
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta2c.touched && meta2c.error)}
                >
                  <InputTextField
                    name={form2faculty6.name}
                    value={form2faculty6.value}
                  />
                  {meta2c.touched && meta2c.error && (
                    <FormHelperText>{meta2c.error}</FormHelperText>
                  )}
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
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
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
                          onClick={() => handleAdd("form2faculty7Doc", "2.3")}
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
            <Box sx={{ display: "flex" }}>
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

            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  2.3.1 Percentage of faculty who attended orientation
                  programme/ faculty development programmes and/or refresher
                  courses (Govt. of India programmes organized by MMTTC, AICTE,
                  UGC, ARPIT and similar organisations), during the last three
                  years
                </Typography>

                <FormControl
                  component="fieldset"
                  error={Boolean(meta3.touched && meta3.error)}
                >
                  <AutoFieldText
                    name={form2faculty8.name}
                    value={form2faculty8.value}
                  />
                  {meta3.touched && meta3.error && (
                    <FormHelperText>{meta3.error}</FormHelperText>
                  )}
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
                <FormControl
                  component="fieldset"
                  error={Boolean(meta3a.touched && meta3a.error)}
                >
                  <InputTextField
                    name={form2faculty9.name}
                    value={form2faculty9.value}
                  />
                  {meta3a.touched && meta3a.error && (
                    <FormHelperText>{meta3a.error}</FormHelperText>
                  )}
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
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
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
                          onClick={() => handleAdd("form2faculty10Doc", "2.4")}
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

                <FormControl
                  component="fieldset"
                  error={Boolean(meta3b.touched && meta3b.error)}
                >
                  <AutoFieldText
                    name={form2faculty11.name}
                    value={form2faculty11.value}
                  />
                  {meta3b.touched && meta3b.error && (
                    <FormHelperText>{meta3b.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  2.3.2.1 Number of faculty members sponsored for industrial
                  training, social sector projects,fellowship, etc. during the
                  last three years
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta3c.touched && meta3c.error)}
                >
                  <InputTextField
                    name={form2faculty12.name}
                    value={form2faculty12.value}
                  />
                  {meta3c.touched && meta3c.error && (
                    <FormHelperText>{meta3c.error}</FormHelperText>
                  )}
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
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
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

                    {/* 2. Always show a remove button for every item */}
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

                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === form2faculty13Doc.value.length - 1 &&
                      form2faculty13Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() => handleAdd("form2faculty13Doc", "2.3")}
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
}
