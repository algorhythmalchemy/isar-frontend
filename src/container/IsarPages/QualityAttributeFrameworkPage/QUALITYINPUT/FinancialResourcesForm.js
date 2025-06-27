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

export function FinancialResourcesForm() {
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
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{ p: 2, borderRadius: 3, overflow: "visible" }}
        >
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Typography variant="h6">
                4.1 Ratio of Capital Income Vs Capital Expenditure
              </Typography>
              <HelpTooltip title="Year of graduation of latest Batch" />
            </Box>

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
    </Grid>
  );
}
