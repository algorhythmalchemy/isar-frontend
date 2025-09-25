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
import SupportingDocument from "@/components/InputFields/SuportingDocument";

const CurriculamATC = ({ setCountValue, onFormLoadComplete }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [form1Curriculum1, errorForm1Curriculum1] =
    useField("form1Curriculum1");
  const [form1Curriculum1Doc, errorForm1Curriculum1Doc] = useField(
    "form1Curriculum1Doc"
  );
  const [form1Curriculum12, errorForm1Curriculum12] =
    useField("form1Curriculum12");
  const [form1Curriculum22, errorForm1Curriculum121] =
    useField("form1Curriculum22");
  const [form1Curriculum21, errorForm1Curriculum122] =
    useField("form1Curriculum21");

  const [form1Curriculum2, errorForm1Curriculum2] =
    useField("form1Curriculum2");
  const [form1Curriculum3, errorForm1Curriculum3] =
    useField("form1Curriculum3");

  const [form1Curriculum41, errorForm1Curriculum41] =
    useField("form1Curriculum41");
  const [form1Curriculum42, errorForm1Curriculum42] =
    useField("form1Curriculum42");
  const [form1Curriculum43, errorForm1Curriculum43] =
    useField("form1Curriculum43");
  const [form1Curriculum44, errorForm1Curriculum44] =
    useField("form1Curriculum44");
  const [form1Curriculum45, errorForm1Curriculum45] =
    useField("form1Curriculum45");
  const [form1Curriculum49, errorForm1Curriculum49] =
    useField("form1Curriculum49");
  const [form1Curriculum46, errorForm1Curriculum46] =
    useField("form1Curriculum46");

  const [form1Curriculum4Doc, errorForm1Curriculum4Doc] = useField(
    "form1Curriculum4Doc"
  );

  const [form1Curriculum5, errorForm1Curriculum5] =
    useField("form1Curriculum5");
  const [form1Curriculum6, errorForm1Curriculum6] =
    useField("form1Curriculum6");

  const [form1Curriculum7, errorForm1Curriculum7] =
    useField("form1Curriculum7");
  const [form1Curriculum71, errorForm1Curriculum71] =
    useField("form1Curriculum71");
  const [form1Curriculum7Doc, errorForm1Curriculum7Doc] = useField(
    "form1Curriculum7Doc"
  );

  const [form1Curriculum8, errorForm1Curriculum8] =
    useField("form1Curriculum8");
  const [form1Curriculum81, errorForm1Curriculum81] =
    useField("form1Curriculum81");
  const [form1Curriculum82, errorForm1Curriculum82] =
    useField("form1Curriculum82");
  const [form1Curriculum82Doc, errorForm1Curriculum82Doc] = useField(
    "form1Curriculum82Doc"
  );
  const [form1Curriculum84, errorForm1Curriculum84] =
    useField("form1Curriculum84");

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
    getCurriculum(InstId)
      .then((res) => {
        if (res) {
          setCountValue(8);

          onFormLoadComplete();

          // 1.1 Outcome-based curriculum
          setFieldValue(
            "form1Curriculum1",
            res?.outcomeBasedCurriculum?.isObeAligned
          );
          setFieldValue(
            "form1Curriculum1Doc",
            res?.outcomeBasedCurriculum?.supportingDocuments[0]
          );

          // 1.2 Stakeholder Participation
          setFieldValue(
            "form1Curriculum2",
            res?.stakeholderParticipation?.stakeholderDocuments?.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          // 1.3 Curriculum Flexibility
          setFieldValue(
            "form1Curriculum3",
            res?.curriculumFlexibility?.flexibilityOptions[0]?.documents?.map(
              (item) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          // 1.4 Practical and Industry Focus
          // setFieldValue(
          //   "form1Curriculum41",
          //   res?.practicalAndIndustryFocus?.skillBasedPercentage || 0
          // );
          setFieldValue(
            "form1Curriculum42",
            res?.practicalAndIndustryFocus?.skillBasedCoursesCount
          );

          setFieldValue(
            "form1Curriculum21",
            res?.outcomeBasedCurriculum?.NoOfPrograms
          );

          setFieldValue(
            "form1Curriculum22",
            res?.outcomeBasedCurriculum?.TotalNoOfProg
          );
          // setFieldValue(
          //   "form1Curriculum43",
          //   res?.practicalAndIndustryFocus?.programsWithProjectsPercentage || 0
          // );
          setFieldValue(
            "form1Curriculum44",
            res?.practicalAndIndustryFocus?.programsWithProjectsCount
          );
          setFieldValue(
            "form1Curriculum45",
            res?.practicalAndIndustryFocus?.totalProgramsCount
          );
          setFieldValue(
            "form1Curriculum49",
            res?.practicalAndIndustryFocus?.projectFocusing
          );
          setFieldValue(
            "form1Curriculum4Doc",
            res?.practicalAndIndustryFocus?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "1.4", previewUrl: "" },
            ]
          );

          // 1.5 Skill Orientation
          // setFieldValue(
          //   "form1Curriculum5",
          //   res?.skillOrientation?.frameworkDocuments[0]?.documents.map(
          //     (item, index) => ({
          //       optionId: item?.optionId,
          //       documents: item,
          //     })
          //   )
          // );

          setFieldValue(
            "form1Curriculum5",
            res?.skillOrientation?.frameworkDocuments[0]?.optionId?.toString() ||
              "0"
          );

          // 1.6 Indian Knowledge System
          setFieldValue(
            "form1Curriculum6",
            res?.indianKnowledgeSystem?.promotionMethodDocuments[0]?.documents.map(
              (item, index) => ({
                optionId: item?.optionId,
                documents: item,
              })
            )
          );

          // 1.7 Online and Blended Learning
          setFieldValue(
            "form1Curriculum71",
            res?.onlineAndBlendedLearning?.onlineCoursesCount
          );
          // setFieldValue(
          //   "form1Curriculum7",
          //   res?.onlineAndBlendedLearning?.onlineCoursesPercentage || 0
          // );
          setFieldValue(
            "form1Curriculum7Doc",
            res?.onlineAndBlendedLearning?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "1.7", previewUrl: "" },
            ]
          );

          // 1.8 Curriculum Revision
          // setFieldValue(
          //   "form1Curriculum8",
          //   res?.curriculumRevision?.revisedCoursesPercentage
          // ),
          setFieldValue(
            "form1Curriculum81",
            res?.curriculumRevision?.revisedCoursesCount
          );
          setFieldValue(
            "form1Curriculum84",
            res?.curriculumRevision?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "1.8", previewUrl: "" },
            ]
          );

          setFieldValue(
            "form1Curriculum82",
            res?.curriculumRevision?.curriculamWhether
          );
          setFieldValue(
            "form1Curriculum82Doc",
            res?.curriculumRevision?.supportingDocuments[0]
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
      {/* 1.1 Outcome-based curriculum */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("1.1 Outcome-based curriculum")}
              </Typography>
              {/* <HelpTooltip
                title={t(
                  "Refer to the Glossary to understand the terminologies: Programme, Course, etc"
                )}
              /> */}
            </Box>
            <Typography gutterBottom>
              {t(
                "1.1.1 Is the Curriculum framework in alignment with Outcome Based Education (OBE) by defining POs, COs & PEOs / PSOs?"
              )}
            </Typography>
            <FormControl
              component="fieldset"
              error={Boolean(
                errorForm1Curriculum1.touched && errorForm1Curriculum1.error
              )}
            >
              <YesNoField
                name={form1Curriculum1.name}
                value={form1Curriculum1.value}
              />
              {errorForm1Curriculum1.touched && errorForm1Curriculum1.error && (
                <FormHelperText>{errorForm1Curriculum1.error}</FormHelperText>
              )}
            </FormControl>
            {/* {form1Curriculum1?.value.toString() == "true" && (
              <Box>
                <Box sx={{ display: "flex", mt: 2 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  <HelpTooltip
                    title={t(
                      "Approved Minutes of BoS/Academic Council / Senate meetings, highlighting the articulation of the POs, COs and PEOs/PSOs"
                    )}
                  />
                </Box>
                <SupportingDocument
                  QuestionId={"1.1"}
                  namePurpose={`${form1Curriculum1Doc.name}.purpose`}
                  nameFile={`${form1Curriculum1Doc.name}.fileId`}
                  namepreviewUrl={`${form1Curriculum1Doc.name}.previewUrl`}
                  acceptedFileTypes=".pdf,.xls,.xlsx"
                  maxFileSizeMB={10}
                  fullWidth
                  title="Choose a file"
                  placeholder="Choose a file"
                />
              </Box>
            )} */}
            <Grid container direction="column" spacing={2} mt={2}>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "1.1.2 Percentage of programs with Multidisciplinary focus"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <AutoFieldText
                    name={form1Curriculum12.name}
                    value={form1Curriculum12.value}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "1.1.2.1 Number of programs with Multidisciplinary focus during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form1Curriculum21.name}
                    value={form1Curriculum21.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "1.1.2.2 Total number of programmes during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form1Curriculum22.name}
                    value={form1Curriculum22.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 1.2 Stakeholder Participation */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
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
                <Typography gutterBottom>
                  {t(
                    "Inputs on curriculum design received from the following stakeholders were analyzed and incorporated into the curriculum during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  {/* Pass only the string name (not value) */}
                  <MultiSelectCheckboxField
                    QuestionId={"1.2"}
                    name="form1Curriculum2"
                    value={form1Curriculum2.value}
                    options={[
                      t("Students"),
                      t("Teachers"),
                      t("Employers / Industry"),
                      t("Alumni"),
                    ]}
                  />
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 1.3 Curriculum Flexibility */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("1.3 Curriculum Flexibility")}
              </Typography>
              {/* <HelpTooltip
                title={t(
                  "Sample evidence may be sought during verification for the claims made"
                )}
              /> */}
            </Box>
            <Typography gutterBottom>
              {t("Curriculum flexibility is reflected through the following:")}
            </Typography>
            <FormControl component="fieldset">
              <MultiSelectCheckboxField
                QuestionId={"1.3"}
                name="form1Curriculum3"
                value={form1Curriculum3.value}
                options={[
                  t("Choice Based Credit System (CBCS)"),
                  t("Multiple Entry and Multiple Exit (MEME)"),
                  t("Academic Bank of Credits"),
                  t("Major / Minor Options"),
                  t("Use of Bharatiya Bhashas in Learning and Teaching"),
                  t("Open Electives"),
                  t(
                    "Enabling multi-disciplinarity by providing range of electives"
                  ),
                ]}
              />
            </FormControl>
          </CardContent>
        </Card>
      </Grid>

      {/* 1.4 Practical and Industry Focus */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("1.4 Practical and Industry Focus")}
              </Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                  <Typography>
                    {t(
                      "1.4.1 Percentage of courses with emphasis on skill-based training, and/or field work during the last three years"
                    )}
                  </Typography>
                </Box>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "1.4.1.2 Number of courses with emphasis on skill-based training, and/or field work during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form1Curriculum42.name}
                    value={form1Curriculum42.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                  <Typography>
                    {t(
                      "1.4.2 Percentage of programmes with projects / internships, (semester-long, summer, winter, etc.) credited into the curriculum during the latest completed academic year"
                    )}
                  </Typography>
                </Box>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "1.4.2.3 Number of programmes with projects / internships, (semester-long, summer, winter, etc.) credited into the curriculum during the latest completed academic year."
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form1Curriculum44.name}
                    value={form1Curriculum44.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "1.4.2.4 Total number of programmes during the latest completed academic year."
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form1Curriculum45.name}
                    value={form1Curriculum45.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "1.4.3 Projects focusing Real life problems/ Capstone projects"
                  )}
                </Typography>
                {/* <FormControl component="fieldset">
                  <MultiSelectCheckboxField
                    QuestionId={"1.4.3"}
                    name={"form1Curriculum46"}
                    value={form1Curriculum46.value}
                    options={[]}
                  />
                </FormControl>
                 */}
                <FormControl component="fieldset">
                  <InputTextField
                    name={form1Curriculum49.name}
                    value={form1Curriculum49.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 1.5 Skill Orientation */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">{t("1.5 Skill Orientation")}</Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "Skill-oriented Courses as per NCrF and offered by the institution are aligned with:"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <RadioGroup
                    row
                    aria-label="form1Curriculum5"
                    name="form1Curriculum5"
                    value={form1Curriculum5.value}
                    onChange={(event) => {
                      setFieldValue("form1Curriculum5", event.target.value);
                    }}
                  >
                    <FormControlLabel
                      value="0"
                      control={<Radio />}
                      label={t("NSQF only")}
                    />
                    <FormControlLabel
                      value="1"
                      control={<Radio />}
                      label={t("NHEQF only")}
                    />
                    <FormControlLabel
                      value="2"
                      control={<Radio />}
                      label={t("NSQF & NHEQF")}
                    />
                  </RadioGroup>
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 1.6 Indian Knowledge System */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("1.6 Indian Knowledge System")}
              </Typography>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "The promotion of Indian Knowledge System (IKS) is done through"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <MultiSelectCheckboxField
                    QuestionId={"1.6"}
                    name="form1Curriculum6"
                    value={form1Curriculum6.value}
                    options={[
                      t("Guest lectures on IKS"),
                      t("Workshops/seminars on IKS"),
                      t("Components of IKS in core curriculum"),
                    ]}
                  />
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 1.7 Online and Blended Learning */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {t("1.7 Online and Blended Learning")}
                </Typography>
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "Percentage of online courses offered through SWAYAM / SWAYAM Plus and other platforms recognized by the University, and credited into the curriculum during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "1.7.1 Number of online courses offered through SWAYAM / SWAYAM Plus and other platforms recognized by the University, and credited into the curriculum during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form1Curriculum71.name}
                    value={form1Curriculum71.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 1.8 Curriculum Revision */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {t("1.8 Curriculum Revision")}
                </Typography>
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {
                    "Percentage of courses introduced or revised across all programmes during the last three years"
                  }
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "1.8.1 Number of courses introduced or revised vis-a-vis university prescribed curriculum across all programmes during the last three years"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form1Curriculum81.name}
                    value={form1Curriculum81.value}
                    label={t("Please Enter Number")}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography gutterBottom>
                  {t(
                    "1.8.2 While reviewing the Curriculum whether the institution is focusing on multi-disciplinary learning?"
                  )}
                </Typography>
                <FormControl component="fieldset">
                  <YesNoField
                    name={form1Curriculum82.name}
                    value={form1Curriculum82.value}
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

export default CurriculamATC;
