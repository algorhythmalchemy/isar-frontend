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

import HelpTooltip from "@/components/InputFields/HelpTool";
import InputTextField from "@/components/InputFields/InputTextField";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import SupportingDocument from "@/components/InputFields/SuportingDocument";
import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";
import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";
import FinancialYearField from "@/components/InputFields/FincialYearField";

import {
  section1,
  section2,
  section3,
  section4,
} from "../ExtendedProfile/dataSKU";
import { getExtendedProfile } from "@/container/IsarPages/ISARAPIServices";
import routes from "@/utils/routes";
function ExtendedProfileSKU({
  SubmitForm,
  setCountValue,
  disabled,
  QuestionData,
  Ref,
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [form0Field1, errorForm0Field1] = useField("form0Field1");
  const [form0Field2, errorForm0Field2] = useField("form0Field2");
  const [form0Field3, errorForm0Field3] = useField("form0Field3");
  const [form0Field1Doc, errorForm0Field1Doc] = useField("form0Field1Doc");
  const [form0Field2Doc, errorForm0Field2Doc] = useField("form0Field2Doc");
  const [form0Field3Doc, errorForm0Field3Doc] = useField("form0Field3Doc");
  const [form0Field4, errorForm0Field4] = useField("form0Field4");
  const [form0Field4Doc, errorForm0Field4Doc] = useField("form0Field4Doc");
  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchExtendedProfile();
    }
  }, [InstId]);

  const fetchExtendedProfile = () => {
    getExtendedProfile(InstId, API_VARIANT_TYPE?.SK_UNIVERSITY)
      .then((res) => {
        if (res) {
          setFieldValue("form0Field1", [
            {
              year1: res?.lastThreeYearStudentsCountYear1,
              year2: res?.lastThreeYearStudentsCountYear2,
              year3: res?.lastThreeYearStudentsCountYear3,
            },
          ]);
          setFieldValue("form0Field2", [
            {
              year1: res?.lastThreeYearTeachersCountYear1,
              year2: res?.lastThreeYearTeachersCountYear2,
              year3: res?.lastThreeYearTeachersCountYear3,
            },
          ]);
          setFieldValue(
            "form0Field1Doc",
            res?.lastThreeYearStudentCountSupportingDocuments || [
              { purpose: "", fileId: "", questionId: "0.1", previewUrl: "" },
            ]
          );
          setFieldValue(
            "form0Field2Doc",
            res?.lastThreeYearTeachersCountSupportingDocuments || [
              { purpose: "", fileId: "", questionId: "0.2", previewUrl: "" },
            ]
          );
          setFieldValue(
            "form0Field3",
            res?.lastThreeYearTeachersWithoutRepeatCount || ""
          );
          setFieldValue(
            "form0Field3Doc",
            res?.lastThreeYearTeachersWithoutRepeatCountSupportingDocuments || [
              { purpose: "", fileId: "", questionId: "0.3", previewUrl: "" },
            ]
          );

          setFieldValue(
            "form0Field4",
            res?.numberOfCoursesWithoutRepeatCount || ""
          );
          setFieldValue(
            "form0Field4Doc",
            res?.numberOfCoursesWithoutRepeatCountSupportingDocuments || [
              { purpose: "", fileId: "", questionId: "0.4", previewUrl: "" },
            ]
          );
        } else {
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
          id="0.1"
          key={"0.1"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t(
                  "1. Number of students enrolled year-wise during the last three years"
                )}
              </Typography>
              <HelpTooltip
                title={
                  <ul>
                    {section1?.map((item, index) => (
                      <li key={index}>{t(item)}</li>
                    ))}
                  </ul>
                }
              />
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["0.1"]?.review2?.reviewer2Decision ===
                      undefined ||
                    QuestionData?.["0.1"]?.review2?.reviewer2Decision !==
                      "rejected"
                  }
                  name={form0Field1.name}
                  value={form0Field1.value}
                  option={[
                    "Total revenue income from multiple sources like fees, R&D grants, salary grants,alumni contribution, consultancy, endowments, donation, scholarships, etc",
                  ]}
                  label="Financial Year"
                />
              </Grid>
            </Grid>
            <Grid>
              <Box>
                <Box sx={{ display: "flex", mt: 2 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  {/* <HelpTooltip title="Upload your curriculum‐3 supporting doc here" /> */}
                </Box>

                {form0Field1Doc.value.map((item, idx) => (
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
                        QuestionData?.["0.1"]?.review2?.reviewer2Decision ===
                          undefined ||
                        QuestionData?.["0.1"]?.review2?.reviewer2Decision !==
                          "rejected"
                      }
                      QuestionId={"0.1"}
                      nameFile={`form0Field1Doc[${idx}].fileId`}
                      namepreviewUrl={`form0Field1Doc[${idx}].previewUrl`}
                      namePurpose={`form0Field1Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = form0Field1Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileItem: file } : d
                        );
                        dispatch(saveStep({ form0Field1Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form0Field1Doc.value.map((d, i) =>
                          i === idx ? { ...d, discription: desc } : d
                        );
                        dispatch(saveStep({ form0Field1Doc: updated }));
                      }}
                    />
                  </Box>
                ))}
              </Box>
            </Grid>
            {QuestionData?.["0.1"]?.review2?.reviewer2Decision === "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`0.questions[0.1]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["0.1"]?.review2?.reviewer2Message
                  }
                  groupId="extendedProfile"
                  sectionId="0"
                  questionId="0.1"
                />
              )}

            {QuestionData?.["0.1"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["0.1"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["0.1"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="0.2"
          key={"0.2"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t(
                  "2. Number of full-time teachers on rolls including Trainers/Instructors year-wise during the last three years"
                )}
              </Typography>
              <HelpTooltip
                title={
                  <ul>
                    {section2?.map((item, index) => (
                      <li key={index}>{t(item)}</li>
                    ))}
                  </ul>
                }
              />
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  disabled={
                    disabled ||
                    QuestionData?.["0.2"]?.review2?.reviewer2Decision ===
                      undefined ||
                    QuestionData?.["0.2"]?.review2?.reviewer2Decision !==
                      "rejected"
                  }
                  name={form0Field2.name}
                  value={form0Field2.value}
                  option={[
                    "Total revenue income from multiple sources like fees, R&D grants, salary grants,alumni contribution, consultancy, endowments, donation, scholarships, etc",
                  ]}
                  label="Financial Year"
                />
              </Grid>
            </Grid>
            <Grid>
              <Box>
                <Box sx={{ display: "flex", mt: 2 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  {/* <HelpTooltip title="Upload your curriculum‐3 supporting doc here" /> */}
                </Box>

                {form0Field2Doc.value.map((item, idx) => (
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
                        QuestionData?.["0.2"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"0.2"}
                      nameFile={`form0Field2Doc[${idx}].fileId`}
                      namepreviewUrl={`form0Field2Doc[${idx}].previewUrl`}
                      namePurpose={`form0Field2Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = form0Field2Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileItem: file } : d
                        );
                        dispatch(saveStep({ form0Field2Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form0Field2Doc.value.map((d, i) =>
                          i === idx ? { ...d, discription: desc } : d
                        );
                        dispatch(saveStep({ form0Field2Doc: updated }));
                      }}
                    />
                  </Box>
                ))}
              </Box>
            </Grid>
            {QuestionData?.["0.2"]?.review2?.reviewer2Decision === "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`0.questions[0.2]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["0.2"]?.review2?.reviewer2Message
                  }
                  groupId="extendedProfile"
                  sectionId="0"
                  questionId="0.2"
                />
              )}

            {QuestionData?.["0.2"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["0.2"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["0.2"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="0.3"
          key={"0.3"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t(
                  "3. Number of full-time teachers on rolls including Trainers/Instructors (without repeat count) during the last three years"
                )}
              </Typography>
              <HelpTooltip
                title={
                  <ul>
                    {section3?.map((item, index) => (
                      <li key={index}>{t(item)}</li>
                    ))}
                  </ul>
                }
              />
            </Box>
            <Grid container direction="column" spacing={2}>
              <FormControl
                component="fieldset"
                error={Boolean(
                  errorForm0Field3.touched && errorForm0Field3.error
                )}
              >
                <InputTextField
                  disabled={
                    disabled ||
                    QuestionData?.["0.3"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form0Field3.name}
                  value={form0Field3.value}
                />
                {errorForm0Field3.touched && errorForm0Field3.error && (
                  <FormHelperText>{errorForm0Field3.error}</FormHelperText>
                )}
              </FormControl>
            </Grid>
            <Grid>
              <Box>
                <Box sx={{ display: "flex", mt: 2 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  {/* <HelpTooltip title="Upload your curriculum‐3 supporting doc here" /> */}
                </Box>

                {form0Field3Doc.value.map((item, idx) => (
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
                        QuestionData?.["0.3"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"0.3"}
                      nameFile={`form0Field3Doc[${idx}].fileId`}
                      namepreviewUrl={`form0Field3Doc[${idx}].previewUrl`}
                      namePurpose={`form0Field3Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = form0Field3Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileItem: file } : d
                        );
                        dispatch(saveStep({ form0Field3Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form0Field3Doc.value.map((d, i) =>
                          i === idx ? { ...d, discription: desc } : d
                        );
                        dispatch(saveStep({ form0Field3Doc: updated }));
                      }}
                    />
                  </Box>
                ))}
              </Box>
            </Grid>
            {QuestionData?.["0.3"]?.review2?.reviewer2Decision === "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`0.questions[0.3]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["0.3"]?.review2?.reviewer2Message
                  }
                  groupId="extendedProfile"
                  sectionId="0"
                  questionId="0.3"
                />
              )}

            {QuestionData?.["0.3"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["0.3"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["0.3"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>

      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="0.4"
          key={"0.4"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t(
                  "4. Number of courses (without repeat count) across all the programmes during the last three years."
                )}
              </Typography>
              <HelpTooltip
                title={
                  <ul>
                    {section4?.map((item, index) => (
                      <li key={index}>{t(item)}</li>
                    ))}
                  </ul>
                }
              />
            </Box>
            <Grid container direction="column" spacing={2}>
              <FormControl
                component="fieldset"
                error={Boolean(
                  errorForm0Field3.touched && errorForm0Field3.error
                )}
              >
                <InputTextField
                  disabled={
                    disabled ||
                    QuestionData?.["0.4"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name={form0Field4.name}
                  value={form0Field4.value}
                />
                {errorForm0Field3.touched && errorForm0Field3.error && (
                  <FormHelperText>{errorForm0Field3.error}</FormHelperText>
                )}
              </FormControl>
            </Grid>
            <Grid>
              <Box>
                <Box sx={{ display: "flex", mt: 2 }}>
                  <Typography>{t("Supporting Document")}</Typography>
                  {/* <HelpTooltip title="Upload your curriculum‐3 supporting doc here" /> */}
                </Box>

                {form0Field4Doc.value.map((item, idx) => (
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
                        QuestionData?.["0.4"]?.review2?.reviewer2Decision !=
                          "rejected"
                      }
                      QuestionId={"0.4"}
                      nameFile={`form0Field4Doc[${idx}].fileId`}
                      namepreviewUrl={`form0Field4Doc[${idx}].previewUrl`}
                      namePurpose={`form0Field4Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".xls,.xlsx"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = form0Field4Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileItem: file } : d
                        );
                        dispatch(saveStep({ form0Field4Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form0Field4Doc.value.map((d, i) =>
                          i === idx ? { ...d, discription: desc } : d
                        );
                        dispatch(saveStep({ form0Field4Doc: updated }));
                      }}
                    />
                  </Box>
                ))}
              </Box>
            </Grid>
            {QuestionData?.["0.4"]?.review2?.reviewer2Decision === "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`0.questions[0.4]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["0.4"]?.review2?.reviewer2Message
                  }
                  groupId="extendedProfile"
                  sectionId="0"
                  questionId="0.4"
                />
              )}

            {QuestionData?.["0.4"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["0.4"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["0.4"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}

export default ExtendedProfileSKU;
