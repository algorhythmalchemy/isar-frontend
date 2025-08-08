import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  IconButton,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import CloseIcon from "@mui/icons-material/Close";

const ClarificationDialog = ({
  open,
  fieldLabel,
  value,
  onChange,
  onClose,
  onSubmit,
}) => {
  const [error, setError] = useState("");
  const { t } = useTranslation();
  const [clearing, setClearing] = useState(false); // new flag

  const handleChange = (e) => {
    const newValue = e.target.value;
    onChange(newValue);

    const trimmedValue = newValue.trim();
    if (
      trimmedValue.length > 0 &&
      (trimmedValue.length < 5 || trimmedValue.length > 500)
    ) {
      setError(t("Clarification message must be between 5 and 500 characters"));
    } else {
      setError("");
    }
  };

  const handleSubmit = () => {
    const trimmedValue = value.trim();
    if (
      trimmedValue.length > 0 &&
      (trimmedValue.length < 5 || trimmedValue.length > 500)
    ) {
      setError(t("Clarification message must be between 5 and 500 characters"));
      return;
    }
    setError("");
    onSubmit();
  };

  const handleClear = () => {
    setError("");
    setClearing(true); // trigger effect to wait
    onChange(""); // ask parent to clear it
  };

  // ✅ Wait until value becomes "" and clearing is true
  useEffect(() => {
    if (clearing && value === "") {
      setClearing(false);
      onSubmit(); // now value is confirmed to be ""
    }
  }, [clearing, value, onSubmit]);

  return (
    <Dialog open={open}>
      <DialogTitle sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6">{t("Add Clarification")}</Typography>
        <IconButton onClick={onClose} color="error">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          {t("You’re entering clarification for:")}{" "}
          <strong>{fieldLabel}</strong>
        </Typography>
        <TextField
          autoComplete="off"
          fullWidth
          multiline
          autoFocus
          label={t("Clarification Message")}
          value={value}
          onChange={handleChange}
          error={!!error}
          helperText={error}
        />
      </DialogContent>
      <DialogActions>
        {value && (
          <Button onClick={handleClear} color="warning">
            {t("Clear")}
          </Button>
        )}

        <Button variant="contained" onClick={handleSubmit}>
          {t("save")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ClarificationDialog;
