import React, { useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  FormControl,
  FormHelperText,
  Grid,
  IconButton,
  Typography,
} from "@mui/material";
import { useField, useFormikContext } from "formik";
import HelpTooltip from "@/components/InputFields/HelpTool";
import YesNoField from "@/components/InputFields/YesNoField";
import SupportingDocument from "@/components/InputFields/SuportingDocument";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import AutoFieldText from "@/components/InputFields/AutoFieldText";
import InputTextField from "@/components/InputFields/InputTextField";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import AddIcon from "@mui/icons-material/Add";
import { getCurriculum } from "../ISARAffiliateCollegeAPIServices";
import { useAuth } from "@/context/AuthContext";

const CurriculamAC = () => {
  const { values, setFieldValue } = useFormikContext();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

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

  const [form1CurriculumAcademic, errorform1CurriculumAcademic] = useField(
    "form1CurriculumAcademic"
  );
  const [form1CurriculumAcademicDoc, errorform1CurriculumAcademicDoc] =
    useField("form1CurriculumAcademicDoc");
  const [form1CurriculumIndian, errorform1CurriculumIndian] = useField(
    "form1CurriculumIndian"
  );
  const [form1CurriculumFeedback, errorform1CurriculumFeedback] = useField(
    "form1CurriculumFeedback"
  );

  const fetchCurriculum = async () => {
    try {
      const data = await getCurriculum(InstId);

      if (data) {
        const form1PayLoad = {
          academicEnrichment: {
            id: "1.1",
            nonCreditCoursesCount: stepValues?.form1CurriculumAcademic,
            supportingDocuments: stepValues?.form1CurriculumAcademicDoc,
          },
          indianKnowledgeSystem: {
            id: "1.2",
            selectedOptionIds: stepValues?.form1CurriculumIndian?.map((item) =>
              item?.optionId.toString()
            ),
            supportingDocuments: stepValues?.form1CurriculumIndian?.map(
              (item) => item?.documents
            ),
          },
          feedbackToAffiliatingUniversity: {
            id: "1.3",
            selectedStakeholderIds: stepValues?.form1CurriculumFeedback?.map(
              (item) => item?.optionId.toString()
            ),
            supportingDocuments: stepValues?.form1CurriculumFeedback?.map(
              (item) => item?.documents
            ),
          },
        };

        setFieldValue(
          "form1CurriculumAcademic",
          data?.academicEnrichment?.nonCreditCoursesCount
        );
        setFieldValue(
          "form1CurriculumAcademicDoc",
          data?.academicEnrichment?.supportingDocuments[0]
        );

        setFieldValue(
          "form1CurriculumIndian",
          data.indianKnowledgeSystem?.supportingDocuments?.map(
            (item, index) => ({
              optionId: item?.optionId,
              documents: item,
            })
          )
        );

        setFieldValue(
          "form1CurriculumFeedback",
          data.feedbackToAffiliatingUniversity?.supportingDocuments?.map(
            (item, index) => ({
              optionId: item?.optionId,
              documents: item,
            })
          )
        );
      } else {
        console.error("No data received from the API.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (InstId != undefined) {
      fetchCurriculum();
    }
  }, [InstId]);

  return (
    <Grid container direction="column" spacing={3}>
      {/* 1.1 Academic 	Enrichment */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">1.1 Academic Enrichment</Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "Random 5% sample (system generated) will be asked",
                      "Renaming/minor changes in the course content not to be claimed",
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
                  Number of non-credit (Value-added courses outside the
                  curriculum) courses offered during the last three years.
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(
                    errorform1CurriculumAcademic.touched &&
                      errorform1CurriculumAcademic.error
                  )}
                >
                  <InputTextField
                    name={form1CurriculumAcademic.name}
                    value={form1CurriculumAcademic.value}
                  />
                  {errorform1CurriculumAcademic.touched &&
                    errorform1CurriculumAcademic.error && (
                      <FormHelperText>
                        {errorform1CurriculumAcademic.error}
                      </FormHelperText>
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
                          "List of newly introduced or revised courses (without repeat count) certified by the competent authority",
                          "Extract of the relevant part/para of Approved Minutes of BoS / Academic Council or Senate meetings for courses introduced or revised, certified by the competent authority",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form1CurriculumAcademicDoc.value.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                      position: "relative",
                    }}
                  >
                    <SupportingDocument
                      QuestionId={"1.8"}
                      nameFile={`form1CurriculumAcademicDoc[${idx}].fileId`}
                      namepreviewUrl={`form1CurriculumAcademicDoc[${idx}].previewUrl`}
                      namePurpose={`form1CurriculumAcademicDoc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = form1CurriculumAcademicDoc.value.map(
                          (d, i) => (i === idx ? { ...d, fileItem: file } : d)
                        );
                        dispatch(
                          saveStep({ form1CurriculumAcademicDoc: updated })
                        );
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form1CurriculumAcademicDoc.value.map(
                          (d, i) =>
                            i === idx ? { ...d, discription: desc } : d
                        );
                        dispatch(
                          saveStep({ form1CurriculumAcademicDoc: updated })
                        );
                      }}
                    />

                    {form1CurriculumAcademicDoc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() =>
                          handleRemove("form1CurriculumAcademicDoc", idx)
                        }
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form1CurriculumAcademicDoc.value.length - 1 &&
                      form1CurriculumAcademicDoc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleAdd("form1CurriculumAcademicDoc", "1.8.1")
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

      {/* 1.2 Indian 	Knowledge System */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid item>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    1.2 Indian Knowledge System
                  </Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "Only feedback concerned with curriculum design will be considered",
                          "Feedback from Affiliated Colleges (Point “e”) is not applicable to Unitary Universities",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>
                <Typography sx={{ mb: 1 }}>
                  The promotion of Indian Knowledge System (IKS) is through
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(
                    errorform1CurriculumIndian.touched &&
                      errorform1CurriculumIndian.error
                  )}
                >
                  {/* Pass only the string name (not value) */}
                  <MultiSelectCheckboxField
                    QuestionId={"1.2"}
                    name={form1CurriculumIndian.name}
                    value={form1CurriculumIndian.value}
                    options={[
                      "Guest lectures on IKS",
                      "Seminars/ Workshops on IKS",
                    ]}
                  />
                  {errorform1CurriculumIndian.touched &&
                    errorform1CurriculumIndian.error && (
                      <FormHelperText>
                        {errorform1CurriculumIndian.error}
                      </FormHelperText>
                    )}
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 1.3 Feedback to the affiliating University*/}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                1.3 Feedback to the affiliating University
              </Typography>
              <HelpTooltip title="Sample evidence may be sought during verification for the claims made" />
            </Box>
            <Typography sx={{ mb: 1 }}>
              Institution obtains feedback on the curriculum from the following
              stakeholders, and comprehensive feedback is submitted to the
              University
            </Typography>

            <FormControl
              component="fieldset"
              error={Boolean(
                errorform1CurriculumFeedback.touched &&
                  errorform1CurriculumFeedback.error
              )}
            >
              <MultiSelectCheckboxField
                QuestionId={"1.3"}
                name={form1CurriculumFeedback.name}
                value={form1CurriculumFeedback.value}
                options={[
                  "Students",
                  "Teachers",
                  "Employers / Industry",
                  "Alumni",
                ]}
              />
              {errorform1CurriculumFeedback.touched &&
                errorform1CurriculumFeedback.error && (
                  <FormHelperText>
                    {errorform1CurriculumFeedback.error}
                  </FormHelperText>
                )}
            </FormControl>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default CurriculamAC;
