import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { useField, useFormikContext } from "formik";
import IconButton from "@mui/material/IconButton";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import AddIcon from "@mui/icons-material/Add";
import GlobalTemplateDownload from "@/components/GlobalTemplateDownload/GlobalTemplateDownload";
import HelpTooltip from "@/components/InputFields/HelpTool";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import NaaCLoader from "@/components/NaaCLoader";
import { getExtendedCurricularEngagements } from "@/container/IsarPages/ISARAPIServices";
import { useAuth } from "@/context/AuthContext";
import { API_VARIANT_TYPE } from "@/utils/constant";
import SupportingDocument from "@/components/InputFields/SuportingDocument";
import LevelTableFieldAffiliated from "@/components/InputFields/LevelTableFieldAffiliated";
import CommonClarificationField from "@/components/InputFields/CommonClarificationField";
import CommonCalrificationReplay from "@/components/InputFields/CommonCalrificationReplay";

const ExtendedCurricularTEAFC = ({
  setCountValue,
  disabled,
  QuestionData,
  SubmitForm,
  Ref,
  FieldId,
}) => {
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();
  const [loading, setLoading] = useState(false);
  const [form6Field1, errorForm6Field1] = useField("form6Field1");
  const [form6Field2, errorForm6Field2] = useField("form6Field2");
  const [form6Field3, errorForm6Field3] = useField("form6Field3");

  // Document arrays
  const [form6Field4Mulity, errorForm6Field4Mulity] =
    useField("form6Field4Mulity");

  // Nested object arrays
  const [form6Field8, errorForm6Field8] = useField("form6Field8");

  // Another document array
  const [form6Field9Doc, errorForm6Field9Doc] = useField("form6Field9Doc");

  // More arrays
  const [form6Field10, errorForm6Field10] = useField("form6Field10");
  const [form6Field11, errorForm6Field11] = useField("form6Field11");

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
      fetchExtendedCurricular();
    }
  }, [InstId, FieldId]);

  const fetchExtendedCurricular = () => {
    setLoading(true);
    getExtendedCurricularEngagements(InstId, API_VARIANT_TYPE?.TE_COLLEGE)
      .then((res) => {
        if (res) {
          setCountValue(6);
          setFieldValue(
            "form6Field1",
            res?.domainRelatedEngagements?.supportingDocuments === null
              ? []
              : res?.domainRelatedEngagements?.supportingDocuments?.map(
                  (item) => ({
                    optionId: item?.optionId,
                    documents: item,
                  })
                )
          );

          setFieldValue(
            "form6Field2",
            res?.culturalEngagements?.supportingDocuments === null
              ? []
              : res?.culturalEngagements?.supportingDocuments?.map((item) => ({
                  optionId: item?.optionId,
                  documents: item,
                }))
          );

          setFieldValue(
            "form6Field3",
            res?.mentalWellbeing?.supportingDocuments === null
              ? []
              : res?.mentalWellbeing?.supportingDocuments?.map((item) => ({
                  optionId: item?.optionId,
                  documents: item,
                }))
          );
          // if you still want the raw docs array
          setFieldValue(
            "form6Field4Mulity",

            res?.valueEducation?.supportingDocuments === null
              ? []
              : res?.valueEducation?.supportingDocuments?.map((item) => ({
                  optionId: item?.optionId,
                  documents: item,
                }))
          );

          setFieldValue("form6Field8", [
            res?.sportsParticipation?.participationData?.interCollegiate || {
              year1: "",
              year2: "",
              year3: "",
            },
            res?.sportsParticipation?.participationData?.state || {
              year1: "",
              year2: "",
              year3: "",
            },
            res?.sportsParticipation?.participationData?.regional || {
              year1: "",
              year2: "",
              year3: "",
            },
            res?.sportsParticipation?.participationData?.national || {
              year1: "",
              year2: "",
              year3: "",
            },
          ]);
          setFieldValue(
            "form6Field9Doc",
            res?.sportsParticipation?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "6.2.2", previewUrl: "" },
            ]
          );

          setFieldValue(
            "form6Field10",
            res?.communityAndHealth?.supportingDocuments === null
              ? []
              : res?.communityAndHealth?.communityFocus?.supportingDocuments?.map(
                  (item) => ({
                    optionId: item?.optionId,
                    documents: item,
                  })
                )
          );

          // other‑details field
          setFieldValue(
            "form6OtherCommunityDetails",
            res?.communityAndHealth?.communityFocus?.otherCommunityDetails
          );

          setFieldValue(
            "form6Field11",
            res?.communityAndHealth?.supportingDocuments === null
              ? []
              : res?.communityAndHealth?.healthRelated?.supportingDocuments?.map(
                  (item) => ({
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
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="6.1"
          key={"6.1"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                6.1 Domain-related Clubs and Activities
              </Typography>
              {/* <HelpTooltip title="Year of graduation of latest Batch" /> */}
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  6.1.1 Institution has established domain-related clubs
                </Typography>

                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["6.1"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form6Field1"
                  value={form6Field1.value}
                  options={[
                    "Domain Clubs",
                    "Workshops, Seminars, any other activities conducted by the clubs",
                    "Participation of other institutions in such activities conducted by the clubs",
                    "None of the above",
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["6.1"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`6.questions[6.1]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["6.1"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="6"
                  questionId="6.1"
                />
              )}
            {QuestionData?.["6.1"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["6.1"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["6.1"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="6.2"
          key={"6.2"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                6.2 Cultural Clubs, Sports Clubs, Activities and Festivals
              </Typography>
              {/* <HelpTooltip title="Year of graduation of latest Batch" /> */}
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  6.2.1 Institution has established Cultural Clubs
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["6.2"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form6Field2"
                  value={form6Field2.value}
                  options={[
                    "Cultural Clubs",
                    "Ek Bharat Shreshta Bharat, Cultural activities, any other activities/festivals conducted by the clubs",
                    "Participation of other institutions in the activities of the clubs",
                    "Involvement of Cultural/Professional organizations in the activities of the clubs",
                    "None of the above",
                  ]}
                />
              </Grid>
            </Grid>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  6.2.2 Percentage of students who participated in sports events
                  organized by other institutions at the Inter-Collegiate
                  (University), District, State, Regional and National levels
                  during the last three years
                </Typography>
                <Typography variant="body1" gutterBottom>
                  6.2.2.1 Number of students who participated in sports
                </Typography>

                <LevelTableFieldAffiliated
                  disabled={
                    disabled ||
                    QuestionData?.["6.2"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form6Field8"
                  value={values.form6Field8}
                />
                <Grid size={{ xs: 12 }}>
                  <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                    <Typography>Supporting Document</Typography>
                    <HelpTooltip
                      title={
                        <ul>
                          {[
                            "List and report for each community activity, with a specific mention of the number of students who participated and the details of the collaborating agency certified by the competent authority",
                            "Photographs, media articles and any other supporting documents of relevance with proper captions and dates to be provided",
                          ].map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                        </ul>
                      }
                    />
                  </Box>

                  {form6Field9Doc.value.map((item, idx) => (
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
                          QuestionData?.["6.2"]?.review2?.reviewer2Decision !=
                            "rejected"
                        }
                        QuestionId="6.2.2"
                        nameFile={`form6Field9Doc[${idx}].fileId`}
                        namepreviewUrl={`form6Field9Doc[${idx}].previewUrl`}
                        namePurpose={`form6Field9Doc[${idx}].purpose`}
                        value={item.fileId}
                        acceptedFileTypes=".pdf,.xls,.xlsx"
                        maxFileSizeMB={10}
                        title="Choose a file"
                        placeholder="upload supporting document"
                      />

                      {form6Field9Doc.value.length > 1 && (
                        <IconButton
                          disabled={
                            disabled ||
                            QuestionData?.["6.2"]?.review2?.reviewer2Decision !=
                              "rejected"
                          }
                          size="small"
                          onClick={() => handleRemove("form6Field9Doc", idx)}
                          sx={{ ml: 1, color: "error.main" }}
                          aria-label="Remove this documents"
                        >
                          <DeleteOutlineOutlinedIcon fontSize="small" />
                        </IconButton>
                      )}

                      {idx === form6Field9Doc.value.length - 1 &&
                        form6Field9Doc.value.length < 5 && (
                          <IconButton
                            disabled={
                              disabled ||
                              QuestionData?.["6.2"]?.review2
                                ?.reviewer2Decision != "rejected"
                            }
                            size="small"
                            onClick={() => handleAdd("form6Field9Doc", "10.1")}
                            sx={{ color: "#162F6A", ml: 1 }}
                            aria-label="Add another documents"
                          >
                            <AddIcon fontSize="small" />
                          </IconButton>
                        )}
                    </Box>
                  ))}
                </Grid>
              </Grid>
            </Grid>
            {QuestionData?.["6.2"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`6.questions[6.2]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["6.2"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="6"
                  questionId="6.2"
                />
              )}

            {QuestionData?.["6.2"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["6.2"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["6.2"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                6.3 Mental Well-being Clubs and Activities
              </Typography>
              <HelpTooltip title="Attendance certificates of selected students’ and faculty members may be sought during verification" />
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  6.3.1 Activities or clubs involved in promoting mental
                  well-being of students/faculty/staff
                </Typography>

                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["6.3"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form6Field3"
                  value={form6Field3.value}
                  options={[
                    "Yoga",
                    "Counselling",
                    "Meditation",
                    "Availability of trained counsellors",
                    "None of the above",
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["6.3"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`6.questions[6.3]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["6.3"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="6"
                  questionId="6.3"
                />
              )}

            {QuestionData?.["6.3"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["6.3"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["6.3"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
          id="6.4"
          key={"6.4"}
          ref={Ref}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">6.4 Value Education </Typography>
              {/* <HelpTooltip title="Year of graduation of latest Batch" /> */}
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid>
                <Typography variant="h6">
                  6.4.1 Activities which focus on inculcating values, ethics,
                  morals, etc., during the last three years.
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["6.4"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form6Field4Mulity"
                  value={form6Field4Mulity.value}
                  options={[
                    "Courses on Value Education (credit)",
                    "Lectures/seminars on Value Education",
                    "Brainstorming and other regular practices related to lecture/seminars Value Educationion",
                    "None of the above",
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["6.4"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`6.questions[6.4]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["6.4"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="6"
                  questionId="6.4"
                />
              )}

            {QuestionData?.["6.4"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["6.4"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["6.4"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            {/* <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                6.5 Sports Clubs/Teams and Activities
              </Typography>
              <HelpTooltip title="Random 5% sample (system generated) certificate of students’ participation may be asked during validation" />
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  6.5 Community Related Activities
                </Typography>
                <HelpTooltip title="Random 5% sample (system generated) certificate of students’ participation may be asked during validation" />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"6.5"}
                  attributeType={"affiliated"}
                />
              </Box>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  6.5.1 Community focused social awareness activities conducted
                  by the institution on communities can be illustrated through
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["6.5"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form6Field10"
                  value={form6Field10.value}
                  otherDetailsName="form6OtherCommunityDetails"
                  options={[
                    "Improved gender ratio",
                    "Improved GER",
                    "Clean Village / Swachh Bharat",
                    "Disease-free village",
                    "Awareness on finiteness of resources",
                    "Constitutional awareness",
                    "Eco-friendly communities/villages",
                    "Improved literacy levels / NIPUN Bharat",
                    "Empowered women communities",
                    "School reach-out programmes",
                    "Energy literacy awareness",
                    "Electoral literacy",
                    "Any other to be specified",
                    "None of the above",
                  ]}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  6.5.2 Health and Hygiene-related activities
                </Typography>
                <MultiSelectCheckboxField
                  disabled={
                    disabled ||
                    QuestionData?.["6.5"]?.review2?.reviewer2Decision !=
                      "rejected"
                  }
                  name="form6Field11"
                  value={form6Field11.value}
                  options={[
                    "Medical camps",
                    "Blood donation camps",
                    "Promoting village sports",
                    "Educating rural students",
                    "Preventive camps for disease / disorder",
                    "Awareness camps for disease / disorder",
                    "Sex education camp",
                    "Vaccination awareness",
                    "None of the above",
                  ]}
                />
              </Grid>
            </Grid>
            {QuestionData?.["6.5"]?.review2?.reviewer2Decision == "rejected" &&
              !disabled && (
                <CommonClarificationField
                  SubmitForm={SubmitForm}
                  FormName={`6.questions[6.5]clarification.heiResponse`}
                  ClarificationMessage={
                    QuestionData?.["6.5"]?.review2?.reviewer2Message
                  }
                  groupId="b"
                  sectionId="6"
                  questionId="6.5"
                />
              )}

            {QuestionData?.["6.5"]?.review2?.reviewer2Decision === "rejected" &&
              disabled && (
                <CommonCalrificationReplay
                  message={QuestionData?.["6.5"]?.review2?.reviewer2Message}
                  reply={QuestionData?.["6.5"]?.clarification?.heiResponse}
                />
              )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default ExtendedCurricularTEAFC;
