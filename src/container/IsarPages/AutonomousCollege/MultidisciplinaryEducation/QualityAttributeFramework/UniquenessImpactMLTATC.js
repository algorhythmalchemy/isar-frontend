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
import SupportingDocument from "@/components/InputFields/SuportingDocument";

import { getUniquenessImpact } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";
import { formatToDDMMYYYY, formatToInputDate } from "@/utils/helper";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";

const UniquenessImpactMLTATC = ({ setCountValue }) => {
  const { t } = useTranslation();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [form11AttributeType, errorForm11AttributeType] = useField(
    "form11AttributeType"
  );
  const [form11IUPartA1, errorForm11IUPartA1] = useField("form11IUPartA1");
  const [form11IUPartA2, errorForm11IUPartA2] = useField("form11IUPartA2");
  const [form11IUPartA3, errorForm11IUPartA3] = useField("form11IUPartA3");
  const [form11IUPartA4, errorForm11IUPartA4] = useField("form11IUPartA4");
  const [form11IUPartA5, errorForm11IUPartA5StarDate] =
    useField("form11IUPartA5");
  const [form11IUPartA6, errorForm11IUPartA5EndDate] =
    useField("form11IUPartA6");
  const [form11IUPartASD, errorForm11IUPartASD] = useField("form11IUPartASD");

  const [form11IUPartB1, errorForm11IUPartB1] = useField("form11IUPartB1");
  const [form11IUPartB2, errorForm11IUPartB2] = useField("form11IUPartB2");
  const [form11IUPartB3, errorForm11IUPartB3] = useField("form11IUPartB3");
  const [form11IUPartB4, errorForm11IUPartB4] = useField("form11IUPartB4");
  const [form11IUPartB5, errorForm11IUPartB5] = useField("form11IUPartB5");
  const [form11IUPartB6, errorForm11IUPartB6] = useField("form11IUPartB6");
  const [form11IUPartB7, errorForm11IUPartB7] = useField("form11IUPartB7");
  const [form11IUPartBSD, errorForm11IUPartBSD] = useField("form11IUPartBSD");

  const [form11IUPartC1, errorForm11IUPartC1] = useField("form11IUPartC1");
  const [form11IUPartC2, errorForm11IUPartC2] = useField("form11IUPartC2");
  const [form11IUPartC3, errorForm11IUPartC3] = useField("form11IUPartC3");
  const [form11IUPartC4, errorForm11IUPartC4] = useField("form11IUPartC4");
  const [form11IUPartC5, errorForm11IUPartC5] = useField("form11IUPartC5");
  const [form11IUPartCSD, errorForm11IUPartCSD] = useField("form11IUPartCSD");

  const [form11SPartA1, errorForm11SPartA1] = useField("form11SPartA1");
  const [form11SPartA2, errorForm11SPartA2] = useField("form11SPartA2");
  const [form11SPartA3, errorForm11SPartA3] = useField("form11SPartA3");
  const [form11SPartA4, errorForm11SPartA4] = useField("form11SPartA4");
  const [form11SPartA5, errorForm11SPartA5] = useField("form11SPartA5");
  const [form11SPartASD, errorForm11SPartASD] = useField("form11SPartASD");

  const [form11SPartB1, errorForm11SPartB1] = useField("form11SPartB1");
  const [form11SPartB2, errorForm11SPartB2] = useField("form11SPartB2");
  const [form11SPartB3, errorForm11SPartB3] = useField("form11SPartB3");
  const [form11SPartB4, errorForm11SPartB4] = useField("form11SPartB4");
  const [form11SPartB5, errorForm11SPartB5] = useField("form11SPartB5");
  const [form11SPartB6, errorForm11SPartB6] = useField("form11SPartB6");
  const [form11SPartBSD, errorForm11SPartBSD] = useField("form11SPartBSD");

  const [form11SPartC1, errorForm11SPartC1] = useField("form11SPartC1");
  const [form11SPartC2, errorForm11SPartC2] = useField("form11SPartC2");
  const [form11SPartC3, errorForm11SPartC3] = useField("form11SPartC3");
  const [form11SPartC4, errorForm11SPartC4] = useField("form11SPartC4");
  const [form11SPartC5, errorForm11SPartC5] = useField("form11SPartC5");
  const [form11SPartCSD, errorForm11SPartCSD] = useField("form11SPartCSD");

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
    getUniquenessImpact(InstId, API_VARIANT_TYPE?.MLT_AUTO_COLLEGE)
      .then((res) => {
        if (res) {
          setCountValue(1);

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
          {/* {t("Part: A")} */}
          {`${t("Part")} ${t("A")}`}
        </Typography>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
          name={form11IUPartA1.name}
          value={form11IUPartA1.value}
          fullWidth
          label={t("1. Title")}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11IUPartA1)}
          error={Boolean(
            errorForm11IUPartA1.touched && errorForm11IUPartA1.error
          )}
          helperText={errorForm11IUPartA1.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
          name={form11IUPartA2.name}
          value={form11IUPartA2.value}
          fullWidth
          multiline
          minRows={3}
          label={t("2. A brief note on the institution’s uniqueness")}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11IUPartA2)}
          error={Boolean(
            errorForm11IUPartA2.touched && errorForm11IUPartA2.error
          )}
          helperText={errorForm11IUPartA2.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11IUPartA3.touched && errorForm11IUPartA3.error
          )}
          helperText={errorForm11IUPartA3.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11IUPartA4.touched && errorForm11IUPartA4.error
          )}
          helperText={errorForm11IUPartA4.error}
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
            {t("5. Period of implementation")}
          </Typography>

          <Grid container spacing={2} mt={2}>
            <Grid container spacing={2} alignItems="center">
              {/* Start Date */}
              <Grid size={{ xs: 12, md: 5 }}>
                <TextField
                  autoComplete="off"
                  label={t("Start Date")}
                  type="date"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  name="form11IUPartA5"
                  value={formatToInputDate(values.form11IUPartA5)}
                  onChange={(e) => {
                    const rawDate = e.target.value;
                    const formattedDate = formatToDDMMYYYY(rawDate);
                    setFieldValue("form11IUPartA5", formattedDate);
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12, md: 2 }}>
                <Box
                  sx={{
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Typography variant="h6">{t("to")}</Typography>
                </Box>
              </Grid>

              {/* End Date */}
              <Grid size={{ xs: 12, md: 5 }}>
                <TextField
                  autoComplete="off"
                  label={t("End Date")}
                  type="date"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  name="form11IUPartA6"
                  disabled={!values.form11IUPartA5}
                  inputProps={{
                    min: formatToInputDate(values.form11IUPartA5),
                  }}
                  value={formatToInputDate(values.form11IUPartA6)}
                  onChange={(e) => {
                    const rawDate = e.target.value;
                    const formattedDate = formatToDDMMYYYY(rawDate);
                    setFieldValue("form11IUPartA6", formattedDate);
                  }}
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
            errorForm11IUPartASD?.touched && errorForm11IUPartASD?.error
          )}
        >
          <SupportingDocument
            QuestionId={"entryA"}
            namePurpose={`form11IUPartASD[0].purpose`}
            nameFile={`form11IUPartASD[0].fileId`}
            namepreviewUrl={`form11IUPartASD[0].previewUrl`}
            acceptedFileTypes=".pdf,.xls,.xlsx"
            maxFileSizeMB={10}
            fullWidth
            title="Choose a file"
            placeholder="upload supporting document"
          />
          {errorForm11IUPartASD?.touched && errorForm11IUPartASD?.error && (
            <FormHelperText>{errorForm11IUPartASD?.error}</FormHelperText>
          )}
        </FormControl>
      </Grid>
    </Grid>
  );

  const renderInstitutionalPartB = () => (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12 }}>
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          {/* {t("Part: B")} */}
          {`${t("Part")} ${t("B")}`}
        </Typography>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11IUPartB1.touched && errorForm11IUPartB1.error
          )}
          helperText={errorForm11IUPartB1.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11IUPartB2.touched && errorForm11IUPartB2.error
          )}
          helperText={errorForm11IUPartB2.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11IUPartB3.touched && errorForm11IUPartB3.error
          )}
          helperText={errorForm11IUPartB3.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11IUPartB4.touched && errorForm11IUPartB4.error
          )}
          helperText={errorForm11IUPartB4.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11IUPartB5.touched && errorForm11IUPartB5.error
          )}
          helperText={errorForm11IUPartB5.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11IUPartB6.touched && errorForm11IUPartB6.error
          )}
          helperText={errorForm11IUPartB6.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11IUPartB7.touched && errorForm11IUPartB7.error
          )}
          helperText={errorForm11IUPartB7.error}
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
            errorForm11IUPartBSD?.touched && errorForm11IUPartBSD?.error
          )}
        >
          <SupportingDocument
            QuestionId={"entryB"}
            namePurpose={`form11IUPartBSD[0].purpose`}
            nameFile={`form11IUPartBSD[0].fileId`}
            namepreviewUrl={`form11IUPartBSD[0].previewUrl`}
            acceptedFileTypes=".pdf,.xls,.xlsx"
            maxFileSizeMB={10}
            fullWidth
            title="Choose a file"
            placeholder="upload supporting document"
          />
          {errorForm11IUPartBSD?.touched && errorForm11IUPartBSD?.error && (
            <FormHelperText>{errorForm11IUPartBSD?.error}</FormHelperText>
          )}
        </FormControl>
      </Grid>
    </Grid>
  );

  const renderInstitutionalPartC = () => (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12 }}>
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          {/* {t("Part: C")} */}
          {`${t("Part")} ${t("C")}`}
        </Typography>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11IUPartC1.touched && errorForm11IUPartC1.error
          )}
          helperText={errorForm11IUPartC1.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
          name={form11IUPartC2.name}
          value={form11IUPartC2.value}
          fullWidth
          multiline
          minRows={3}
          label={t("2. Plan for sustaining the initiative")}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11IUPartC2)}
          error={Boolean(
            errorForm11IUPartC2.touched && errorForm11IUPartC2.error
          )}
          helperText={errorForm11IUPartC2.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11IUPartC3.touched && errorForm11IUPartC3.error
          )}
          helperText={errorForm11IUPartC3.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11IUPartC4.touched && errorForm11IUPartC4.error
          )}
          helperText={errorForm11IUPartC4.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11IUPartC5.touched && errorForm11IUPartC5.error
          )}
          helperText={errorForm11IUPartC5.error}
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
            errorForm11IUPartCSD?.touched && errorForm11IUPartCSD?.error
          )}
        >
          <SupportingDocument
            QuestionId={"entryC"}
            namePurpose={`form11IUPartCSD[0].purpose`}
            nameFile={`form11IUPartCSD[0].fileId`}
            namepreviewUrl={`form11IUPartCSD[0].previewUrl`}
            acceptedFileTypes=".pdf,.xls,.xlsx"
            maxFileSizeMB={10}
            fullWidth
            title="Choose a file"
            placeholder="upload supporting document"
          />
          {errorForm11IUPartCSD?.touched && errorForm11IUPartCSD?.error && (
            <FormHelperText>{errorForm11IUPartCSD?.error}</FormHelperText>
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
          {/* {t("Part: A")} */}
          {`${t("Part")} ${t("A")}`}
        </Typography>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
          name={form11SPartA1.name}
          value={form11SPartA1.value}
          fullWidth
          label={t("1. Title")}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11SPartA1)}
          error={Boolean(
            errorForm11SPartA1.touched && errorForm11SPartA1.error
          )}
          helperText={errorForm11SPartA1.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11SPartA2.touched && errorForm11SPartA2.error
          )}
          helperText={errorForm11SPartA2.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11SPartA3.touched && errorForm11SPartA3.error
          )}
          helperText={errorForm11SPartA3.error}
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
            errorForm11SPartASD?.touched && errorForm11SPartASD?.error
          )}
        >
          <SupportingDocument
            QuestionId={"entryA"}
            namePurpose={`form11SPartASD[0].purpose`}
            nameFile={`form11SPartASD[0].fileId`}
            namepreviewUrl={`form11SPartASD[0].previewUrl`}
            acceptedFileTypes=".pdf,.xls,.xlsx"
            maxFileSizeMB={10}
            fullWidth
            title="Choose a file"
            placeholder="upload supporting document"
          />
          {errorForm11SPartASD?.touched && errorForm11SPartASD?.error && (
            <FormHelperText>{errorForm11SPartASD?.error}</FormHelperText>
          )}
        </FormControl>
      </Grid>
    </Grid>
  );

  const renderSituatednessPartB = () => (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12 }}>
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          {/* {t("Part: B")} */}
          {`${t("Part")} ${t("B")}`}
        </Typography>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
          name={form11SPartB1.name}
          value={form11SPartB1.value}
          fullWidth
          label={t(
            "1. Identified areas of focus for overcoming the challenges faced due to Situatedness"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11SPartB1)}
          error={Boolean(
            errorForm11SPartB1.touched && errorForm11SPartB1.error
          )}
          helperText={errorForm11SPartB1.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11SPartB2.touched && errorForm11SPartB2.error
          )}
          helperText={errorForm11SPartB2.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11SPartB3.touched && errorForm11SPartB3.error
          )}
          helperText={errorForm11SPartB3.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11SPartB4.touched && errorForm11SPartB4.error
          )}
          helperText={errorForm11SPartB4.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11SPartB5.touched && errorForm11SPartB5.error
          )}
          helperText={errorForm11SPartB5.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11SPartB6.touched && errorForm11SPartB6.error
          )}
          helperText={errorForm11SPartB6.error}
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
            errorForm11SPartBSD?.touched && errorForm11SPartBSD?.error
          )}
        >
          <SupportingDocument
            QuestionId={"entryB"}
            namePurpose={`form11SPartBSD[0].purpose`}
            nameFile={`form11SPartBSD[0].fileId`}
            namepreviewUrl={`form11SPartBSD[0].previewUrl`}
            acceptedFileTypes=".pdf,.xls,.xlsx"
            maxFileSizeMB={10}
            fullWidth
            title="Choose a file"
            placeholder="upload supporting document"
          />
          {errorForm11SPartBSD?.touched && errorForm11SPartBSD?.error && (
            <FormHelperText>{errorForm11SPartBSD?.error}</FormHelperText>
          )}
        </FormControl>
      </Grid>
    </Grid>
  );

  const renderSituatednessPartC = () => (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12 }}>
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          {/* {t("Part: C")} */}
          {`${t("Part")} ${t("C")}`}
        </Typography>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
          name={form11SPartC1.name}
          value={form11SPartC1.value}
          fullWidth
          label={t(
            "1. Improvements achieved/ envisaged through the proposed activity for overcoming the challenges"
          )}
          variant="outlined"
          onChange={(e) => handleTextFieldChange(e, form11SPartC1)}
          error={Boolean(
            errorForm11SPartC1.touched && errorForm11SPartC1.error
          )}
          helperText={errorForm11SPartC1.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11SPartC2.touched && errorForm11SPartC2.error
          )}
          helperText={errorForm11SPartC2.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11SPartC3.touched && errorForm11SPartC3.error
          )}
          helperText={errorForm11SPartC3.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11SPartC4.touched && errorForm11SPartC4.error
          )}
          helperText={errorForm11SPartC4.error}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          autoComplete="off"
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
            errorForm11SPartC5.touched && errorForm11SPartC5.error
          )}
          helperText={errorForm11SPartC5.error}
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
            errorForm11SPartCSD?.touched && errorForm11SPartCSD?.error
          )}
        >
          <SupportingDocument
            QuestionId={"entryC"}
            namePurpose={`form11SPartCSD[0].purpose`}
            nameFile={`form11SPartCSD[0].fileId`}
            namepreviewUrl={`form11SPartCSD[0].previewUrl`}
            acceptedFileTypes=".pdf,.xls,.xlsx"
            maxFileSizeMB={10}
            fullWidth
            title="Choose a file"
            placeholder="upload supporting document"
          />
          {errorForm11SPartCSD?.touched && errorForm11SPartCSD?.error && (
            <FormHelperText>{errorForm11SPartCSD?.error}</FormHelperText>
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
        <Grid container spacing={2}>
          <Grid size={{ xs: 12 }}>
            <Card
              variant="outlined"
              sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
            >
              <CardContent>{renderInstitutionalPartA()}</CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Card
              variant="outlined"
              sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
            >
              <CardContent>{renderInstitutionalPartB()}</CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Card
              variant="outlined"
              sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
            >
              <CardContent>{renderInstitutionalPartC()}</CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Form Pages - situatedness */}
      {form11AttributeType?.value === "situatedness" && (
        <Grid container spacing={2}>
          <Grid size={{ xs: 12 }}>
            <Card
              variant="outlined"
              sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
            >
              <CardContent>{renderSituatednessPartA()}</CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Card
              variant="outlined"
              sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
            >
              <CardContent>{renderSituatednessPartB()}</CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Card
              variant="outlined"
              sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
            >
              <CardContent>{renderSituatednessPartC()}</CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </Box>
  );
};

export default UniquenessImpactMLTATC;
