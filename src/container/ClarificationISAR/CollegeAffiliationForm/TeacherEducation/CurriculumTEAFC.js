import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import FormControl from "@mui/material/FormControl";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { useField, useFormikContext } from "formik";
import NaaCLoader from "@/components/NaaCLoader";
import HelpTooltip from "@/components/InputFields/HelpTool";
import InputTextField from "@/components/InputFields/InputTextField";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import SupportingDocument from "@/components/InputFields/SuportingDocument";
import { getCurriculum } from "@/container/IsarPages/ISARAPIServices";
import { useAuth } from "@/context/AuthContext";
import { API_VARIANT_TYPE } from "@/utils/constant";
import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

const CurriculumTEAFC = ({
  SubmitForm,
  setCountValue,
  disabled,
  QuestionData,
  Ref,
  FieldId,
}) => {
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();
  const [loading, setLoading] = useState(false);
  const [form1CurriculumAcademic, errorForm1CurriculumAcademic] = useField(
    "form1CurriculumAcademic"
  );
  const [form1CurriculumAcademicDoc, errorForm1CurriculumAcademicDoc] =
    useField("form1CurriculumAcademicDoc");
  const [form1CurriculumIndian, errorForm1CurriculumIndian] = useField(
    "form1CurriculumIndian"
  );
  const [form1CurriculumFeedback, errorForm1CurriculumFeedback] = useField(
    "form1CurriculumFeedback"
  );
  const [form1ComprehensiveFeedback, errorForm1ComprehensiveFeedback] =
    useField("form1ComprehensiveFeedback");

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
      fetchCurriculum();
    }
  }, [InstId, FieldId]);

  const fetchCurriculum = () => {
    setLoading(true);
    getCurriculum(InstId, API_VARIANT_TYPE?.TE_COLLEGE)
      .then((res) => {
        if (res) {
          setCountValue(3);

          setFieldValue(
            "form1CurriculumAcademic",
            res?.academicEnrichment?.nonCreditCoursesCount
          );
          setFieldValue(
            "form1CurriculumAcademicDoc",
            res?.academicEnrichment?.supportingDocuments
          );

          setFieldValue(
            "form1CurriculumIndian",
            res?.indianKnowledgeSystem?.supportingDocuments?.map(
              (item, index) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );
          setFieldValue(
            "form1CurriculumIndianOther",
            res?.indianKnowledgeSystem?.otherDetails
          );

          setFieldValue(
            "form1CurriculumFeedback",
            res?.feedbackToAffiliatingUniversity?.supportingDocuments?.map(
              (item, index) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          setFieldValue(
            "form1ComprehensiveFeedback",
            res?.feedbackToAffiliatingUniversity?.comprehensiveFeebackSupportingDocuments?.map(
              (item, index) => ({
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
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <Grid container direction="column" spacing={3}>
      {loading && <NaaCLoader />}

      {/* 1.1 Academic 	Enrichment */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="1.1"
          key={"1.1"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">{"1.1 Academic Enrichment"}</Typography>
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
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 1 }}>
                  {
                    "1.1.1 Number of non-credit (Value-added courses outside the curriculum) courses offered during the last three years."
                  }
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(
                    errorForm1CurriculumAcademic.touched &&
                      errorForm1CurriculumAcademic.error
                  )}
                >
                  <InputTextField
                    disabled={
                      disabled ||
                      QuestionData?.["1.1"]?.review2?.reviewer2Decision ===
                        undefined ||
                      QuestionData?.["1.1"]?.review2?.reviewer2Decision !==
                        "rejected"
                    }
                    name={form1CurriculumAcademic.name}
                    value={form1CurriculumAcademic.value}
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>{"Supporting Document"}</Typography>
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
                      disabled={
                        disabled ||
                        QuestionData?.["1.1"]?.review2?.reviewer2Decision ===
                          undefined ||
                        QuestionData?.["1.1"]?.review2?.reviewer2Decision !==
                          "rejected"
                      }
                      QuestionId={"1.8"}
                      nameFile={`form1CurriculumAcademicDoc[${idx}].fileId`}
                      namepreviewUrl={`form1CurriculumAcademicDoc[${idx}].previewUrl`}
                      namePurpose={`form1CurriculumAcademicDoc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".pdf,.xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="upload supporting document"
                    />

                    {form1CurriculumAcademicDoc.value.length > 1 && (
                      <IconButton
                        disabled={
                          disabled ||
                          QuestionData?.["1.1"]?.review2?.reviewer2Decision ===
                            undefined ||
                          QuestionData?.["1.1"]?.review2?.reviewer2Decision !==
                            "rejected"
                        }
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
                          disabled={
                            disabled ||
                            QuestionData?.["1.1"]?.review2
                              ?.reviewer2Decision === undefined ||
                            QuestionData?.["1.1"]?.review2
                              ?.reviewer2Decision !== "rejected"
                          }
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
            {QuestionData?.["1.1"]?.review2?.reviewer2Decision === "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`1.questions[1.1]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["1.1"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="1"
                  questionId="1.1"
                />
              )}

            {QuestionData?.["1.1"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["1.1"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["1.1"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 1.2 Indian 	Knowledge System */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="1.2"
          key={"1.2"}
          ref={Ref}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">
                    {"1.2 Indian Knowledge System"}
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
                  {
                    "1.2.1 The promotion of Indian Knowledge System (IKS) is through"
                  }
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(
                    errorForm1CurriculumIndian.touched &&
                      errorForm1CurriculumIndian.error
                  )}
                >
                  {/* Pass only the string name (not value) */}
                  <MultiSelectCheckboxField
                    disabled={
                      disabled ||
                      QuestionData?.["1.2"]?.review2?.reviewer2Decision ===
                        undefined ||
                      QuestionData?.["1.2"]?.review2?.reviewer2Decision !==
                        "rejected"
                    }
                    QuestionId={"1.2"}
                    name={form1CurriculumIndian.name}
                    value={form1CurriculumIndian.value}
                    otherDetailsName="form1CurriculumIndianOther"
                    options={[
                      "Guest lectures on IKS",
                      "Seminars/ Workshops on KS",
                      "Seminars/ Workshops on IKS",
                      "Any other, please specify",
                      "None of the above",
                    ]}
                  />
                </FormControl>
              </Grid>
            </Grid>
            {QuestionData?.["1.2"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`1.questions[1.2]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["1.2"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="1"
                  questionId="1.2"
                />
              )}

            {QuestionData?.["1.2"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["1.2"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["1.2"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 1.3 Feedback to the affiliating University*/}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="1.3"
          key={"1.3"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {"1.3 Feedback to the affiliating University"}
              </Typography>
              <HelpTooltip
                title={
                  "Sample evidence may be sought during verification for the claims made"
                }
              />
            </Box>
            <Typography variant="h6" sx={{ mb: 1 }}>
              {
                "1.3.1 Institution obtains feedback on the curriculum from the following stakeholders, and comprehensive feedback is submitted to the University"
              }
            </Typography>

            <FormControl
              component="fieldset"
              error={Boolean(
                errorForm1CurriculumFeedback.touched &&
                  errorForm1CurriculumFeedback.error
              )}
            >
              <MultiSelectCheckboxField
                disabled={
                  disabled ||
                  QuestionData?.["1.3"]?.review2?.reviewer2Decision ===
                    undefined ||
                  QuestionData?.["1.3"]?.review2?.reviewer2Decision !==
                    "rejected"
                }
                QuestionId={"1.3"}
                name={form1CurriculumFeedback.name}
                value={form1CurriculumFeedback.value}
                options={[
                  "Students",
                  "Teachers",
                  "Employers / Industry",
                  "Alumni",
                  "Teachers / Principal of the practice teaching schools",
                  "Feedback not collected from any stakeholder",
                ]}
              />
            </FormControl>

            <Typography variant="h6" sx={{ mb: 1 }}>
              1.3.2 Comprehensive feedback is submitted to the University and
              SRA
            </Typography>

            <FormControl
              component="fieldset"
              error={Boolean(
                errorForm1ComprehensiveFeedback.touched &&
                  errorForm1ComprehensiveFeedback.error
              )}
            >
              <MultiSelectCheckboxField
                disabled={
                  disabled ||
                  QuestionData?.["1.3"]?.review2?.reviewer2Decision ===
                    undefined ||
                  QuestionData?.["1.3"]?.review2?.reviewer2Decision !==
                    "rejected"
                }
                QuestionId={"1.3.2"}
                name={form1ComprehensiveFeedback.name}
                value={form1ComprehensiveFeedback.value}
                options={[
                  "University",
                  "SRA",
                  "University / SRA",
                  "No Feedback",
                ]}
              />
            </FormControl>
            {QuestionData?.["1.3"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`1.questions[1.3]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["1.3"]?.review2?.reviewer2Message
                  }
                  groupId="a"
                  sectionId="1"
                  questionId="1.3"
                />
              )}

            {QuestionData?.["1.3"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["1.3"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["1.3"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default CurriculumTEAFC;
