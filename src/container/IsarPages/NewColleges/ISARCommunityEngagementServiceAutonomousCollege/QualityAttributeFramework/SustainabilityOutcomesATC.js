import React, { useEffect } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import { useField, useFormikContext } from "formik";
import { useTranslation } from "react-i18next";

import FinancialYearField from "@/components/InputFields/FincialYearField";
import HelpTooltip from "@/components/InputFields/HelpTool";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";

import { useAuth } from "@/context/AuthContext";
import { getAllDataFormNew } from "@/lib/axiosApiServices";
import TextField from "@mui/material/TextField";

const SustainabilityOutcomesATC = ({ setCountValue, onFormLoadComplete }) => {
  const { t } = useTranslation();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  // --- Existing Field Hooks ---
  const [form10Field3] = useField("form10Field3");
  const [form10Field5] = useField("form10Field5");
  const [form10Field7] = useField("form10Field7");
  const [form10Field9] = useField("form10Field9");
  const [form10Field11] = useField("form10Field11");
  const [form10Field12] = useField("form10Field12");
  const [form10Field13] = useField("form10Field13");
  const [form10Field12New] = useField("form10Field12New");
  const [form10Field12New1] = useField("form10Field12New1");
  const [form10Field12New3] = useField("form10Field12New3");
  const [form10Field12New4] = useField("form10Field12New4");
  const [form10FB, errorForm10FB] = useField("form10FB");

  // --- START: ADD NEW FIELD HOOKS FOR "OTHER" TEXT FIELDS ---
  // For question 10.1.4 "Any other, please specify"
  useField("greenLivelihoodOtherDetails");
  // For question 10.1.5 "Any other, please specify"
  useField("economicBenefitsOtherDetails");
  // For question 10.3 "Any other, please specify"
  useField("form10OtherMeasureDetails");
  // --- END: ADD NEW FIELD HOOKS ---

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchSustainabilityOutcomes();
    }
  }, [InstId]);

  const fetchSustainabilityOutcomes = () => {
    getAllDataFormNew(InstId, 10)
      .then((res) => {
        if (res) {
          setCountValue(4);
          onFormLoadComplete();

          setFieldValue("form10Field3", [
            res?.communityActivities?.nssNccActivities?.activitiesConducted,
          ]);
          setFieldValue("form10Field5", [
            res?.communityActivities?.nssNccActivities?.studentsParticipated,
          ]);
          setFieldValue("form10Field7", [
            res?.communityActivities?.collaborationActivities
              ?.totalCommunityActivities,
          ]);
          setFieldValue("form10Field9", [
            res?.communityActivities?.collaborationActivities
              ?.collaborationActivitiesConducted,
          ]);
          setFieldValue(
            "form10Field10Doc",
            res?.communityActivities?.supportingDocuments || [
              { purpose: "", fileId: "", questionId: "10.1", previewUrl: "" },
            ]
          );
          setFieldValue(
            "form10Field11",
            res?.waterAndWasteManagement?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );
          setFieldValue(
            "form10Field12",
            res?.netZeroProgression?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );
          setFieldValue(
            "form10OtherMeasureDetails",
            res?.netZeroProgression?.otherMeasureDetails || ""
          );
          setFieldValue(
            "form10Field13",
            res?.greenAudits?.supportingDocuments.map((item) => ({
              optionId: item?.optionId,
              documents: item,
            }))
          );
          setFieldValue(
            "form10Field12New",
            res?.communityActivities?.initiativesToImproveEnvQuality?.selectedOptionIds.map(
              (id) => ({
                optionId: id,
                documents:
                  res.communityActivities.initiativesToImproveEnvQuality.supportingDocuments.find(
                    (doc) => doc.optionId === id
                  ) || { questionId: "10.1.3", optionId: id },
              })
            ) || []
          );
          setFieldValue(
            "form10Field12New1",
            res?.communityActivities?.greenLivelihoodOpportunities?.selectedOptionIds.map(
              (id) => ({
                optionId: id,
                documents:
                  res.communityActivities.greenLivelihoodOpportunities.supportingDocuments.find(
                    (doc) => doc.optionId === id
                  ) || { questionId: "10.1.4", optionId: id },
              })
            ) || []
          );
          setFieldValue(
            "form10Field12New3",
            res?.communityActivities?.economicBenefitsToCommunity?.selectedOptionIds.map(
              (id) => ({
                optionId: id,
                documents:
                  res.communityActivities.economicBenefitsToCommunity.supportingDocuments.find(
                    (doc) => doc.optionId === id
                  ) || { questionId: "10.1.5", optionId: id },
              })
            ) || []
          );
          setFieldValue(
            "form10Field12New4",
            res?.communityActivities?.localPolicyInfluence?.selectedOptionIds.map(
              (id) => ({
                optionId: id,
                documents:
                  res.communityActivities.localPolicyInfluence.supportingDocuments.find(
                    (doc) => doc.optionId === id
                  ) || { questionId: "10.1.6", optionId: id },
              })
            ) || []
          );

          // --- START: POPULATE "OTHER" TEXT FIELDS FROM API ---
          // NOTE: Add the correct path from your API response if it exists.
          setFieldValue(
            "greenLivelihoodOtherDetails",
            res?.communityActivities?.greenLivelihoodOpportunities
              ?.otherDetails || ""
          );
          setFieldValue(
            "economicBenefitsOtherDetails",
            res?.communityActivities?.economicBenefitsToCommunity
              ?.otherDetails || ""
          );
          // --- END: POPULATE "OTHER" TEXT FIELDS FROM API ---
        } else {
          console.error("No data found");
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };

  return (
    <Grid container direction="column" spacing={3}>
      {/* 10.1 Community Activities */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  {t("10.1 Community Activities/Promotion of SDGs")}
                </Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        "Only extension activities for the benefit of the community will be considered",
                        "Exclude national festivals",
                      ].map((item, index) => (
                        <li key={index}>{t(item)}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              {/* Fields 10.1.1 to 10.1.2.2 */}
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "10.1.1 Percentage of student’s participation in community activities during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "10.1.1.1 Number of activities conducted by NSS/NCC and/or other recognized bodies for community engagement year-wise during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <FinancialYearField
                  name={form10Field3.name}
                  value={form10Field3.value}
                  option={[
                    "Number of activities conducted by NSS/NCC and/or other recognized bodies for community engagement",
                  ]}
                  label={t("Academic Year")}
                />
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "10.1.1.2 Number of students who participated in activities conducted by NSS/NCC and/or other recognized bodies for community engagement year-wise during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <FinancialYearField
                  name={form10Field5.name}
                  value={form10Field5.value}
                  option={[
                    "Number of students who participated in activities conducted by NSS/NCC and/or other recognized bodies for community engagement",
                  ]}
                  label={t("Academic Year")}
                />
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "10.1.2 Percentage of community activities conducted in collaboration with industry/NGOs/ professional bodies during the last three years"
                  )}
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "10.1.2.1 Total number of community engagement activities conducted year-wise during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <FinancialYearField
                  name={form10Field7.name}
                  value={form10Field7.value}
                  option={[
                    "Total number of community engagement activities conducted",
                  ]}
                  label={t("Academic Year")}
                />
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                  {t(
                    "10.1.2.2 Number of activities conducted in collaboration with industry/NGOs/ professional bodies for community engagement year-wise during the last three years"
                  )}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <FinancialYearField
                  name={form10Field9.name}
                  value={form10Field9.value}
                  option={[
                    "Number of activities conducted in collaboration with industry/NGOs/ professional bodies for community engagement",
                  ]}
                  label={t("Academic Year")}
                />
              </Grid>

              <CardContent>
                {/* 10.1.3 */}
                <Grid item xs={12}>
                  <Typography variant="body1" gutterBottom>
                    {t(
                      "10.1.3 Initiatives taken by the HEI to improve community environmental quality"
                    )}
                  </Typography>
                  <MultiSelectCheckboxField
                    QuestionId="10.1.3"
                    name="form10Field12New"
                    value={form10Field12New.value}
                    options={[
                      t("Reduced pollution"),
                      t("Increased green cover"),
                      t("Improved waste management"),
                      t("Reduction in carbon footprint/energy usage"),
                    ]}
                  />
                </Grid>
                {/* 10.1.4 */}
                <Grid item xs={12}>
                  <Typography variant="body1" gutterBottom>
                    {t(
                      "10.1.4 HEI’s intervention led to green livelihood opportunities in the community"
                    )}
                  </Typography>
                  <MultiSelectCheckboxField
                    QuestionId="10.1.4"
                    name="form10Field12New1"
                    value={form10Field12New1.value}
                    otherDetailsName={"greenLivelihoodOtherDetails"} // Pass the field name here
                    options={[
                      t("Organic farming"),
                      t("Solar technician roles"),
                      t("Agriculture entrepreneur"),
                      t("Any other, please specify"), // This text will trigger the textbox
                    ]}
                  />
                </Grid>
                {/* 10.1.5 */}
                <Grid item xs={12}>
                  <Typography variant="body1" gutterBottom>
                    {t(
                      "10.1.5 Economic benefits to community members as a result of sustainability programs"
                    )}
                  </Typography>
                  <MultiSelectCheckboxField
                    QuestionId="10.1.5"
                    name="form10Field12New3"
                    value={form10Field12New3.value}
                    otherDetailsName={"economicBenefitsOtherDetails"} // Pass the field name here
                    options={[
                      t("Reduced energy bills"),
                      t("Increased income from eco-friendly enterprises"),
                      t("Any other, please specify"), // This text will trigger the textbox
                    ]}
                  />
                </Grid>
                {/* 10.1.6 */}
                <Grid item xs={12}>
                  <Typography variant="body1" gutterBottom>
                    {t(
                      "10.1.6 Has the HEI influenced local policy or governance by working with panchayats or municipalities on sustainability Planning?"
                    )}
                  </Typography>
                  <MultiSelectCheckboxField
                    QuestionId="10.1.6"
                    name="form10Field12New4"
                    value={form10Field12New4.value}
                    options={[t("Yes"), t("No")]}
                  />
                </Grid>
              </CardContent>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 10.2 Water Conservation */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("10.2 Water Conservation and Waste Management")}
              </Typography>
            </Box>
            <Grid item xs={12}>
              <Typography variant="body1" gutterBottom>
                {t(
                  "The institution effectively implements measures to conserve resources and manage waste through"
                )}
              </Typography>
              <MultiSelectCheckboxField
                QuestionId="10.2"
                name="form10Field11"
                value={form10Field11.value}
                options={[
                  t(
                    "Rainwater Harvesting structures like Bore well recharge, Open well Recharge, Check dams, percolation and the like"
                  ),
                  t("Waste water recycling and management"),
                  t("Segregation of Solid Waste at Source"),
                  t("Bio-Waste Management"),
                  t("e-Waste Management"),
                  t("Paper waste recycling"),
                ]}
              />
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 10.3 Progressing towards Net Zero */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("10.3 Progressing towards Net Zero")}
              </Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "Diesel generator set as backup cannot be considered in this metric",
                    ].map((item, index) => (
                      <li key={index}>{t(item)}</li>
                    ))}
                  </ul>
                }
              />
            </Box>
            <Grid item xs={12}>
              <Typography variant="body1" gutterBottom>
                {t(
                  "The facilities for alternate sources of energy and energy conservation measures in the institution includes"
                )}
              </Typography>
              <MultiSelectCheckboxField
                QuestionId="10.3"
                name="form10Field12"
                value={form10Field12.value}
                otherDetailsName={"form10OtherMeasureDetails"}
                options={[
                  t("Solar energy/Wind Energy"),
                  t("Biogas plant"),
                  t("Sensor-based energy conservation"),
                  t("Use of LED bulbs/ power efficient equipment"),
                  t("Any other, please specify"),
                ]}
              />
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 10.4 Green Audits and Initiatives */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                {t("10.4 Green Audits and Initiatives")}
              </Typography>
            </Box>
            <Grid item xs={12}>
              <Typography variant="body1" gutterBottom>
                {t(
                  "10.4.1 Environmental Quality of the institution and its surrounding is regularly monitored by"
                )}
              </Typography>
              <MultiSelectCheckboxField
                QuestionId="10.4"
                name="form10Field13"
                value={form10Field13.value}
                options={[
                  t("Green Audit"),
                  t("Energy Audit"),
                  t("Maintaining Clean and Green Campus"),
                  t("Use of electric vehicles"),
                ]}
              />
            </Grid>
            <Grid item xs={12}>
              <Typography variant="body1" gutterBottom>
                {t(
                  "10.4.2 Number of local schools, local firm, or households replicated any green models demonstrated by the HEI?"
                )}
              </Typography>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Typography variant="h6" mb={2}>
              {t("Please provide if any specific feedback related to survey ")}
            </Typography>

            <TextField
              {...form10FB} // gives name, value, onChange, onBlur
              // label="Feedback"
              placeholder="Please enter your feedback..."
              multiline
              rows={7}
              fullWidth
              error={Boolean(errorForm10FB.touched && errorForm10FB.error)}
              helperText={errorForm10FB.touched && errorForm10FB.error}
            />
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default SustainabilityOutcomesATC;
