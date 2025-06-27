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
import YearField from "@/components/InputFields/YearField";
import FincialYearField from "@/components/InputFields/FincialYearField";

export function InfrastructureForm() {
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
      {/* 3.1 Physical Infrastructure */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">3.1 Physical Infrastructure</Typography>
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>
            <Typography variant="h6">
              The physical infrastructure facilities available in the
              institution includes (as per the requirements stipulated by the
              statutory authorities)
            </Typography>

            <FormControl
              component="fieldset"
              error={Boolean(meta1.touched && meta1.error)}
            >
              <AutoFieldText
                name={curriculum1.name}
                value={curriculum1.value}
                label={""}
              />
              {meta1.touched && meta1.error && (
                <FormHelperText>{meta1.error}</FormHelperText>
              )}
            </FormControl>
          </CardContent>
        </Card>
      </Grid>
      {/* 3.2 Learning Resources */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">3.2 Learning Resources</Typography>
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  Percentage of expenditure on purchase/subscription of books,
                  e-books and digital resources during last three years (INR in
                  lakhs)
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
                  3.2.1 Expenditure on purchase/subscription of books, e-books
                  and digital resources year-wise during last three years (INR
                  in Lakhs)
                </Typography>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta42.touched && meta42.error)}
                  sx={{
                    marginRight: "10px",
                  }}
                >
                  <YearField
                    name={curriculum42.name}
                    value={curriculum42.value}
                    label={"Year1"}
                  />
                  {meta42.touched && meta42.error && (
                    <FormHelperText>{meta42.error}</FormHelperText>
                  )}
                </FormControl>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta42.touched && meta42.error)}
                  sx={{
                    marginRight: "10px",
                  }}
                >
                  <YearField
                    name={curriculum42.name}
                    value={curriculum42.value}
                    label={"Year1"}
                  />
                  {meta42.touched && meta42.error && (
                    <FormHelperText>{meta42.error}</FormHelperText>
                  )}
                </FormControl>
                <FormControl
                  component="fieldset"
                  error={Boolean(meta42.touched && meta42.error)}
                >
                  <YearField
                    name={curriculum42.name}
                    value={curriculum42.value}
                    label={"Year1"}
                  />
                  {meta42.touched && meta42.error && (
                    <FormHelperText>{meta42.error}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  3.2.2 Total Revenue Expenditure excluding salary year-wise
                  during the last three years (INR in Lakhs)
                </Typography>
                <FincialYearField />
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
      {/* 3.3 Research Resources */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">3.3 Research Resources</Typography>
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  Research resources available at the institution during the
                  last three years
                </Typography>

                <FormControl
                  component="fieldset"
                  error={Boolean(meta2.touched && meta2.error)}
                >
                  <MultiSelectCheckboxField
                    name={curriculum2.name}
                    value={curriculum2.value}
                    options={[
                      "e – journals / consortia membership/subscription",
                      "Membership/subscription of e – Shodh Sindhu",
                      "Discipline-specific Databases",
                      "Plagiarism Check software",
                      "Licensed statistical software",
                      "Discipline-specific simulation software",
                      "Any 	other to be specified",
                    ]}
                  />
                  {meta2.touched && meta2.error && (
                    <FormHelperText>{meta2.error}</FormHelperText>
                  )}
                </FormControl>
                <br />
                <FormControl
                  component="fieldset"
                  error={Boolean(meta2.touched && meta2.error)}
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
      {/* 3.4 IT Infrastructure */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">3.4 IT Infrastructure</Typography>
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>
            <Typography>
              The IT infrastructure facilities available in the institution viz:
            </Typography>
            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  3.4.1 Total available bandwidth of internet connection in the
                  Institution (in MBPS) for the latest completed academic year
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
                  3.4.2 Student-Computer ratio for the latest completed academic
                  year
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
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  3.4.2.1 Number of desktops/laptops available for student’s
                  usage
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
            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  Research resources available at the institution during the
                  last three years
                </Typography>

                <FormControl
                  component="fieldset"
                  error={Boolean(meta2.touched && meta2.error)}
                >
                  <MultiSelectCheckboxField
                    name={curriculum2.name}
                    value={curriculum2.value}
                    options={[
                      "e – journals / consortia membership/subscription",
                      "Membership/subscription of e – Shodh Sindhu",
                      "Discipline-specific Databases",
                      "Plagiarism Check software",
                      "Licensed statistical software",
                      "Discipline-specific simulation software",
                      "Any 	other to be specified",
                    ]}
                  />
                  {meta2.touched && meta2.error && (
                    <FormHelperText>{meta2.error}</FormHelperText>
                  )}
                </FormControl>
                <br />
                <FormControl
                  component="fieldset"
                  error={Boolean(meta2.touched && meta2.error)}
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
      {/* 3.5 Divyangjan-friendly Facilities */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                3.5 Divyangjan-friendly Facilities
              </Typography>
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                  The institution has Divyangjan-friendly, barrier-free
                  environment facilities like:
                </Typography>

                <FormControl
                  component="fieldset"
                  error={Boolean(meta2.touched && meta2.error)}
                >
                  <MultiSelectCheckboxField
                    name={curriculum2.name}
                    value={curriculum2.value}
                    options={[
                      "Built environment with ramps/lifts and other facilities for easy access to classrooms.",
                      "Divyangjan-friendly washrooms",
                      "Signage including tactile path, lights, display boards and sign posts",
                      "Assistive technology and facilities for Divyangjan- accessible website, screen-reading software, mechanized equipment",
                      "Provision for enquiry and information: Human assistance, reader, scribe, soft copies of reading material.",
                    ]}
                  />
                  {meta2.touched && meta2.error && (
                    <FormHelperText>{meta2.error}</FormHelperText>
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
        {/* 3.5 Divyangjan-friendly Facilities */}
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                3.6 Innovation Resources
              </Typography>
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>

            <Grid container direction="column" spacing={2}>
              <Grid item xs={12}>
                <Typography sx={{ mb: 1 }}>
                 Availability of
                </Typography>

                <FormControl
                  component="fieldset"
                  error={Boolean(meta2.touched && meta2.error)}
                >
                  <MultiSelectCheckboxField
                    name={curriculum2.name}
                    value={curriculum2.value}
                    options={[
                      "Built environment with ramps/lifts and other facilities for easy access to classrooms.",
                      "Divyangjan-friendly washrooms",
                      "Signage including tactile path, lights, display boards and sign posts",
                      "Assistive technology and facilities for Divyangjan- accessible website, screen-reading software, mechanized equipment",
                      "Provision for enquiry and information: Human assistance, reader, scribe, soft copies of reading material.",
                    ]}
                  />
                  {meta2.touched && meta2.error && (
                    <FormHelperText>{meta2.error}</FormHelperText>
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


    </Grid>
  );
}
