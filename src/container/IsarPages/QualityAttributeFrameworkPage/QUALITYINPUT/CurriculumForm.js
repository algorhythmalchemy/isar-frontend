import React from "react";
import { useField } from "formik";
import {
  Grid,
  Typography,
  FormControl,
  FormHelperText,
  Card,
  CardContent,
  Paper,
  Box,
  TextField,
} from "@mui/material";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import YesNoField from "@/components/InputFields/YesNoField";
import SuportingDocument from "@/components/InputFields/SuportingDocument";
import HelpTooltip from "@/components/InputFields/HelpTool";
import AutoFieldText from "@/components/InputFields/AutoFieldText";
import InputTextField from "@/components/InputFields/InputTextField";

export function CurriculumForm() {
  const [field1, meta1] = useField("aField1");
  const [field2, meta2] = useField("aField2");

  return (
    <Grid container direction="column" spacing={3}>
      {/* ------ Question 1.1 ------ */}
      <Grid item xs={12} sx={{}}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box
              sx={{
                display: "flex",
              }}
            >
              <Typography variant="h6">1.1 Outcome-based curriculum</Typography>
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>

            <Typography sx={{ mb: 1 }}>
              Is the Curriculum framework in alignment with Outcome Based
              Education (OBE) by defining POs, COs & PEOs / PSOs?
            </Typography>
            <FormControl
              component="fieldset"
              error={Boolean(meta1.touched && meta1.error)}
            >
              <YesNoField name={field1.name} value={field1.value} />
              {meta1.touched && meta1.error && (
                <FormHelperText>{meta1.error}</FormHelperText>
              )}
            </FormControl>
          </CardContent>
        </Card>
      </Grid>

      {/* ------ Question 1.2 ------ */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent sx={{}}>
            <Box
              sx={{
                display: "flex",
              }}
            >
              <Typography variant="h6">
                1.2 Stakeholder Participation
              </Typography>{" "}
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>

            <Typography sx={{ mb: 1 }}>
              Inputs on curriculum design received from the following
              stakeholders...
            </Typography>
            <FormControl
              component="fieldset"
              error={Boolean(meta2.touched && meta2.error)}
            >
              <MultiSelectCheckboxField
                name={field2.name}
                value={field2.value}
                options={[
                  "Students",
                  "Teachers",
                  "Employers / Industry",
                  "Alumni",
                  "Feedback from Affiliated Colleges",
                ]}
              />
              {meta2.touched && meta2.error && (
                <FormHelperText>{meta2.error}</FormHelperText>
              )}
            </FormControl>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box
              sx={{
                display: "flex",
              }}
            >
              <Typography variant="h6">1.3 Curriculum Flexibility</Typography>{" "}
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>

            <Typography sx={{ mb: 1 }}>
              Curriculum flexibility is reflected through the following:
            </Typography>
            <FormControl
              component="fieldset"
              error={Boolean(meta2.touched && meta2.error)}
            >
              <MultiSelectCheckboxField
                name={field2.name}
                value={field2.value}
                options={[
                  "Choice Based Credit System (CBCS)",
                  "Multiple Entry and Multiple Exit (MEME) ",
                  "Major / Minor Options",
                  "Use of Bharatiya Bhashas in Learning and Teaching ",
                  "Feedback from Affiliated Colleges",
                  "Open Electives",
                ]}
              />
              {meta2.touched && meta2.error && (
                <FormHelperText>{meta2.error}</FormHelperText>
              )}
            </FormControl>
            <Box
              sx={{
                display: "flex",
              }}
            >
              {" "}
              <Typography>Supporting Document</Typography>{" "}
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>

            <FormControl
              component="fieldset"
              error={Boolean(meta2.touched && meta2.error)}
            >
              <SuportingDocument
                name={field2?.name}
                value={field2?.value}
                acceptedFileTypes=".pdf"
                maxFileSizeMB={field2?.value || 10}
                fullWidth
                title={"Choose a file"}
                placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
              />
              {meta2.touched && meta2.error && (
                <FormHelperText>{meta2.error}</FormHelperText>
              )}
            </FormControl>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box
              sx={{
                display: "flex",
              }}
            >
              <Typography variant="h6">
                1.4 Practical and Industry Focus
              </Typography>{" "}
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>

            <Grid container direction={"column"}>
              <Grid item xs={12} spacing={2} sx={{}}>
                <Typography sx={{ mb: 1 }}>
                  1.4.1 Percentage of courses with emphasis on skill-based
                  training, and/or field work during the last three years
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta1.touched && meta1.error)}
                >
                  <AutoFieldText
                    name={field1.name}
                    value={field1.value}
                    label=""
                  />
                  {meta1.touched && meta1.error && (
                    <FormHelperText>{meta1.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12} spacing={2}>
                <Typography sx={{ mb: 1 }}>
                  1.4.1.1 Number of courses with emphasis on skill-based
                  training, and/or field work during the last three years
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta1.touched && meta1.error)}
                >
                  <InputTextField
                    name={field1.name}
                    value={field1.value}
                    label=""
                  />
                  {meta1.touched && meta1.error && (
                    <FormHelperText>{meta1.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12} spacing={2} sx={{}}>
                <Typography sx={{ mb: 1 }}>
                  1.4.2 Percentage of programmes with projects / internships,
                  (semester-long, summer, winter, etc.) credited into the
                  curriculum during the latest completed academic year.
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta1.touched && meta1.error)}
                >
                  <AutoFieldText
                    name={field1.name}
                    value={field1.value}
                    label=""
                  />
                  {meta1.touched && meta1.error && (
                    <FormHelperText>{meta1.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12} spacing={2}>
                <Typography sx={{ mb: 1 }}>
                  1.4.2.1 Number of programmes with projects / internships,
                  (semester-long, summer, winter, etc.) credited into the
                  curriculum during the latest completed academic year.
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta1.touched && meta1.error)}
                >
                  <InputTextField
                    name={field1.name}
                    value={field1.value}
                    label=""
                  />
                  {meta1.touched && meta1.error && (
                    <FormHelperText>{meta1.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12} spacing={2}>
                <Typography sx={{ mb: 1 }}>
                  1.4.2.2 Total number of programmes during the latest completed
                  academic year.{" "}
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta1.touched && meta1.error)}
                >
                  <InputTextField
                    name={field1.name}
                    value={field1.value}
                    label=""
                  />
                  {meta1.touched && meta1.error && (
                    <FormHelperText>{meta1.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
