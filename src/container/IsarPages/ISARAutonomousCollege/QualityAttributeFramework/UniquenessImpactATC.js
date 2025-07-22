import React, { useEffect, useState } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import { useField, useFormikContext } from "formik";
import { useTranslation } from "react-i18next";

import HelpTooltip from "@/components/InputFields/HelpTool";
import SuportingDocument from "@/components/InputFields/SuportingDocument";

import { getUniquenessImpact } from "../ISARAutonomousAPIServices";

import { useAuth } from "@/context/AuthContext";

const UniquenessImpactATC = () => {
  const { t } = useTranslation();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [form11AttributeType, errorform11AttributeType] = useField(
    "form11AttributeType"
  );
  const [form11IUPartA1, errorform11IUPartA1] = useField("form11IUPartA1");
  const [form11IUPartA2, errorform11IUPartA2] = useField("form11IUPartA2");
  const [form11IUPartA3, errorform11IUPartA3] = useField("form11IUPartA3");
  const [form11IUPartA4, errorform11IUPartA4] = useField("form11IUPartA4");
  const [form11IUPartA5, errorform11IUPartA5StarDate] =
    useField("form11IUPartA5");
  const [form11IUPartA6, errorform11IUPartA5EndDate] =
    useField("form11IUPartA6");
  const [form11IUPartASD, errorform11IUPartASD] = useField("form11IUPartASD");

  const [form11IUPartB1, errorform11IUPartB1] = useField("form11IUPartB1");
  const [form11IUPartB2, errorform11IUPartB2] = useField("form11IUPartB2");
  const [form11IUPartB3, errorform11IUPartB3] = useField("form11IUPartB3");
  const [form11IUPartB4, errorform11IUPartB4] = useField("form11IUPartB4");
  const [form11IUPartB5, errorform11IUPartB5] = useField("form11IUPartB5");
  const [form11IUPartB6, errorform11IUPartB6] = useField("form11IUPartB6");
  const [form11IUPartB7, errorform11IUPartB7] = useField("form11IUPartB7");
  const [form11IUPartBSD, errorform11IUPartBSD] = useField("form11IUPartBSD");

  const [form11IUPartC1, errorform11IUPartC1] = useField("form11IUPartC1");
  const [form11IUPartC2, errorform11IUPartC2] = useField("form11IUPartC2");
  const [form11IUPartC3, errorform11IUPartC3] = useField("form11IUPartC3");
  const [form11IUPartC4, errorform11IUPartC4] = useField("form11IUPartC4");
  const [form11IUPartC5, errorform11IUPartC5] = useField("form11IUPartC5");
  const [form11IUPartCSD, errorform11IUPartCSD] = useField("form11IUPartCSD");

  const [form11SPartA1, errorform11SPartA1] = useField("form11SPartA1");
  const [form11SPartA2, errorform11SPartA2] = useField("form11SPartA2");
  const [form11SPartA3, errorform11SPartA3] = useField("form11SPartA3");
  const [form11SPartA4, errorform11SPartA4] = useField("form11SPartA4");
  const [form11SPartA5, errorform11SPartA5] = useField("form11SPartA5");
  const [form11SPartASD, errorform11SPartASD] = useField("form11SPartASD");

  const [form11SPartB1, errorform11SPartB1] = useField("form11SPartB1");
  const [form11SPartB2, errorform11SPartB2] = useField("form11SPartB2");
  const [form11SPartB3, errorform11SPartB3] = useField("form11SPartB3");
  const [form11SPartB4, errorform11SPartB4] = useField("form11SPartB4");
  const [form11SPartB5, errorform11SPartB5] = useField("form11SPartB5");
  const [form11SPartB6, errorform11SPartB6] = useField("form11SPartB6");
  const [form11SPartBSD, errorform11SPartBSD] = useField("form11SPartBSD");

  const [form11SPartC1, errorform11SPartC1] = useField("form11SPartC1");
  const [form11SPartC2, errorform11SPartC2] = useField("form11SPartC2");
  const [form11SPartC3, errorform11SPartC3] = useField("form11SPartC3");
  const [form11SPartC4, errorform11SPartC4] = useField("form11SPartC4");
  const [form11SPartC5, errorform11SPartC5] = useField("form11SPartC5");
  const [form11SPartCSD, errorform11SPartCSD] = useField("form11SPartCSD");

  const [currentPageInstitutional, setCurrentPageInstitutional] = useState(1); // 1 = A, 2 = B, 3 = C
  const [currentPageSituatedness, setCurrentPageSituatedness] = useState(1); // 1 = A, 2 = B, 3 = C

  const handleNextInstitutional = () => {
    if (currentPageInstitutional < 3)
      setCurrentPageInstitutional(currentPageInstitutional + 1);
  };
  const handlePrevInstitutional = () => {
    if (currentPageInstitutional > 1)
      setCurrentPageInstitutional(currentPageInstitutional - 1);
  };

  const handleNextSituatedness = () => {
    if (currentPageSituatedness < 3)
      setCurrentPageSituatedness(currentPageSituatedness + 1);
  };
  const handlePrevSituatedness = () => {
    if (currentPageSituatedness > 1)
      setCurrentPageSituatedness(currentPageSituatedness - 1);
  };

  const handleTextFieldChange = (e, formName) => {
    setFieldValue(formName?.name, e.target.value);
  };

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchUniquenessImpact();
    }
  }, [InstId]);

  const fetchUniquenessImpact = () => {
    getUniquenessImpact(InstId)
      .then((res) => {
        if (res) {
          setFieldValue("form11AttributeType", res?.reportAttributeType);

          if (res?.reportAttributeType === "institutional") {
            const A = res.entryA || {};
            const B = res.entryB || {};
            const C = res.entryC || {};
            // Part A
            setFieldValue("form11IUPartA1", A?.title || "");
            setFieldValue("form11IUPartA2", A?.briefNote || "");
            setFieldValue("form11IUPartA3", A?.contextOrLimitations || "");
            setFieldValue("form11IUPartA4", A?.conceptualization || "");
            setFieldValue("form11IUPartA5", A?.implementationPeriodFrom || "");
            setFieldValue("form11IUPartA6", A?.implementationPeriodTo || "");
            setFieldValue("form11IUPartASD", A?.supportingDocuments || []);
            // Part B
            setFieldValue("form11IUPartB1", B?.stakeholderOrSituatedness || "");
            setFieldValue(
              "form11IUPartB2",
              B?.areasToImproveOrStakeholders || ""
            );
            setFieldValue("form11IUPartB3", B?.stepsTaken || "");
            setFieldValue("form11IUPartB4", B?.resources || "");
            setFieldValue("form11IUPartB5", B?.communication || "");
            setFieldValue("form11IUPartB6", B?.collaboration || "");
            setFieldValue("form11IUPartB7", B?.challenges || "");
            setFieldValue("form11IUPartBSD", B?.supportingDocuments || []);
            // Part C
            setFieldValue(
              "form11IUPartC1",
              C?.successStoriesOrImprovements || ""
            );
            setFieldValue("form11IUPartC2", C?.plan || "");
            setFieldValue("form11IUPartC3", C?.impactOrInterventions || "");
            setFieldValue("form11IUPartC4", C?.commentOrConcerns || "");
            setFieldValue("form11IUPartC5", C?.details || "");
            setFieldValue("form11IUPartCSD", C?.supportingDocuments || []);

            setCurrentPageInstitutional(1);
          }

          if (res?.reportAttributeType === "situatedness") {
            const A = res.entryA || {};
            const B = res.entryB || {};
            const C = res.entryC || {};
            // Part A
            setFieldValue("form11SPartA1", A?.title || "");
            setFieldValue("form11SPartA2", A?.briefNote || "");
            setFieldValue("form11SPartA3", A?.contextOrLimitations || "");
            setFieldValue("form11SPartA4", A?.conceptualization || "");
            setFieldValue("form11SPartA5", A?.implementationPeriod || "");
            setFieldValue("form11SPartASD", A?.supportingDocuments || []);
            // Part B
            setFieldValue(
              "form11SPartB1",
              B?.areasToImproveOrStakeholders || ""
            );
            setFieldValue("form11SPartB2", B?.stakeholderOrSituatedness || "");
            setFieldValue("form11SPartB3", B?.stepsTaken || "");
            setFieldValue("form11SPartB4", B?.collaboration || "");
            setFieldValue("form11SPartB5", B?.resources || "");
            setFieldValue("form11SPartB6", B?.communication || "");
            setFieldValue("form11SPartBSD", B?.supportingDocuments || []);
            // Part C
            setFieldValue(
              "form11SPartC1",
              C?.successStoriesOrImprovements || ""
            );
            setFieldValue("form11SPartC2", C?.plan || "");
            setFieldValue("form11SPartC3", C?.impactOrInterventions || "");
            setFieldValue("form11SPartC4", C?.commentOrConcerns || "");
            setFieldValue("form11SPartC5", C?.details || "");
            setFieldValue("form11SPartCSD", C?.supportingDocuments || []);

            setCurrentPageSituatedness(1);
          }
        } else {
          console.error("Error fetching uniqueness impact");
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };

  // ----------------- INSTITUTIONAL -----------------
  const renderInstitutionalPartA = () => (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12 }}>
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          {t("Part: A")}
        </Typography>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11IUPartA1.name}
          value={form11IUPartA1.value}
          fullWidth
          label={t("1. Title")}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11IUPartA1)}
          error={Boolean(
            errorform11IUPartA1.touched && errorform11IUPartA1.error
          )}
          helperText={errorform11IUPartA1.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11IUPartA2.name}
          value={form11IUPartA2.value}
          fullWidth
          multiline
          minRows={3}
          label={t("2. A brief note on the institution’s uniqueness")}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11IUPartA2)}
          error={Boolean(
            errorform11IUPartA2.touched && errorform11IUPartA2.error
          )}
          helperText={errorform11IUPartA2.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11IUPartA3.name}
          value={form11IUPartA3.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "3. Context of Uniqueness – explain the rationale, institutional opportunities and other related aspects"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11IUPartA3)}
          error={Boolean(
            errorform11IUPartA3.touched && errorform11IUPartA3.error
          )}
          helperText={errorform11IUPartA3.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11IUPartA4.name}
          value={form11IUPartA4.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "4. Describe how this uniqueness was conceptualised and integrated with the institutional vision and plan"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11IUPartA4)}
          error={Boolean(
            errorform11IUPartA4.touched && errorform11IUPartA4.error
          )}
          helperText={errorform11IUPartA4.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Box
          sx={{
            border: 1,
            borderColor: "grey.300",
            borderRadius: 1,
            p: 2,
          }}
        >
          <Typography variant="subtitle1" gutterBottom>
            5. Period of implementation
          </Typography>

          <Grid container spacing={2} mt={5}>
            <Grid container spacing={2} alignItems="center">
              {/* Start Date */}
              <Grid item xs={12} sm={5}>
                <TextField
                  label="Start Date"
                  type="date"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  name="form11IUPartA5"
                  value={values.form11IUPartA5}
                  onChange={(e) =>
                    setFieldValue("form11IUPartA5", e.target.value)
                  }
                />
              </Grid>

              {/* “to” text in the middle */}
              <Grid item xs={12} sm={2}>
                <Box
                  sx={{
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Typography variant="h6">to</Typography>
                </Box>
              </Grid>

              {/* End Date */}
              <Grid item xs={12} sm={5}>
                <TextField
                  label="End Date"
                  type="date"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  name="form11IUPartA6"
                  disabled={!values.form11IUPartA5}
                  inputProps={{
                    min: values.form11IUPartA5 || undefined,
                  }}
                  value={values.form11IUPartA6}
                  onChange={(e) =>
                    setFieldValue("form11IUPartA6", e.target.value)
                  }
                />
              </Grid>
            </Grid>
          </Grid>
        </Box>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Box sx={{ display: "flex", mt: 2 }}>
          <Typography>{t("Supporting Document")}</Typography>
          <HelpTooltip title={t("Upload supporting document")} />
        </Box>
        <FormControl
          component="fieldset"
          error={Boolean(
            errorform11IUPartASD?.touched && errorform11IUPartASD?.error
          )}
        >
          <SuportingDocument
            QuestionId={"entryA"}
            namePurpose={`form11IUPartASD[0].purpose`}
            nameFile={`form11IUPartASD[0].fileId`}
            namepreviewUrl={`form11IUPartASD[0].previewUrl`}
            acceptedFileTypes=".pdf"
            maxFileSizeMB={10}
            fullWidth
            title="Choose a file"
            placeholder="upload supporting document"
          />
          {errorform11IUPartASD?.touched && errorform11IUPartASD?.error && (
            <FormHelperText>{errorform11IUPartASD?.error}</FormHelperText>
          )}
        </FormControl>
      </Grid>
    </Grid>
  );

  const renderInstitutionalPartB = () => (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12 }}>
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          {t("Part: B")}
        </Typography>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11IUPartB1.name}
          value={form11IUPartB1.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "1. Stakeholders identified/impacted by the initiative taken (indicate the relevance of the stakeholders for the chosen initiative)"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11IUPartB1)}
          error={Boolean(
            errorform11IUPartB1.touched && errorform11IUPartB1.error
          )}
          helperText={errorform11IUPartB1.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11IUPartB2.name}
          value={form11IUPartB2.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "2. Identified areas of focus for improving the stakeholder’s taken"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11IUPartB2)}
          error={Boolean(
            errorform11IUPartB2.touched && errorform11IUPartB2.error
          )}
          helperText={errorform11IUPartB2.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11IUPartB3.name}
          value={form11IUPartB3.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "3. Specific steps taken to identify and validate the activities taken up under the unique initiatives"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11IUPartB3)}
          error={Boolean(
            errorform11IUPartB3.touched && errorform11IUPartB3.error
          )}
          helperText={errorform11IUPartB3.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11IUPartB4.name}
          value={form11IUPartB4.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "4. Resources committed or required including finance, people, etc. for this initiative"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11IUPartB4)}
          error={Boolean(
            errorform11IUPartB4.touched && errorform11IUPartB4.error
          )}
          helperText={errorform11IUPartB4.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11IUPartB5.name}
          value={form11IUPartB5.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "5. Communication strategy adopted for involving external and internal stakeholders"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11IUPartB5)}
          error={Boolean(
            errorform11IUPartB5.touched && errorform11IUPartB5.error
          )}
          helperText={errorform11IUPartB5.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11IUPartB6.name}
          value={form11IUPartB6.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "6. Collaboration with Govt./industry/community /NGOs, etc. if any"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11IUPartB6)}
          error={Boolean(
            errorform11IUPartB6.touched && errorform11IUPartB6.error
          )}
          helperText={errorform11IUPartB6.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11IUPartB7.name}
          value={form11IUPartB7.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "7. Challenges faced, if any and strategies adopted to overcome them"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11IUPartB7)}
          error={Boolean(
            errorform11IUPartB7.touched && errorform11IUPartB7.error
          )}
          helperText={errorform11IUPartB7.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Box sx={{ display: "flex", mt: 2 }}>
          <Typography>{t("Supporting Document")}</Typography>
          <HelpTooltip title={t("Upload supporting document")} />
        </Box>
        <FormControl
          component="fieldset"
          error={Boolean(
            errorform11IUPartBSD?.touched && errorform11IUPartBSD?.error
          )}
        >
          <SuportingDocument
            QuestionId={"entryB"}
            namePurpose={`form11IUPartBSD[0].purpose`}
            nameFile={`form11IUPartBSD[0].fileId`}
            namepreviewUrl={`form11IUPartBSD[0].previewUrl`}
            acceptedFileTypes=".pdf"
            maxFileSizeMB={10}
            fullWidth
            title="Choose a file"
            placeholder="upload supporting document"
          />
          {errorform11IUPartBSD?.touched && errorform11IUPartBSD?.error && (
            <FormHelperText>{errorform11IUPartBSD?.error}</FormHelperText>
          )}
        </FormControl>
      </Grid>
    </Grid>
  );

  const renderInstitutionalPartC = () => (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12 }}>
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          {t("Part: C")}
        </Typography>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11IUPartC1.name}
          value={form11IUPartC1.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "1. Sample success stories of individuals who were impacted (provide one-page signed sample testimonials with contact details)"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11IUPartC1)}
          error={Boolean(
            errorform11IUPartC1.touched && errorform11IUPartC1.error
          )}
          helperText={errorform11IUPartC1.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11IUPartC2.name}
          value={form11IUPartC2.value}
          fullWidth
          multiline
          minRows={3}
          label={t("2. Plan for sustaining the initiative")}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11IUPartC2)}
          error={Boolean(
            errorform11IUPartC2.touched && errorform11IUPartC2.error
          )}
          helperText={errorform11IUPartC2.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11IUPartC3.name}
          value={form11IUPartC3.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "3. Impact of the initiative on the institution in areas such as image and branding, attracting more students, campus placements, getting contributions, financial incentives, etc."
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11IUPartC3)}
          error={Boolean(
            errorform11IUPartC3.touched && errorform11IUPartC3.error
          )}
          helperText={errorform11IUPartC3.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11IUPartC4.name}
          value={form11IUPartC4.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "4. Comment on the potential replicability of the initiative"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11IUPartC4)}
          error={Boolean(
            errorform11IUPartC4.touched && errorform11IUPartC4.error
          )}
          helperText={errorform11IUPartC4.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11IUPartC5.name}
          value={form11IUPartC5.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "5. Names and contact details of 3 referees (including the collaborators, if any) for validating the claims made during the assessment"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11IUPartC5)}
          error={Boolean(
            errorform11IUPartC5.touched && errorform11IUPartC5.error
          )}
          helperText={errorform11IUPartC5.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Box sx={{ display: "flex", mt: 2 }}>
          <Typography>{t("Supporting Document")}</Typography>
          <HelpTooltip title={t("Upload supporting document")} />
        </Box>
        <FormControl
          component="fieldset"
          error={Boolean(
            errorform11IUPartCSD?.touched && errorform11IUPartCSD?.error
          )}
        >
          <SuportingDocument
            QuestionId={"entryC"}
            namePurpose={`form11IUPartCSD[0].purpose`}
            nameFile={`form11IUPartCSD[0].fileId`}
            namepreviewUrl={`form11IUPartCSD[0].previewUrl`}
            acceptedFileTypes=".pdf"
            maxFileSizeMB={10}
            fullWidth
            title="Choose a file"
            placeholder="upload supporting document"
          />
          {errorform11IUPartCSD?.touched && errorform11IUPartCSD?.error && (
            <FormHelperText>{errorform11IUPartCSD?.error}</FormHelperText>
          )}
        </FormControl>
      </Grid>
    </Grid>
  );

  // ----------------- SITUATEDNESS -----------------
  const renderSituatednessPartA = () => (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12 }}>
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          {t("Part: A")}
        </Typography>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11SPartA1.name}
          value={form11SPartA1.value}
          fullWidth
          label={t("1. Title")}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11SPartA1)}
          error={Boolean(
            errorform11SPartA1.touched && errorform11SPartA1.error
          )}
          helperText={errorform11SPartA1.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11SPartA2.name}
          value={form11SPartA2.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "2. Brief description of the challenges faced for the progress of the institution"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11SPartA2)}
          error={Boolean(
            errorform11SPartA2.touched && errorform11SPartA2.error
          )}
          helperText={errorform11SPartA2.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11SPartA3.name}
          value={form11SPartA3.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "3. Limitations posed by Situatedness affecting specific aspects related to the growth of the institution"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11SPartA3)}
          error={Boolean(
            errorform11SPartA3.touched && errorform11SPartA3.error
          )}
          helperText={errorform11SPartA3.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Box sx={{ display: "flex", mt: 2 }}>
          <Typography>{t("Supporting Document")}</Typography>
          <HelpTooltip title={t("Upload supporting document")} />
        </Box>
        <FormControl
          component="fieldset"
          error={Boolean(
            errorform11SPartASD?.touched && errorform11SPartASD?.error
          )}
        >
          <SuportingDocument
            QuestionId={"entryA"}
            namePurpose={`form11SPartASD[0].purpose`}
            nameFile={`form11SPartASD[0].fileId`}
            namepreviewUrl={`form11SPartASD[0].previewUrl`}
            acceptedFileTypes=".pdf"
            maxFileSizeMB={10}
            fullWidth
            title="Choose a file"
            placeholder="upload supporting document"
          />
          {errorform11SPartASD?.touched && errorform11SPartASD?.error && (
            <FormHelperText>{errorform11SPartASD?.error}</FormHelperText>
          )}
        </FormControl>
      </Grid>
    </Grid>
  );

  const renderSituatednessPartB = () => (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12 }}>
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          {t("Part: B")}
        </Typography>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11SPartB1.name}
          value={form11SPartB1.value}
          fullWidth
          label={t(
            "1. Identified areas of focus for overcoming the challenges faced due to Situatedness"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11SPartB1)}
          error={Boolean(
            errorform11SPartB1.touched && errorform11SPartB1.error
          )}
          helperText={errorform11SPartB1.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11SPartB2.name}
          value={form11SPartB2.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "2. Stakeholders identified/impacted by Situatedness (indicate the relevance of the stakeholders impacted by the challenge)"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11SPartB2)}
          error={Boolean(
            errorform11SPartB2.touched && errorform11SPartB2.error
          )}
          helperText={errorform11SPartB2.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11SPartB3.name}
          value={form11SPartB3.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "3. Specific steps taken to identify and validate the activities taken /to be taken to address the challenges"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11SPartB3)}
          error={Boolean(
            errorform11SPartB3.touched && errorform11SPartB3.error
          )}
          helperText={errorform11SPartB3.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11SPartB4.name}
          value={form11SPartB4.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "4. Potential collaboration with Govt./industry/community /NGOs, etc."
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11SPartB4)}
          error={Boolean(
            errorform11SPartB4.touched && errorform11SPartB4.error
          )}
          helperText={errorform11SPartB4.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11SPartB5.name}
          value={form11SPartB5.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "5. Resources committed or required such as finance, people, etc. for overcoming the challenges"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11SPartB5)}
          error={Boolean(
            errorform11SPartB5.touched && errorform11SPartB5.error
          )}
          helperText={errorform11SPartB5.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11SPartB6.name}
          value={form11SPartB6.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "6. Communication strategy adopted for involving external and internal stakeholders"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11SPartB6)}
          error={Boolean(
            errorform11SPartB6.touched && errorform11SPartB6.error
          )}
          helperText={errorform11SPartB6.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Box sx={{ display: "flex", mt: 2 }}>
          <Typography>{t("Supporting Document")}</Typography>
          <HelpTooltip title={t("Upload supporting document")} />
        </Box>
        <FormControl
          component="fieldset"
          error={Boolean(
            errorform11SPartBSD?.touched && errorform11SPartBSD?.error
          )}
        >
          <SuportingDocument
            QuestionId={"entryB"}
            namePurpose={`form11SPartBSD[0].purpose`}
            nameFile={`form11SPartBSD[0].fileId`}
            namepreviewUrl={`form11SPartBSD[0].previewUrl`}
            acceptedFileTypes=".pdf"
            maxFileSizeMB={10}
            fullWidth
            title="Choose a file"
            placeholder="upload supporting document"
          />
          {errorform11SPartBSD?.touched && errorform11SPartBSD?.error && (
            <FormHelperText>{errorform11SPartBSD?.error}</FormHelperText>
          )}
        </FormControl>
      </Grid>
    </Grid>
  );

  const renderSituatednessPartC = () => (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12 }}>
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          {t("Part: C")}
        </Typography>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11SPartC1.name}
          value={form11SPartC1.value}
          fullWidth
          label={t(
            "1. Improvements achieved/ envisaged through the proposed activity for overcoming the challenges"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11SPartC1)}
          error={Boolean(
            errorform11SPartC1.touched && errorform11SPartC1.error
          )}
          helperText={errorform11SPartC1.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11SPartC2.name}
          value={form11SPartC2.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "2. Plan for sustaining the intervention to overcome the challenges in a defined period of time"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11SPartC2)}
          error={Boolean(
            errorform11SPartC2.touched && errorform11SPartC2.error
          )}
          helperText={errorform11SPartC2.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11SPartC3.name}
          value={form11SPartC3.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "3. Trajectory of the initiative /intervention which is likely to strengthen the institution"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11SPartC3)}
          error={Boolean(
            errorform11SPartC3.touched && errorform11SPartC3.error
          )}
          helperText={errorform11SPartC3.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11SPartC4.name}
          value={form11SPartC4.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "4. Comment on the potential replicability of the initiative, if applicable"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11SPartC4)}
          error={Boolean(
            errorform11SPartC4.touched && errorform11SPartC4.error
          )}
          helperText={errorform11SPartC4.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          name={form11SPartC5.name}
          value={form11SPartC5.value}
          fullWidth
          multiline
          minRows={3}
          label={t(
            "5. Names and contact details of 3 referees (including the collaborators, if any) for validating the claims made during the assessment"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11SPartC5)}
          error={Boolean(
            errorform11SPartC5.touched && errorform11SPartC5.error
          )}
          helperText={errorform11SPartC5.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Box sx={{ display: "flex", mt: 2 }}>
          <Typography>{t("Supporting Document")}</Typography>
          <HelpTooltip title={t("Upload supporting document")} />
        </Box>
        <FormControl
          component="fieldset"
          error={Boolean(
            errorform11SPartCSD?.touched && errorform11SPartCSD?.error
          )}
        >
          <SuportingDocument
            QuestionId={"entryC"}
            namePurpose={`form11SPartCSD[0].purpose`}
            nameFile={`form11SPartCSD[0].fileId`}
            namepreviewUrl={`form11SPartCSD[0].previewUrl`}
            acceptedFileTypes=".pdf"
            maxFileSizeMB={10}
            fullWidth
            title="Choose a file"
            placeholder="upload supporting document"
          />
          {errorform11SPartCSD?.touched && errorform11SPartCSD?.error && (
            <FormHelperText>{errorform11SPartCSD?.error}</FormHelperText>
          )}
        </FormControl>
      </Grid>
    </Grid>
  );

  return (
    <Box p={2}>
      {/* Top Button Switch */}
      <Box display="flex" alignItems="center" mb={2}>
        <Typography variant="h6" fontWeight="bold" mr={2}>
          11.1
        </Typography>
        <Button
          variant={
            form11AttributeType?.value === "institutional"
              ? "contained"
              : "outlined"
          }
          onClick={() => {
            setFieldValue("form11AttributeType", "institutional");
            setCurrentPageSituatedness(1);
          }}
          sx={{
            borderRadius: "12px 0 0 12px",
            backgroundColor:
              form11AttributeType?.value === "institutional"
                ? "#1A2C63"
                : undefined,
            color:
              form11AttributeType?.value === "institutional" ? "#fff" : "#000",
            textTransform: "none",
            fontWeight: "bold",
            px: 2,
          }}
        >
          {t("Institutional Uniqueness")}
        </Button>
        <Typography mx={1} fontWeight="bold">
          {t("OR")}
        </Typography>
        <Button
          variant={
            form11AttributeType?.value === "situatedness"
              ? "contained"
              : "outlined"
          }
          onClick={() => {
            setFieldValue("form11AttributeType", "situatedness");
            setCurrentPageInstitutional(1);
          }}
          sx={{
            borderRadius: "0 12px 12px 0",
            backgroundColor:
              form11AttributeType?.value === "situatedness"
                ? "#1A2C63"
                : undefined,
            color:
              form11AttributeType?.value === "situatedness" ? "#fff" : "#000",
            textTransform: "none",
            fontWeight: "bold",
            px: 2,
          }}
        >
          {t("Situatedness")}
        </Button>
      </Box>

      {/* Form Pages - institutional */}
      {form11AttributeType?.value === "institutional" && (
        <Box>
          {currentPageInstitutional === 1 && renderInstitutionalPartA()}
          {currentPageInstitutional === 2 && renderInstitutionalPartB()}
          {currentPageInstitutional === 3 && renderInstitutionalPartC()}
          <Box display="flex" justifyContent="space-between" mt={3}>
            <Button
              variant="outlined"
              disabled={currentPageInstitutional === 1}
              onClick={handlePrevInstitutional}
            >
              {t("Previous")}
            </Button>
            <Typography fontWeight="bold">
              {t("Page")} {currentPageInstitutional} {t("of")} 3
            </Typography>
            <Button
              variant="contained"
              onClick={handleNextInstitutional}
              disabled={currentPageInstitutional === 3}
            >
              {t("Next")}
            </Button>
          </Box>
        </Box>
      )}

      {/* Form Pages - situatedness */}
      {form11AttributeType?.value === "situatedness" && (
        <Box>
          {currentPageSituatedness === 1 && renderSituatednessPartA()}
          {currentPageSituatedness === 2 && renderSituatednessPartB()}
          {currentPageSituatedness === 3 && renderSituatednessPartC()}
          <Box display="flex" justifyContent="space-between" mt={3}>
            <Button
              variant="outlined"
              disabled={currentPageSituatedness === 1}
              onClick={handlePrevSituatedness}
            >
              {t("Previous")}
            </Button>
            <Typography fontWeight="bold">
              {t("Page")} {currentPageSituatedness} {t("of")} 3
            </Typography>
            <Button
              variant="contained"
              onClick={handleNextSituatedness}
              disabled={currentPageSituatedness === 3}
            >
              {t("Next")}
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default UniquenessImpactATC;
