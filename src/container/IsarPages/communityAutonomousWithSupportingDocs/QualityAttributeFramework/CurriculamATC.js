import React, { useEffect } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { useDispatch } from "react-redux";
import { useField, useFormikContext } from "formik";
import { useTranslation } from "react-i18next";
import AutoFieldText from "@/components/InputFields/AutoFieldText";
import GlobalTemplateDownload from "@/components/GlobalTemplateDownload/GlobalTemplateDownload";
import HelpTooltip from "@/components/InputFields/HelpTool";
import InputTextField from "@/components/InputFields/InputTextField";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import YesNoField from "@/components/InputFields/YesNoField";
import { getCurriculum } from "../ISARAutonomousAPIServices";
import { useAuth } from "@/context/AuthContext";
import { getAllDataFormNew } from "@/lib/axiosApiServices";
import SupportingDocument from "../../../../components/InputFields/SuportingDocument";
import SupportingDocumentV2 from "../../../../components/InputFields/SupportingDocumentV2";
import Checkbox from "@mui/material/Checkbox";

const CurriculamATC = ({ setCountValue, onFormLoadComplete }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [form1Curriculum1, errorForm1Curriculum1] =
    useField("form1Curriculum1");
  const [form1Curriculum1New1, errorForm1Curriculum1New1] = useField(
    "form1Curriculum1New1"
  );
  const [form1Curriculum1New2, errorForm1Curriculum1New2] = useField(
    "form1Curriculum1New2"
  );
  // const [form1Curriculum1Doc, errorForm1Curriculum1Doc] = useField(
  //   "form1Curriculum1Doc"
  // );
  const [form1Curriculum1_1Doc] = useField("form1Curriculum1_1Doc");
  const [form1Curriculum1_2Doc] = useField("form1Curriculum1_2Doc");
  const [form1Curriculum1_3Doc] = useField("form1Curriculum1_3Doc");

  //1.2 fields
  const [form1Curriculum2, errorForm1Curriculum2] =
    useField("form1Curriculum2");
  const [form1Curriculum2_studentsDoc] = useField(
    "form1Curriculum2_studentsDoc"
  );
  const [form1Curriculum2_teachersDoc] = useField(
    "form1Curriculum2_teachersDoc"
  );
  const [form1Curriculum2_employersDoc] = useField(
    "form1Curriculum2_employersDoc"
  );
  const [form1Curriculum2_alumniDoc] = useField("form1Curriculum2_alumniDoc");
  const [form1Curriculum2_societyDoc] = useField("form1Curriculum2_societyDoc");

  // 1.3 Fields
  const [form1Curriculum3, errorForm1Curriculum3] =
    useField("form1Curriculum3");
  const [form1Curriculum3Doc, errorForm1Curriculum3Doc] = useField(
    "form1Curriculum3Doc"
  );
  const [form1Curriculum3_cbcsDoc] = useField("form1Curriculum3_cbcsDoc");
  const [form1Curriculum3_memeDoc] = useField("form1Curriculum3_memeDoc");
  const [form1Curriculum3_abcDoc] = useField("form1Curriculum3_abcDoc");
  const [form1Curriculum3_majorMinorDoc] = useField(
    "form1Curriculum3_majorMinorDoc"
  );
  const [form1Curriculum3_bhashasDoc] = useField("form1Curriculum3_bhashasDoc");
  const [form1Curriculum3_electivesDoc] = useField(
    "form1Curriculum3_electivesDoc"
  );

  // 1.4 Fields
  const [form1Curriculum42] = useField("form1Curriculum42");
  const [form1Curriculum44] = useField("form1Curriculum44");
  const [form1Curriculum45] = useField("form1Curriculum45");
  const [form1Curriculum44New] = useField("form1Curriculum44New");
  const [form1Curriculum4_1Doc] = useField("form1Curriculum4_1Doc");
  const [form1Curriculum4_2Doc] = useField("form1Curriculum4_2Doc");
  const [form1Curriculum4_3Doc] = useField("form1Curriculum4_3Doc");

  // 1.5 Fields
  const [form1Curriculum5] = useField("form1Curriculum5");
  const [form1Curriculum5_nsqfDoc] = useField("form1Curriculum5_nsqfDoc");
  const [form1Curriculum5_nheqfDoc] = useField("form1Curriculum5_nheqfDoc");
  const [form1Curriculum5_bothDoc] = useField("form1Curriculum5_bothDoc");

  // 1.6 Fields
  const [form1Curriculum6] = useField("form1Curriculum6");
  const [form1Curriculum6_guestLecturesDoc] = useField(
    "form1Curriculum6_guestLecturesDoc"
  );
  const [form1Curriculum6_workshopsDoc] = useField(
    "form1Curriculum6_workshopsDoc"
  );
  const [form1Curriculum6_coreCurriculumDoc] = useField(
    "form1Curriculum6_coreCurriculumDoc"
  );
  const [form1Curriculum6_certificateCoursesDoc] = useField(
    "form1Curriculum6_certificateCoursesDoc"
  );

  // 1.7 Fields
  const [form1Curriculum71] = useField("form1Curriculum71");
  const [form1Curriculum7Doc] = useField("form1Curriculum7Doc");

  // 1.8 Fields
  const [form1Curriculum81] = useField("form1Curriculum81");
  const [form1Curriculum81New] = useField("form1Curriculum81New");
  const [form1Curriculum8_1Doc] = useField("form1Curriculum8_1Doc");
  const [form1Curriculum8_2Doc] = useField("form1Curriculum8_2Doc");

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
  }, [InstId]);

  const fetchCurriculum = () => {
    getAllDataFormNew(InstId, 1)
      .then((res) => {
        if (res) {
          setCountValue(8);
          onFormLoadComplete();
          const defaultDoc = (questionId) => [
            { purpose: "", fileId: "", questionId, previewUrl: "" },
          ];

          // IMPORTANT: Adjust the paths (e.g., `res.outcomeBasedCurriculum.obeAlignedDocuments`) to match your actual API response.

          // 1.1
          setFieldValue(
            "form1Curriculum1",
            res?.outcomeBasedCurriculum?.isObeAligned
          );
          setFieldValue(
            "form1Curriculum1New1",
            res?.outcomeBasedCurriculum?.isObeAligned1
          );
          setFieldValue(
            "form1Curriculum1New2",
            res?.outcomeBasedCurriculum?.isObeAligned2
          );
          setFieldValue(
            "form1Curriculum1_1Doc",
            res?.outcomeBasedCurriculum?.obeAlignedDocuments ||
              defaultDoc("1.1.1")
          );
          setFieldValue(
            "form1Curriculum1_2Doc",
            res?.outcomeBasedCurriculum?.communityFocusDocuments ||
              defaultDoc("1.1.2")
          );
          setFieldValue(
            "form1Curriculum1_3Doc",
            res?.outcomeBasedCurriculum?.fieldActionProjectsDocuments ||
              defaultDoc("1.1.3")
          );

          // 1.2
          setFieldValue(
            "form1Curriculum2",
            res?.stakeholderParticipation?.stakeholderDocuments || []
          );
          setFieldValue(
            "form1Curriculum2_studentsDoc",
            res?.stakeholderParticipation?.studentsDocuments ||
              defaultDoc("1.2.Students")
          );
          setFieldValue(
            "form1Curriculum2_teachersDoc",
            res?.stakeholderParticipation?.teachersDocuments ||
              defaultDoc("1.2.Teachers")
          );
          setFieldValue(
            "form1Curriculum2_employersDoc",
            res?.stakeholderParticipation?.employersDocuments ||
              defaultDoc("1.2.Employers")
          );
          setFieldValue(
            "form1Curriculum2_alumniDoc",
            res?.stakeholderParticipation?.alumniDocuments ||
              defaultDoc("1.2.Alumni")
          );
          setFieldValue(
            "form1Curriculum2_societyDoc",
            res?.stakeholderParticipation?.societyDocuments ||
              defaultDoc("1.2.Society")
          );

          // 1.3
          setFieldValue(
            "form1Curriculum3",
            res?.curriculumFlexibility?.flexibilityOptions || []
          );
          setFieldValue(
            "form1Curriculum3_cbcsDoc",
            res?.curriculumFlexibility?.cbcsDocuments || defaultDoc("1.3.CBCS")
          );
          setFieldValue(
            "form1Curriculum3_memeDoc",
            res?.curriculumFlexibility?.memeDocuments || defaultDoc("1.3.MEME")
          );
          setFieldValue(
            "form1Curriculum3_abcDoc",
            res?.curriculumFlexibility?.abcDocuments || defaultDoc("1.3.ABC")
          );
          setFieldValue(
            "form1Curriculum3_majorMinorDoc",
            res?.curriculumFlexibility?.majorMinorDocuments ||
              defaultDoc("1.3.MajorMinor")
          );
          setFieldValue(
            "form1Curriculum3_bhashasDoc",
            res?.curriculumFlexibility?.bhashasDocuments ||
              defaultDoc("1.3.Bhashas")
          );
          setFieldValue(
            "form1Curriculum3_electivesDoc",
            res?.curriculumFlexibility?.electivesDocuments ||
              defaultDoc("1.3.Electives")
          );

          // 1.4
          setFieldValue(
            "form1Curriculum42",
            res?.practicalAndIndustryFocus?.skillBasedCoursesCount
          );
          setFieldValue(
            "form1Curriculum44",
            res?.practicalAndIndustryFocus?.programsWithProjectsCount
          );
          setFieldValue(
            "form1Curriculum44New",
            res?.practicalAndIndustryFocus?.communityProjectsCount
          );
          setFieldValue(
            "form1Curriculum45",
            res?.practicalAndIndustryFocus?.totalProgramsCount
          );
          setFieldValue(
            "form1Curriculum4_1Doc",
            res?.practicalAndIndustryFocus?.skillBasedDocs ||
              defaultDoc("1.4.1")
          );
          setFieldValue(
            "form1Curriculum4_2Doc",
            res?.practicalAndIndustryFocus?.projectsInternshipsDocs ||
              defaultDoc("1.4.2")
          );
          setFieldValue(
            "form1Curriculum4_3Doc",
            res?.practicalAndIndustryFocus?.communityProjectsDocs ||
              defaultDoc("1.4.3")
          );

          // 1.5
          setFieldValue(
            "form1Curriculum5",
            res?.skillOrientation?.frameworkDocuments?.[0]?.optionId?.toString() ||
              ""
          );
          setFieldValue(
            "form1Curriculum5_nsqfDoc",
            res?.skillOrientation?.nsqfDocs || defaultDoc("1.5.NSQF")
          );
          setFieldValue(
            "form1Curriculum5_nheqfDoc",
            res?.skillOrientation?.nheqfDocs || defaultDoc("1.5.NHEQF")
          );
          setFieldValue(
            "form1Curriculum5_bothDoc",
            res?.skillOrientation?.bothDocs || defaultDoc("1.5.Both")
          );

          // 1.6
          setFieldValue(
            "form1Curriculum6",
            res?.indianKnowledgeSystem?.promotionMethodDocuments || []
          );
          setFieldValue(
            "form1Curriculum6_guestLecturesDoc",
            res?.indianKnowledgeSystem?.guestLecturesDocs ||
              defaultDoc("1.6.GuestLectures")
          );
          setFieldValue(
            "form1Curriculum6_workshopsDoc",
            res?.indianKnowledgeSystem?.workshopsDocs ||
              defaultDoc("1.6.Workshops")
          );
          setFieldValue(
            "form1Curriculum6_coreCurriculumDoc",
            res?.indianKnowledgeSystem?.coreCurriculumDocs ||
              defaultDoc("1.6.CoreCurriculum")
          );
          setFieldValue(
            "form1Curriculum6_certificateCoursesDoc",
            res?.indianKnowledgeSystem?.certificateCoursesDocs ||
              defaultDoc("1.6.CertificateCourses")
          );

          // 1.7
          setFieldValue(
            "form1Curriculum71",
            res?.onlineAndBlendedLearning?.onlineCoursesCount
          );
          setFieldValue(
            "form1Curriculum7Doc",
            res?.onlineAndBlendedLearning?.supportingDocuments ||
              defaultDoc("1.7")
          );

          // 1.8
          setFieldValue(
            "form1Curriculum81New",
            res?.curriculumRevision?.revisedCoursesCount1
          );
          setFieldValue(
            "form1Curriculum81",
            res?.curriculumRevision?.revisedCoursesCount
          );
          setFieldValue(
            "form1Curriculum8_1Doc",
            res?.curriculumRevision?.revisedCoursesDocs || defaultDoc("1.8.1")
          );
          setFieldValue(
            "form1Curriculum8_2Doc",
            res?.curriculumRevision?.communityFocusDocs || defaultDoc("1.8.2")
          );
        }
      })
      .catch((err) => console.error(err));
  };

  // Reusable component for rendering supporting document uploaders
  const renderSupportingDocuments = (
    fieldName,
    questionId,
    tooltipTitle,
    maxLength = 5
  ) => {
    // Directly access the value from the Formik context
    const fieldData = values[fieldName];
    // Ensure fieldData is an array before attempting to map over it
    if (!Array.isArray(fieldData)) {
      // You can return null or some placeholder UI if the data isn't ready
      return null;
    }
    return (
      <Grid item xs={12} sx={{ mt: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
          <Typography>{t("Supporting Document")}</Typography>
          {tooltipTitle && <HelpTooltip title={t(tooltipTitle)} />}
        </Box>
        {fieldData?.map((item, idx) => (
          <Box
            key={idx}
            sx={{
              display: "flex",
              alignItems: "center",
              mb: 2,
              position: "relative",
            }}
          >
            <SupportingDocumentV2
              QuestionId={questionId}
              nameFile={`${fieldName}[${idx}].fileId`}
              namepreviewUrl={`${fieldName}[${idx}].previewUrl`}
              namePurpose={`${fieldName}[${idx}].purpose`}
              acceptedFileTypes=".pdf,.xls,.xlsx"
              maxFileSizeMB={10}
              fullWidth
              title="Choose a file"
              placeholder="Choose a file"
            />
            {fieldData?.length > 1 && (
              <IconButton
                size="small"
                onClick={() => handleRemove(fieldName, idx)}
                sx={{ ml: 1, color: "error.main" }}
                aria-label="Remove this document"
              >
                <DeleteOutlineOutlinedIcon fontSize="small" />
              </IconButton>
            )}
            {idx === fieldData?.length - 1 && fieldData?.length < maxLength && (
              <IconButton
                size="small"
                onClick={() => handleAdd(fieldName, questionId)}
                sx={{ color: "#162F6A", ml: 1 }}
                aria-label="Add another document"
              >
                <AddIcon fontSize="small" />
              </IconButton>
            )}
          </Box>
        ))}
      </Grid>
    );
  };

  const handleCheckboxChange = (fieldName, optionId) => {
    const currentValues = values[fieldName] || [];
    const newValues = [...currentValues];
    const optionIndex = newValues.findIndex(
      (item) => item.optionId === optionId
    );

    if (optionIndex === -1) {
      newValues.push({ optionId: optionId });
    } else {
      newValues.splice(optionIndex, 1);
    }
    setFieldValue(fieldName, newValues);
  };

  return (
    <Grid container direction="column" spacing={3}>
      {/* 1.1 Outcome-based curriculum */}
      {/* 1.1 Outcome-based curriculum (Corrected Code) */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("1.1 Outcome-based curriculum")}
              </Typography>
            </Box>

            {/* --- Sub-question 1.1.1 --- */}
            <Typography gutterBottom sx={{ mt: 2 }}>
              {t(
                "1.1.1 Is the Curriculum framework in alignment with Outcome Based Education (OBE) by defining POs, COs & PEOs / PSOs?"
              )}
            </Typography>
            <FormControl component="fieldset">
              {/* This component gets its value from the Formik context */}
              <YesNoField
                name="form1Curriculum1"
                value={values.form1Curriculum1}
              />
            </FormControl>

            {/* CONDITIONAL RENDER: Show only if the value of form1Curriculum1 is 'yes' */}
            {values.form1Curriculum1 === "true" &&
              renderSupportingDocuments(
                "form1Curriculum1_1Doc", // Use the specific doc field for 1.1.1
                "1.1.1",
                "Approved Minutes of BoS/Academic Council / Senate meetings, highlighting the articulation of the POs, COs and PEOs/PSOs",
                3
              )}

            {/* --- Sub-question 1.1.2 --- */}
            <Typography gutterBottom sx={{ mt: 2 }}>
              {t(
                "1.1.2 Does the curriculum framework have courses/components in courses with community focus?"
              )}
            </Typography>
            <FormControl component="fieldset">
              <YesNoField
                name="form1Curriculum1New1"
                value={values.form1Curriculum1New1}
              />
            </FormControl>

            {/* CONDITIONAL RENDER: Show only if the value of form1Curriculum1New1 is 'yes' */}
            {values.form1Curriculum1New1 === "true" &&
              renderSupportingDocuments(
                "form1Curriculum1_2Doc", // Use the specific doc field for 1.1.2
                "1.1.2",
                "Provide relevant documents for community focus.",
                3
              )}

            {/* --- Sub-question 1.1.3 --- */}
            <Typography gutterBottom sx={{ mt: 2 }}>
              {t(
                "1.1.3 Does the curriculum have a provision for Field action projects?"
              )}
            </Typography>
            <FormControl component="fieldset">
              <YesNoField
                name="form1Curriculum1New2"
                value={values.form1Curriculum1New2}
              />
            </FormControl>

            {/* CONDITIONAL RENDER: Show only if the value of form1Curriculum1New2 is 'yes' */}
            {values.form1Curriculum1New2 === "true" &&
              renderSupportingDocuments(
                "form1Curriculum1_3Doc", // Use the specific doc field for 1.1.3
                "1.1.3",
                "Provide relevant documents for field action projects.",
                3
              )}
          </CardContent>
        </Card>
      </Grid>

      {/* 1.2 Stakeholder Participation */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("1.2 Stakeholder Participation")}
              </Typography>
              <HelpTooltip
                title={t(
                  "Only feedback concerned with curriculum design will be considered"
                )}
              />
            </Box>
            <Typography gutterBottom sx={{ mt: 2 }}>
              {t(
                "Inputs on curriculum design received from the following stakeholders were analyzed and incorporated into the curriculum during the last three years"
              )}
            </Typography>
            <FormControl component="fieldset">
              {[
                {
                  label: t("Students"),
                  optionId: "Students",
                  docField: "form1Curriculum2_studentsDoc",
                  questionId: "1.2.Students",
                },
                {
                  label: t("Teachers"),
                  optionId: "Teachers",
                  docField: "form1Curriculum2_teachersDoc",
                  questionId: "1.2.Teachers",
                },
                {
                  label: t("Employers / Industry"),
                  optionId: "Employers",
                  docField: "form1Curriculum2_employersDoc",
                  questionId: "1.2.Employers",
                },
                {
                  label: t("Alumni"),
                  optionId: "Alumni",
                  docField: "form1Curriculum2_alumniDoc",
                  questionId: "1.2.Alumni",
                },
                {
                  label: t("Representatives of Society/Community"),
                  optionId: "Society",
                  docField: "form1Curriculum2_societyDoc",
                  questionId: "1.2.Society",
                },
              ].map(({ label, optionId, docField, questionId }) => {
                const isChecked = (values.form1Curriculum2 || []).some(
                  (item) => item.optionId === optionId
                );
                return (
                  <Box key={optionId}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={isChecked}
                          onChange={() =>
                            handleCheckboxChange("form1Curriculum2", optionId)
                          }
                        />
                      }
                      label={label}
                    />
                    {isChecked &&
                      renderSupportingDocuments(
                        docField,
                        questionId,
                        "Action taken report on stakeholder feedback.",
                        1
                      )}
                  </Box>
                );
              })}
            </FormControl>
          </CardContent>
        </Card>
      </Grid>

      {/* 1.3 Curriculum Flexibility */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Typography variant="h6">
              {t("1.3 Curriculum Flexibility")}
            </Typography>
            <Typography gutterBottom sx={{ mt: 2 }}>
              {t("Curriculum flexibility is reflected through the following:")}
            </Typography>
            <FormControl component="fieldset">
              {[
                {
                  label: t("Choice Based Credit System (CBCS)"),
                  optionId: "CBCS",
                  docField: "form1Curriculum3_cbcsDoc",
                  questionId: "1.3.CBCS",
                },
                {
                  label: t("Multiple Entry and Multiple Exit (MEME)"),
                  optionId: "MEME",
                  docField: "form1Curriculum3_memeDoc",
                  questionId: "1.3.MEME",
                },
                {
                  label: t("Academic Bank of Credits"),
                  optionId: "ABC",
                  docField: "form1Curriculum3_abcDoc",
                  questionId: "1.3.ABC",
                },
                {
                  label: t("Major / Minor Options"),
                  optionId: "MajorMinor",
                  docField: "form1Curriculum3_majorMinorDoc",
                  questionId: "1.3.MajorMinor",
                },
                {
                  label: t("Use of Bharatiya Bhashas in Learning and Teaching"),
                  optionId: "Bhashas",
                  docField: "form1Curriculum3_bhashasDoc",
                  questionId: "1.3.Bhashas",
                },
                {
                  label: t("Open Electives"),
                  optionId: "Electives",
                  docField: "form1Curriculum3_electivesDoc",
                  questionId: "1.3.Electives",
                },
              ].map(({ label, optionId, docField, questionId }) => {
                const isChecked = (values.form1Curriculum3 || []).some(
                  (item) => item.optionId === optionId
                );
                return (
                  <Box key={optionId}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={isChecked}
                          onChange={() =>
                            handleCheckboxChange("form1Curriculum3", optionId)
                          }
                        />
                      }
                      label={label}
                    />
                    {isChecked &&
                      renderSupportingDocuments(
                        docField,
                        questionId,
                        "Approved minutes of BoS / Academic Council meeting.",
                        1
                      )}
                  </Box>
                );
              })}
            </FormControl>
          </CardContent>
        </Card>
      </Grid>

      {/* 1.4 Practical and Industry Focus */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Typography variant="h6">
              {t("1.4 Practical and Industry Focus")}
            </Typography>

            <Typography sx={{ mt: 2 }}>
              {t(
                "1.4.1 Percentage of courses with emphasis on skill-based training, and/or field work during the last three years"
              )}
            </Typography>
            <Typography gutterBottom sx={{ mt: 1 }}>
              {t(
                "1.4.1.1 Number of courses with emphasis on skill-based training, and/or field work during the last three years"
              )}
            </Typography>
            <FormControl component="fieldset">
              <InputTextField
                name="form1Curriculum42"
                value={values.form1Curriculum42}
                label={t("Please Enter Number")}
              />
            </FormControl>
            {renderSupportingDocuments(
              "form1Curriculum4_1Doc",
              "1.4.1",
              "List of courses with a focus on practicals, industry, skill-based training...",
              4
            )}

            <Typography sx={{ mt: 2 }}>
              {t(
                "1.4.2 Percentage of programmes with projects / internships, (semester-long, summer, winter, etc.) credited into the curriculum during the latest completed academic year"
              )}
            </Typography>
            <Typography gutterBottom sx={{ mt: 1 }}>
              {t("1.4.2.1 Number of programmes with projects / internships...")}
            </Typography>
            <FormControl component="fieldset">
              <InputTextField
                name="form1Curriculum44"
                value={values.form1Curriculum44}
                label={t("Please Enter Number")}
              />
            </FormControl>
            <Typography gutterBottom sx={{ mt: 1 }}>
              {t(
                "1.4.2.2 Total number of programmes during the latest completed academic year."
              )}
            </Typography>
            <FormControl component="fieldset">
              <InputTextField
                name="form1Curriculum45"
                value={values.form1Curriculum45}
                label={t("Please Enter Number")}
              />
            </FormControl>
            {renderSupportingDocuments(
              "form1Curriculum4_2Doc",
              "1.4.2",
              "Documents for programmes with projects/internships.",
              4
            )}

            <Typography sx={{ mt: 2 }}>
              {t(
                "1.4.3 Percentage of programmes with Community oriented action research Projects /community immersions credited into the curriculum during the latest completed academic year"
              )}
            </Typography>
            <Typography gutterBottom sx={{ mt: 1 }}>
              {t(
                "1.4.3.1. Number of programmes with Community oriented action research Projects..."
              )}
            </Typography>
            <FormControl component="fieldset">
              <InputTextField
                name="form1Curriculum44New"
                value={values.form1Curriculum44New}
                label={t("Please Enter Number")}
              />
            </FormControl>
            {renderSupportingDocuments(
              "form1Curriculum4_3Doc",
              "1.4.3",
              "Documents for community oriented projects.",
              4
            )}
          </CardContent>
        </Card>
      </Grid>

      {/* 1.5 Skill Orientation */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Typography variant="h6">{t("1.5 Skill Orientation")}</Typography>
            <Typography gutterBottom sx={{ mt: 2 }}>
              {t(
                "Skill-oriented Courses as per NCrF and offered by the institution are aligned with:"
              )}
            </Typography>
            <FormControl component="fieldset">
              <RadioGroup
                name="form1Curriculum5"
                value={values.form1Curriculum5}
                onChange={(e) =>
                  setFieldValue("form1Curriculum5", e.target.value)
                }
              >
                <FormControlLabel
                  value="0"
                  control={<Radio />}
                  label={t("NSQF only")}
                />
                {values.form1Curriculum5 === "0" &&
                  renderSupportingDocuments(
                    "form1Curriculum5_nsqfDoc",
                    "1.5.NSQF",
                    "List of Skill-oriented Courses certified (NSQF).",
                    1
                  )}
                <FormControlLabel
                  value="1"
                  control={<Radio />}
                  label={t("NHEQF only")}
                />
                {values.form1Curriculum5 === "1" &&
                  renderSupportingDocuments(
                    "form1Curriculum5_nheqfDoc",
                    "1.5.NHEQF",
                    "List of Skill-oriented Courses certified (NHEQF).",
                    1
                  )}
                <FormControlLabel
                  value="2"
                  control={<Radio />}
                  label={t("NSQF & NHEQF")}
                />
                {values.form1Curriculum5 === "2" &&
                  renderSupportingDocuments(
                    "form1Curriculum5_bothDoc",
                    "1.5.Both",
                    "List of Skill-oriented Courses certified (Both).",
                    1
                  )}
              </RadioGroup>
            </FormControl>
          </CardContent>
        </Card>
      </Grid>

      {/* 1.6 Indian Knowledge System */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Typography variant="h6">
              {t("1.6 Indian Knowledge System")}
            </Typography>
            <Typography gutterBottom sx={{ mt: 2 }}>
              {t(
                "The promotion of Indian Knowledge System (IKS) is done through"
              )}
            </Typography>
            <FormControl component="fieldset">
              {[
                {
                  label: t("Guest lectures on IKS"),
                  optionId: "GuestLectures",
                  docField: "form1Curriculum6_guestLecturesDoc",
                  questionId: "1.6.GuestLectures",
                },
                {
                  label: t("Workshops/seminars on IKS"),
                  optionId: "Workshops",
                  docField: "form1Curriculum6_workshopsDoc",
                  questionId: "1.6.Workshops",
                },
                {
                  label: t("Components of IKS in core curriculum"),
                  optionId: "CoreCurriculum",
                  docField: "form1Curriculum6_coreCurriculumDoc",
                  questionId: "1.6.CoreCurriculum",
                },
                {
                  label: t(
                    "Certificate courses related to preserving local knowledge/skills"
                  ),
                  optionId: "CertificateCourses",
                  docField: "form1Curriculum6_certificateCoursesDoc",
                  questionId: "1.6.CertificateCourses",
                },
              ].map(({ label, optionId, docField, questionId }) => {
                const isChecked = (values.form1Curriculum6 || []).some(
                  (item) => item.optionId === optionId
                );
                return (
                  <Box key={optionId}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={isChecked}
                          onChange={() =>
                            handleCheckboxChange("form1Curriculum6", optionId)
                          }
                        />
                      }
                      label={label}
                    />
                    {isChecked &&
                      renderSupportingDocuments(
                        docField,
                        questionId,
                        "Report of the events, circulars, brochures, etc.",
                        1
                      )}
                  </Box>
                );
              })}
            </FormControl>
          </CardContent>
        </Card>
      </Grid>

      {/* 1.7 Online and Blended Learning */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Typography variant="h6">
              {t("1.7 Online and Blended Learning")}
            </Typography>
            <Typography gutterBottom sx={{ mt: 2 }}>
              {t(
                "Percentage of online courses offered through SWAYAM / SWAYAM Plus..."
              )}
            </Typography>
            <Typography gutterBottom sx={{ mt: 1 }}>
              {t("1.7.1 Number of online courses offered...")}
            </Typography>
            <FormControl component="fieldset">
              <InputTextField
                name="form1Curriculum71"
                value={values.form1Curriculum71}
                label={t("Please Enter Number")}
              />
            </FormControl>
            {renderSupportingDocuments(
              "form1Curriculum7Doc",
              "1.7",
              "Approved Minutes of BoS / Academic Council or Senate meetings for creditization.",
              1
            )}
          </CardContent>
        </Card>
      </Grid>

      {/* 1.8 Curriculum Revision */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Typography variant="h6">{t("1.8 Curriculum Revision")}</Typography>
            <Typography gutterBottom sx={{ mt: 2 }}>
              {
                "1.8.1 Percentage of courses introduced or revised vis-a-vis university prescribed curriculum..."
              }
            </Typography>
            <Typography gutterBottom sx={{ mt: 1 }}>
              {t("1.8.1.1 Number of courses introduced or revised...")}
            </Typography>
            <FormControl component="fieldset">
              <InputTextField
                name="form1Curriculum81New"
                value={values.form1Curriculum81New}
                label={t("Please Enter Number")}
              />
            </FormControl>
            {renderSupportingDocuments(
              "form1Curriculum8_1Doc",
              "1.8.1",
              "Extract of Approved Minutes of BoS / Academic Council for courses introduced or revised.",
              2
            )}

            <Typography gutterBottom sx={{ mt: 2 }}>
              {
                "1.8.2 Percentage of courses introduced or revised with community focus..."
              }
            </Typography>
            <Typography gutterBottom sx={{ mt: 1 }}>
              {t(
                "1.8.2.1 Number of courses introduced or revised with community focus..."
              )}
            </Typography>
            <FormControl component="fieldset">
              <InputTextField
                name="form1Curriculum81"
                value={values.form1Curriculum81}
                label={t("Please Enter Number")}
              />
            </FormControl>
            {renderSupportingDocuments(
              "form1Curriculum8_2Doc",
              "1.8.2",
              "Extract of Approved Minutes for community focus courses.",
              2
            )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default CurriculamATC;
