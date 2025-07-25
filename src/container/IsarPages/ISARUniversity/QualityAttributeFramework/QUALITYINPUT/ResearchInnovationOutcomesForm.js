import React, { useEffect } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import FormControl from "@mui/material/FormControl";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";

import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

import { useDispatch } from "react-redux";
import { useField, useFormikContext } from "formik";
import { useTranslation } from "react-i18next";

import FinancialYearField from "@/components/InputFields/FincialYearField";
import GlobalTemplateDownload from "@/components/GlobalTemplateDownload/GlobalTemplateDownload";
import HelpTooltip from "@/components/InputFields/HelpTool";
import InputTextField from "@/components/InputFields/InputTextField";
import SupportingExcelDocument from "@/components/InputFields/SupportingExcelDocumenet";

import { getResearchInnovationOutcomes } from "../../ISARUniversityAPIServices";

import { useAuth } from "@/context/AuthContext";

function ResearchInnovationOutcomesForm({ setCountValue }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const { values, setFieldValue } = useFormikContext();

  const [form2External1, meta2E1] = useField("form2External1");
  const [form2External12, meta2E12] = useField("form2External12");
  const [form2External13, meta2E13] = useField("form2External13");
  const [form2External14, meta2E14] = useField("form2External14");
  const [form2External1Doc, meta2E1D] = useField("form2External1Doc");

  const [form2External2, meta2E2] = useField("form2External2");
  const [form2External21, meta2E21] = useField("form2External21");
  const [form2External2Doc, meta2E2D] = useField("form2External2Doc");

  const [form2External3, meta2E3] = useField("form2External3");
  const [form2External31, meta2E31] = useField("form2External31");

  const [form2External4, meta2E4] = useField("form2External4");
  const [form2External41, meta2E41] = useField("form2External41");
  const [form2External4Doc, meta2E4D] = useField("form2External4Doc");

  const [form2External5, meta2E5] = useField("form2External5");
  const [form2External51, meta2E51] = useField("form2External51");
  const [form2External5Doc, meta2E5D] = useField("form2External5Doc");

  const [form2External6, meta2E6] = useField("form2External6");
  const [form2External61, meta2E61] = useField("form2External61");
  const [form2External63, meta2E63] = useField("form2External63");
  const [form2External64, meta2E64] = useField("form2External64");
  const [form2External6Doc, meta2E6D] = useField("form2External6Doc");

  const [form2External7, meta2E7] = useField("form2External7");
  const [form2External71, meta2E71] = useField("form2External71");
  const [form2External72, meta2E72] = useField("form2External72");
  const [form2External73, meta2E73] = useField("form2External73");
  const [form2External74, meta2E74] = useField("form2External74");
  const [form2External75, meta2E75] = useField("form2External75");
  const [form2External76, meta2E76] = useField("form2External76");
  const [form2External77, meta2E77] = useField("form2External77");
  const [form2External7Doc, meta2E7D] = useField("form2External7Doc");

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
      fetchResearchAndInnovation();
    }
  }, [InstId]);

  const fetchResearchAndInnovation = async () => {
    try {
      const res = await getResearchInnovationOutcomes(InstId);
      setFieldValue("form2External12", [
        res?.externalResearchGrants?.projectsCount,
      ]);

      setFieldValue("form2External14", [
        res?.externalResearchGrants?.grantsReceived,
      ]);

      setFieldValue(
        "form2External1Doc",
        res?.externalResearchGrants?.supportingDocuments || [
          { purpose: "", fileId: "", questionId: "9.1", previewUrl: "" },
        ]
      );

      setFieldValue(
        "form2External2",
        res?.researchPublications?.journalAndProceedingsCount
      );

      setFieldValue(
        "form2External21",
        res?.researchPublications?.bookAndChapterCount
      );

      setFieldValue(
        "form2External2Doc",
        res?.researchPublications?.supportingDocuments || [
          { purpose: "", fileId: "", questionId: "9.2", previewUrl: "" },
        ]
      );

      setFieldValue("form2External3", [res?.researchQuality?.hIndex || "0"]);

      setFieldValue("form2External31", res?.researchQuality?.citationIndex);

      setFieldValue("form2External4", res?.phdsAwarded?.phdsAwardedCount);

      setFieldValue("form2External41", res?.phdsAwarded?.recognizedGuidesCount);

      setFieldValue(
        "form2External4Doc",
        res?.phdsAwarded?.supportingDocuments || [
          { purpose: "", fileId: "", questionId: "9.4", previewUrl: "" },
        ]
      );

      setFieldValue("form2External5", res?.researchFellowships?.jrfSrfCount);

      setFieldValue(
        "form2External51",
        res?.researchFellowships?.phdScholarsCount
      );

      setFieldValue(
        "form2External5Doc",
        res?.researchFellowships?.supportingDocuments || [
          { purpose: "", fileId: "", questionId: "9.5", previewUrl: "" },
        ]
      );

      setFieldValue("form2External61", [
        res?.intellectualProperty?.iprGranted,
        res?.intellectualProperty?.iprPublished,
      ]);

      setFieldValue("form2External64", [
        res?.intellectualProperty?.oerContributed,
      ]);

      setFieldValue(
        "form2External6Doc",
        res?.researchFellowships?.supportingDocuments || [
          {
            purpose: "",
            fileId: "",
            questionId: "9.6",
            previewUrl: "",
          },
        ]
      );

      setFieldValue("form2External71", [
        res?.consultancyAndTraining?.consultancy?.projectsCount,
      ]);

      setFieldValue("form2External73", [
        res?.consultancyAndTraining?.consultancy?.revenueGenerated,
      ]);

      setFieldValue("form2External75", [
        res?.consultancyAndTraining?.training?.programsCount,
      ]);

      setFieldValue("form2External77", [
        res?.consultancyAndTraining?.training?.revenueGenerated,
      ]);

      setFieldValue(
        "form2External7Doc",
        res?.consultancyAndTraining?.supportingDocuments || [
          { purpose: "", fileId: "", questionId: "9.7", previewUrl: "" },
        ]
      );
      setCountValue(7);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Grid container direction="column" spacing={3}>
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            {/* <Box sx={{ display: "flex" }}>
              <Typography variant="h6">9.1 External Research Grants</Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "Grants other than research projects not to be considered",
                      "Sponsorship to conferences / seminars, etc. to be avoided",
                      "The duration of the grant period should fall within the assessment period",
                    ].map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                }
              />
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  9.1 External Research Grants
                </Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        "Grants other than research projects not to be considered",
                        "Sponsorship to conferences / seminars, etc. to be avoided",
                        "The duration of the grant period should fall within the assessment period",
                      ].map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"9.1"}
                  attributeType={"university"}
                />
              </Box>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  9.1.1 Number of externally funded research projects through
                  Government and Non-Government sources such as industry,
                  corporate houses, international bodies (for non-govt. grants
                  not less than Rs. 1 lakh each) during the last three years
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  name={form2External12.name}
                  value={form2External12.value}
                  option={["Number of projects"]}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  9.1.2 Total grants received from government/non-government
                  sources such as industry, corporate houses, national and
                  international bodies (for non-govt. grants not less than Rs. 1
                  lakh each) for research project during the last three years
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  name={form2External14.name}
                  value={form2External14.value}
                  option={["Grants (INR in Lakhs)"]}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "e-Copies of sanction letters for research by Government and nongovernment sources such as industry, corporate houses, international bodies",
                          "Proof of bank transaction for grants received from non-government sources",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form2External1Doc.value.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                      position: "relative",
                    }}
                  >
                    <SupportingExcelDocument
                      nameFile={`form2External1Doc[${idx}].fileId`}
                      namepreviewUrl={`form2External1Doc[${idx}].previewUrl`}
                      namePurpose={`form2External1Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".xlsx,.xls"
                      maxFileSizeMB={2}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = form2External1Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(saveStep({ form2External1Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form2External1Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(saveStep({ form2External1Doc: updated }));
                      }}
                    />

                    {form2External1Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemove("form2External1Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form2External1Doc.value.length - 1 &&
                      form2External1Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() => handleAdd("form2External1Doc", "9.1")}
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
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            {/* <Box sx={{ display: "flex" }}>
              <Typography variant="h6">9.2 Research Publications</Typography>
              <HelpTooltip title="Calendar year publications to be considered (Jan-Dec)" />
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">9.2 Research Publications</Typography>
                <HelpTooltip title="Calendar year publications to be considered (Jan-Dec)" />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"9.2"}
                  attributeType={"university"}
                />
              </Box>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 2 }}>
                  9.2.1 Publications per teacher in peer-reviewed journals
                  listed in Scopus/WoS, journals identified by the university as
                  per UGC guidelines and in indexed conference proceedings
                  (external) during the last three years.
                </Typography>
                <Typography sx={{ mb: 2 }}>
                  9.2.1.1 Total number of publications in peer-reviewed journals
                  listed in Scopus/WoS, journals identified by the university as
                  per UGC guidelines and in indexed conference proceedings
                  (external) during the last three years
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form2External2.name}
                    value={form2External2.value}
                    placeholder="Enter total publications"
                  />
                </FormControl>
              </Grid>

              {/* 9.2.2 Books and other publications per teacher */}
              <Grid size={{ xs: 12 }}>
                <Typography sx={{ mb: 2 }}>
                  9.2.2 Number of books published per teacher including Op-Ed
                  articles, Research Reports/ Policy documents /book chapters
                  and/or translated in Bhartiya Bhashas during the last three
                  years
                </Typography>
                <Typography sx={{ mb: 2 }}>
                  9.2.2.1 Total Number of books published per teacher including
                  Op-Ed articles, Research Reports/ Policy documents /book
                  chapters and/or translated in Bhartiya Bhashas during the last
                  three years
                </Typography>
                <FormControl component="fieldset">
                  <InputTextField
                    name={form2External21.name}
                    value={form2External21.value}
                    placeholder="Enter total books/publications"
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "List and links of papers published in journals listed in Scopus/WoS + Total No. of publications- Peer- reviewed conference proceedings",
                          "Links directing to the journal source-cite website in case of digital journals ",
                          "First page of books/chapters showing author affiliation and ISBN to be provided",
                          "any other document in support the claim, if any",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form2External2Doc.value.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                      position: "relative",
                    }}
                  >
                    <SupportingExcelDocument
                      nameFile={`form2External2Doc[${idx}].fileId`}
                      namepreviewUrl={`form2External2Doc[${idx}].previewUrl`}
                      namePurpose={`form2External2Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".xlsx,.xls"
                      maxFileSizeMB={2}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = form2External2Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(saveStep({ form2External2Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form2External2Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(saveStep({ form2External2Doc: updated }));
                      }}
                    />

                    {form2External2Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemove("form2External2Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form2External2Doc.value.length - 1 &&
                      form2External2Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() => handleAdd("form2External2Doc", "9.2")}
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
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">9.3 Research Quality</Typography>
              {/* <HelpTooltip title="Year of graduation of latest Batch" /> */}
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  9.3.1 Institutional h-indices from Scopus and Web of Science
                </Typography>

                <FormControl component="fieldset">
                  <InputTextField
                    name={form2External3.name}
                    value={form2External3.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography>
                  9.3.2 Institutional citation indices from Scopus and Web of
                  Science
                </Typography>

                <FormControl component="fieldset">
                  <InputTextField
                    name={form2External31.name}
                    value={form2External31.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>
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
            {/* <Box sx={{ display: "flex" }}>
              <Typography variant="h6">9.4 PhDs Awarded</Typography>
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">9.4 PhDs Awarded</Typography>
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"9.4"}
                  attributeType={"university"}
                />
              </Box>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  PhDs awarded per recognized guide during the last three years
                </Typography>
                <Typography variant="body1" gutterBottom>
                  9.4.1 Number of PhDs awarded by the institution during the
                  last three years
                </Typography>

                <FormControl component="fieldset">
                  <InputTextField
                    name={form2External4.name}
                    value={form2External4.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                {/* <Typography>
                  9.4.2 Number of full-time teachers recognized as guides
                </Typography> */}
                <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Typography>
                      9.4.2 Number of full-time teachers recognized as guides
                    </Typography>
                  </Box>
                  <Box mb={2}>
                    <GlobalTemplateDownload
                      questionId={"9.4b"}
                      attributeType={"university"}
                    />
                  </Box>
                </Box>

                <FormControl component="fieldset">
                  <InputTextField
                    name={form2External41.name}
                    value={form2External41.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "List of students awarded with PhDs duly certified by the competent authority",
                          "List of full-time teachers recognized as guides in the university, certified by the competent authorit ",
                          "Random 5% sample (system generated) copies of PhD Award letters, Certificates and guide ship letters may be sought during verification",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form2External4Doc.value.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                      position: "relative",
                    }}
                  >
                    <SupportingExcelDocument
                      nameFile={`form2External4Doc[${idx}].fileId`}
                      namepreviewUrl={`form2External4Doc[${idx}].previewUrl`}
                      namePurpose={`form2External4Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".xlsx,.xls"
                      maxFileSizeMB={2}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = form2External4Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(saveStep({ form2External4Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form2External4Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(saveStep({ form2External4Doc: updated }));
                      }}
                    />

                    {form2External4Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemove("form2External4Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form2External4Doc.value.length - 1 &&
                      form2External4Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() => handleAdd("form2External4Doc", "9.4")}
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

      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            {/* <Box sx={{ display: "flex" }}>
              <Typography variant="h6">9.5 Research Fellowships</Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "Random 5% sample (system generated) of ecopies of fellowship award letters may be sought during verification",
                      "Research fellowships provided by the institution equivalent to UGC norms will be considered",
                    ].map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                }
              />
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">9.5 Research Fellowships</Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        "Random 5% sample (system generated) of ecopies of fellowship award letters may be sought during verification",
                        "Research fellowships provided by the institution equivalent to UGC norms will be considered",
                      ].map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"9.5"}
                  attributeType={"university"}
                />
              </Box>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  Percentage of JRFs and SRFs among the enrolled PhD scholars in
                  the institution during the last three years
                </Typography>
                <Typography variant="body1" gutterBottom>
                  9.5.1 The number of JRFs and SRFs among the enrolled PhD
                  scholars in the institution during the last three years
                </Typography>

                <FormControl component="fieldset">
                  <InputTextField
                    name={form2External5.name}
                    value={form2External5.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography>
                  9.5.2 Number of PhD Scholars enrolled during the last three
                  years
                </Typography>

                <FormControl component="fieldset">
                  <InputTextField
                    name={form2External51.name}
                    value={form2External51.value}
                    label={"Please Enter Number"}
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
                  <HelpTooltip title="Certified list of JRFs and SRFs, among the enrolled PhD scholars along with the details of the funding agency to be provided" />
                </Box>

                {form2External5Doc.value.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                      position: "relative",
                    }}
                  >
                    <SupportingExcelDocument
                      nameFile={`form2External5Doc[${idx}].fileId`}
                      namepreviewUrl={`form2External5Doc[${idx}].previewUrl`}
                      namePurpose={`form2External5Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".xlsx,.xls"
                      maxFileSizeMB={2}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = form2External5Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(saveStep({ form2External5Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form2External5Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(saveStep({ form2External5Doc: updated }));
                      }}
                    />

                    {form2External5Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemove("form2External5Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form2External5Doc.value.length - 1 &&
                      form2External5Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() => handleAdd("form2External5Doc", "9.5")}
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

      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            {/* <Box sx={{ display: "flex" }}>
              <Typography variant="h6">9.6 Intellectual Property</Typography>
              <HelpTooltip title="Only those IPR granted in the name of the faculty with the institutional affiliation to the university working during the assessment period to be provided" />
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">9.6 Intellectual Property</Typography>
                <HelpTooltip title="Only those IPR granted in the name of the faculty with the institutional affiliation to the university working during the assessment period to be provided" />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"9.6"}
                  attributeType={"university"}
                />
              </Box>
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  9.6.1 Total number of IPR including published/granted patents,
                  copyrights, trademarks, Geographical Indication (GI) and
                  Design Registrations during the last three years
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  name={form2External61.name}
                  value={form2External61.value}
                  option={[
                    "No. of IPRs granted: patent, copyright, trademark, Geographical Indication (GI), Design Registration",
                    "No. of IPRs published patent, copyright, trademark, Geographical Indication (GI) and Design Registration",
                  ]}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  9.6.2 Total number of OER contributed in the last three years
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  name={form2External64.name}
                  value={form2External64.value}
                  option={["No. od OER"]}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box>
                  <Box sx={{ display: "flex", mt: 2 }}>
                    <Typography>Supporting Document</Typography>
                    <HelpTooltip title="e-copies of certificate of registration of patents, copyright, trademark, Geographical Indication (GI) and Design Registration" />
                  </Box>

                  {form2External6Doc.value.map((item, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        mb: 2,
                        position: "relative",
                      }}
                    >
                      <SupportingExcelDocument
                        QuestionId={"1.8"}
                        nameFile={`form2External6Doc[${idx}].fileId`}
                        namepreviewUrl={`form2External6Doc[${idx}].previewUrl`}
                        namePurpose={`form2External6Doc[${idx}].purpose`}
                        value={item.fileId}
                        acceptedFileTypes=".xlsx,.xls"
                        maxFileSizeMB={2}
                        title="Choose a file"
                        placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                        onChange={(file) => {
                          const updated = form2External6Doc.value.map((d, i) =>
                            i === idx ? { ...d, fileItem: file } : d
                          );
                          dispatch(saveStep({ form2External6Doc: updated }));
                        }}
                        onDescriptionChange={(desc) => {
                          const updated = form2External6Doc.value.map((d, i) =>
                            i === idx ? { ...d, discription: desc } : d
                          );
                          dispatch(saveStep({ form2External6Doc: updated }));
                        }}
                      />
                    </Box>
                  ))}
                </Box>
              </Grid>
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
            {/* <Box sx={{ display: "flex" }}>
              <Typography variant="h6">9.7 Consultancy and Training</Typography>
              <HelpTooltip
                title={
                  <ul>
                    {[
                      "Grants received for research projects are not to be included.",
                      "Consultancy fee from any sister institution / same Trust will not be considered.",
                      "Corporate training is inclusive of all monetized training",
                    ].map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                }
              />
            </Box> */}
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6">
                  9.7 Consultancy and Training
                </Typography>
                <HelpTooltip
                  title={
                    <ul>
                      {[
                        "Grants received for research projects are not to be included.",
                        "Consultancy fee from any sister institution / same Trust will not be considered.",
                        "Corporate training is inclusive of all monetized training",
                      ].map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  }
                />
              </Box>
              <Box mb={2}>
                <GlobalTemplateDownload
                  questionId={"9.7"}
                  attributeType={"university"}
                />
              </Box>
            </Box>
            <Grid container direction="column" spacing={2}>
              {/* 9.7.1.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  9.7.1.1 Number of consultancy projects year-wise during the
                  last three years
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  name={form2External71.name}
                  value={form2External71.value}
                  option={["Number of consultancy projects"]}
                />
              </Grid>

              {/* 9.7.1.2 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  9.7.1.2 Revenue generated through consultancy projects
                  year-wise during the last three years
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  name={form2External73.name}
                  value={form2External73.value}
                  option={[
                    "Revenue Generated through consultancy projects (INR in Lakhs)",
                  ]}
                />
              </Grid>

              {/* 9.7.2.1 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="h6" sx={{ mb: 1 }}>
                  9.7.2 Number of training programmes (MDPs, EDPs, FDPs, etc.)
                  in respective disciplines conducted and revenue generated
                  during the last three years
                </Typography>
                <Typography variant="body1" gutterBottom>
                  9.7.2.1 Number of training programmes year-wise during the
                  last three years
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  name={form2External75.name}
                  value={form2External75.value}
                  option={["Number of Training Programmes conducted"]}
                />
              </Grid>

              {/* 9.7.2.2 */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="body1" gutterBottom>
                  9.7.2.2 Revenue generated through training programmes
                  year-wise during the last three years
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FinancialYearField
                  name={form2External77.name}
                  value={form2External77.value}
                  option={[
                    "Revenue generated through training programmes (INR in Lakhs)",
                  ]}
                />
              </Grid>

              {/* Supporting Document */}
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
                  <HelpTooltip
                    title={
                      <ul>
                        {[
                          "Certified list of consultancy projects with details",
                          "CA/FO certified copies of audited statements of accounts indicating the revenue generated through corporate training/ consultancy",
                          "Certified list of Training Programmes conducted along with brief reports with date and captions",
                          "Proof of bank transactions for funds received highlighting the same",
                        ].map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                </Box>

                {form2External7Doc.value.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                      position: "relative",
                    }}
                  >
                    <SupportingExcelDocument
                      nameFile={`form2External7Doc[${idx}].fileId`}
                      namepreviewUrl={`form2External7Doc[${idx}].previewUrl`}
                      namePurpose={`form2External7Doc[${idx}].purpose`}
                      value={item.fileId}
                      acceptedFileTypes=".xlsx,.xls"
                      maxFileSizeMB={2}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = form2External7Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileId: file } : d
                        );
                        dispatch(saveStep({ form2External7Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = form2External7Doc.value.map((d, i) =>
                          i === idx ? { ...d, purpose: desc } : d
                        );
                        dispatch(saveStep({ form2External7Doc: updated }));
                      }}
                    />

                    {form2External7Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemove("form2External7Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}

                    {idx === form2External7Doc.value.length - 1 &&
                      form2External7Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() => handleAdd("form2External7Doc", "9.7")}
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

export default ResearchInnovationOutcomesForm;
