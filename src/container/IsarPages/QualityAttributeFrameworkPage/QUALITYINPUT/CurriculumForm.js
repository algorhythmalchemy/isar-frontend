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
  IconButton,
} from "@mui/material";
import MultiSelectCheckboxField from "@/components/InputFields/CheckBox";
import YesNoField from "@/components/InputFields/YesNoField";
import HelpTooltip from "@/components/InputFields/HelpTool";
import AutoFieldText from "@/components/InputFields/AutoFieldText";
import InputTextField from "@/components/InputFields/InputTextField";
import SuportingDocument from "@/components/InputFields/SuportingDocument";
import AddIcon from "@mui/icons-material/Add";
import { useDispatch } from "react-redux";
import { addDocument, removeDocument } from "@/store/isrQualitySlice";
import CloseIcon from "@mui/icons-material/Close";

export function CurriculumForm() {
  const [curriculum1, meta1] = useField("curriculum1");
  const [curriculum2, meta2] = useField("curriculum2");
  const [curriculum2Doc, meta2D] = useField("curriculum2Doc");

  const [curriculum3, meta3] = useField("curriculum3");
  const [curriculum3Doc, meta3D] = useField("curriculum3Doc");

  const [curriculum41, meta41] = useField("curriculum41");
  const [curriculum42, meta42] = useField("curriculum42");
  const [curriculum43, meta43] = useField("curriculum43");
  const [curriculum44, meta44] = useField("curriculum44");
  const [curriculum4Doc, meta4D] = useField("curriculum4Doc");

  const [curriculum5, meta5] = useField("curriculum5");
  const [curriculum5Doc, meta5D] = useField("curriculum5Doc");

  const [curriculum6, meta6] = useField("curriculum6");
  const [curriculum6Doc, meta6D] = useField("curriculum6Doc");

  const [curriculum7, meta7] = useField("curriculum7");
  const [curriculum71, meta71] = useField("curriculum71");
  const [curriculum7Doc, meta7D] = useField("curriculum7Doc");

  const [curriculum8, meta8] = useField("curriculum8");
  const [curriculum81, meta81] = useField("curriculum81");
  const [curriculum82, meta82] = useField("curriculum82");
  const [curriculum83, meta83] = useField("curriculum83");
  const [curriculum84, meta84] = useField("curriculum84");

  const handleAdd = (field) => {
    dispatch(addDocument({ field: field }));
  };

  const handleRemove = (field, idx) => {
    dispatch(removeDocument({ field: field, index: idx }));
  };

  const dispatch = useDispatch();

  return (
    <Grid container direction="column" spacing={3}>
      {/* 1.1 Outcome-based curriculum */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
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
              <YesNoField name={curriculum1.name} value={curriculum1.value} />
              {meta1.touched && meta1.error && (
                <FormHelperText>{meta1.error}</FormHelperText>
              )}
            </FormControl>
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
            <Grid container direction="column" spacing={2}>
              <Grid item>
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
                    name={curriculum2.name}
                    value={curriculum2.value}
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
              </Grid>

              <Grid item>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
                  <HelpTooltip title="Upload your curriculum‐2 supporting docs here" />
                </Box>

                {curriculum2Doc.value.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                      position: "relative",
                    }}
                  >
                    <SuportingDocument
                      name={`curriculum2Doc[${idx}].fileItem`}
                      value={item.fileItem}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = curriculum2Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileItem: file } : d
                        );
                        dispatch(saveStep({ curriculum2Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = curriculum2Doc.value.map((d, i) =>
                          i === idx ? { ...d, discription: desc } : d
                        );
                        dispatch(saveStep({ curriculum2Doc: updated }));
                      }}
                    />

                    {/* 2. Always show a remove button for every item */}
                    {curriculum2Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemove("curriculum2Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    )}

                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === curriculum2Doc.value.length - 1 &&
                      curriculum2Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() => handleAdd("curriculum2Doc")}
                          sx={{ color: "#162F6A", ml: 1 }}
                          aria-label="Add another document"
                        >
                          <AddIcon fontSize="small" />
                        </IconButton>
                      )}
                  </Box>
                ))}
                  {meta2D.touched && meta2D.error && (
                    <FormHelperText>{meta2D.error}</FormHelperText>
                  )}
              </Grid>
            </Grid>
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
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">1.3 Curriculum Flexibility</Typography>
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>
            <Typography sx={{ mb: 1 }}>
              Curriculum flexibility is reflected through the following:
            </Typography>

            <FormControl
              component="fieldset"
              error={Boolean(meta3.touched && meta3.error)}
            >
              <MultiSelectCheckboxField
                name={curriculum3.name}
                value={curriculum3.value}
                options={[
                  "Choice Based Credit System (CBCS)",
                  "Multiple Entry and Multiple Exit (MEME)",
                  "Major / Minor Options",
                  "Use of Bharatiya Bhashas in Learning and Teaching",
                  "Feedback from Affiliated Colleges",
                  "Open Electives",
                ]}
              />
              {meta3.touched && meta3.error && (
                <FormHelperText>{meta3.error}</FormHelperText>
              )}
            </FormControl>

            <Box sx={{ display: "flex" }}>
              <Typography>Supporting Document</Typography>
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>
            <FormControl
              component="fieldset"
              error={Boolean(meta3D.touched && meta3D.error)}
            >
              <SuportingDocument
                nameDesc={`${curriculum3Doc.name}.discription`}
                nameFile={`${curriculum3Doc.name}.fileItem`}
                acceptedFileTypes=".pdf"
                maxFileSizeMB={10}
                fullWidth
                title="Choose a file"
                placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
              />
              {meta3D.touched && meta3D.error && (
                <FormHelperText>{meta3D.error}</FormHelperText>
              )}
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
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                1.4 Practical and Industry Focus
              </Typography>
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  1.4.1 Percentage of courses with emphasis on skill-based
                  training, and/or field work during the last three years
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta41.touched && meta41.error)}
                >
                  <AutoFieldText
                    name={curriculum41.name}
                    value={curriculum41.value}
                  />
                  {meta41.touched && meta41.error && (
                    <FormHelperText>{meta41.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  1.4.1.1 Number of courses with emphasis on skill-based
                  training, and/or field work during the last three years
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta42.touched && meta42.error)}
                >
                  <InputTextField
                    name={curriculum42.name}
                    value={curriculum42.value}
                  />
                  {meta42.touched && meta42.error && (
                    <FormHelperText>{meta42.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  1.4.2 Percentage of programmes with projects / internships,
                  credited into the curriculum during the latest completed
                  academic year.
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta43.touched && meta43.error)}
                >
                  <AutoFieldText
                    name={curriculum43.name}
                    value={curriculum43.value}
                  />
                  {meta43.touched && meta43.error && (
                    <FormHelperText>{meta43.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  1.4.2.1 Number of programmes with projects / internships,
                  credited into the curriculum during the latest completed
                  academic year.
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta44.touched && meta44.error)}
                >
                  <InputTextField
                    name={curriculum44.name}
                    value={curriculum44.value}
                  />
                  {meta44.touched && meta44.error && (
                    <FormHelperText>{meta44.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
                  <HelpTooltip title="Upload your curriculum‐2 supporting docs here" />
                </Box>

                {curriculum4Doc.value.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                      position: "relative",
                    }}
                  >
                    <SuportingDocument
                      name={`curriculum4Doc[${idx}].fileItem`}
                      value={item.fileItem}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = curriculum4Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileItem: file } : d
                        );
                        dispatch(saveStep({ curriculum4Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = curriculum4Doc.value.map((d, i) =>
                          i === idx ? { ...d, discription: desc } : d
                        );
                        dispatch(saveStep({ curriculum4Doc: updated }));
                      }}
                    />

                    {/* 2. Always show a remove button for every item */}
                    {curriculum4Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemove("curriculum4Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    )}

                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === curriculum4Doc.value.length - 1 &&
                      curriculum4Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() => handleAdd("curriculum4Doc")}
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

      {/* 1.5 Skill Orientation */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">1.5 Skill Orientation</Typography>
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid item>
                <Typography sx={{ mb: 1 }}>
                  Skill-oriented Courses as per NCrF and offered by the
                  institution are aligned with:
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta5.touched && meta5.error)}
                >
                  <MultiSelectCheckboxField
                    name={curriculum5.name}
                    value={curriculum5.value}
                    options={["NSQF only", "NHEQF only", "NSQF & NHEQF"]}
                  />
                  {meta5.touched && meta5.error && (
                    <FormHelperText>{meta5.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
                  <HelpTooltip title="Upload your curriculum‐2 supporting docs here" />
                </Box>

                {curriculum5Doc.value.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                      position: "relative",
                    }}
                  >
                    <SuportingDocument
                      name={`curriculum5Doc[${idx}].fileItem`}
                      value={item.fileItem}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = curriculum5Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileItem: file } : d
                        );
                        dispatch(saveStep({ curriculum5Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = curriculum5Doc.value.map((d, i) =>
                          i === idx ? { ...d, discription: desc } : d
                        );
                        dispatch(saveStep({ curriculum5Doc: updated }));
                      }}
                    />

                    {/* 2. Always show a remove button for every item */}
                    {curriculum5Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemove("curriculum5Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    )}

                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === curriculum5Doc.value.length - 1 &&
                      curriculum5Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() => handleAdd("curriculum5Doc")}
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

      {/* 1.6 Indian Knowledge System */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">1.6 Indian Knowledge System</Typography>
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid item>
                <Typography sx={{ mb: 1 }}>
                  The promotion of Indian Knowledge System (IKS) is done through
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta6.touched && meta6.error)}
                >
                  <MultiSelectCheckboxField
                    name={curriculum6.name}
                    value={curriculum6.value}
                    options={[
                      "Guest lectures on IKS",
                      "Workshops/seminars on IKS",
                      "Components of IKS in core curriculum",
                    ]}
                  />
                  {meta6.touched && meta6.error && (
                    <FormHelperText>{meta6.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Typography>Supporting Document</Typography>
                  <HelpTooltip title="Upload your curriculum‐2 supporting docs here" />
                </Box>

                {curriculum6Doc.value.map((item, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                      position: "relative",
                    }}
                  >
                    <SuportingDocument
                      name={`curriculum6Doc[${idx}].fileItem`}
                      value={item.fileItem}
                      acceptedFileTypes=".pdf"
                      maxFileSizeMB={10}
                      title="Choose a file"
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      onChange={(file) => {
                        const updated = curriculum6Doc.value.map((d, i) =>
                          i === idx ? { ...d, fileItem: file } : d
                        );
                        dispatch(saveStep({ curriculum6Doc: updated }));
                      }}
                      onDescriptionChange={(desc) => {
                        const updated = curriculum6Doc.value.map((d, i) =>
                          i === idx ? { ...d, discription: desc } : d
                        );
                        dispatch(saveStep({ curriculum6Doc: updated }));
                      }}
                    />

                    {/* 2. Always show a remove button for every item */}
                    {curriculum6Doc.value.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemove("curriculum6Doc", idx)}
                        sx={{ ml: 1, color: "error.main" }}
                        aria-label="Remove this document"
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    )}

                    {/* 3. Only show the Add button on the last item up to a max of 5 */}
                    {idx === curriculum6Doc.value.length - 1 &&
                      curriculum6Doc.value.length < 5 && (
                        <IconButton
                          size="small"
                          onClick={() => handleAdd("curriculum6Doc")}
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

      {/* 1.7 Online and Blended Learning */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                1.7 Online and Blended Learning
              </Typography>
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  Percentage of online courses offered through SWAYAM / SWAYAM
                  Plus and other platforms recognized by the University,
                  credited into the curriculum during the last three years
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta7.touched && meta7.error)}
                >
                  <AutoFieldText
                    name={curriculum7.name}
                    value={curriculum7.value}
                  />
                  {meta7.touched && meta7.error && (
                    <FormHelperText>{meta7.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  1.7.1 Number of online courses offered through SWAYAM / SWAYAM
                  Plus and other platforms recognized by the University,
                  credited into the curriculum during the last three years
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta71.touched && meta71.error)}
                >
                  <InputTextField
                    name={curriculum71.name}
                    value={curriculum71.value}
                  />
                  {meta71.touched && meta71.error && (
                    <FormHelperText>{meta71.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
            </Grid>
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
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">1.8 Curriculum Revision</Typography>
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>
            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  Percentage of courses introduced or revised across all
                  programmes during the last three years
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta8.touched && meta8.error)}
                >
                  <AutoFieldText
                    name={curriculum8.name}
                    value={curriculum8.value}
                  />
                  {meta8.touched && meta8.error && (
                    <FormHelperText>{meta8.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  1.8.1 Number of courses introduced or revised across all
                  programmes during the last three years
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta81.touched && meta81.error)}
                >
                  <InputTextField
                    name={curriculum81.name}
                    value={curriculum81.value}
                  />
                  {meta81.touched && meta81.error && (
                    <FormHelperText>{meta81.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  1.8.1.1 Number of courses introduced or revised across all
                  programmes during the last three years
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta82.touched && meta82.error)}
                >
                  <InputTextField
                    name={curriculum82.name}
                    value={curriculum82.value}
                  />
                  {meta82.touched && meta82.error && (
                    <FormHelperText>{meta82.error}</FormHelperText>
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
