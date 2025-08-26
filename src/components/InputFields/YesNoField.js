import { FormControlLabel, Radio, RadioGroup } from "@mui/material";
import { useFormikContext } from "formik";
import React from "react";
import { useTranslation } from "react-i18next";

function YesNoField({ name, value, disabled = false }) {
  const { setFieldValue } = useFormikContext();
  const { t } = useTranslation();
  return (
    <>
      <RadioGroup
        disabled={disabled}
        row
        name={name}
        value={value || ""}
        onChange={(e) => setFieldValue(name, e.target.value)}
        sx={{
          color: "#7A7A7A",
        }}
      >
        <FormControlLabel
          disabled={disabled}
          value={true}
          control={<Radio />}
          label={t("Yes")}
        />
        <FormControlLabel
          disabled={disabled}
          value={false}
          control={<Radio />}
          label={t("No")}
        />
      </RadioGroup>
    </>
  );
}

export default YesNoField;
