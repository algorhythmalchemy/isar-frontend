import React, { useState } from "react";

import Box from "@mui/system/Box";
import Checkbox from "@mui/material/Checkbox";
import Container from "@mui/material/Container";
import FormControlLabel from "@mui/material/FormControlLabel";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";

import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";

import PaymentForISAR from "../PaymentForISAR";

const noteItems = [
  <>
    <strong>Payment Details:</strong> All payments will be processed through a
    secure payment gateway. You must provide accurate and complete payment
    information to complete the transaction.
  </>,
  <>
    <strong>Transaction Security:</strong> Your payment details are encrypted
    using industry-standard security protocols to ensure safe and secure
    processing.
  </>,
  <>
    <strong>Pricing and Currency:</strong> Prices are subject to change without
    notice. All amounts are quoted in Rupees unless otherwise specified. Taxes
    and additional fees may apply depending on your location.
  </>,
  <>
    <strong>Order Confirmation:</strong> Upon successful payment, you will
    receive an order confirmation via email. Please ensure that your email
    address is correct at the time of checkout.
  </>,
  <>
    <strong>Eligibility:</strong> You confirm that you are authorized to make
    the payment and that the payment method you are using is valid and legal for
    use.
  </>,
  <>
    <strong>Changes to Terms:</strong> We reserve the right to update or modify
    these terms at any time. You will be notified of any significant changes
    prior to the completion of your payment.
  </>,
  <>
    By clicking <strong>“Checkbox”</strong>, you indicate that you have read,
    understood, and agree to these terms and conditions.
  </>,
];

const ISARPayment = () => {
  const { t } = useTranslation();
  const [checked, setChecked] = useState(false);

  const router = useRouter();
  const { attributeType } = router?.query;

  const handleCheckboxChange = (event) => {
    setChecked(event.target.checked);
  };

  return (
    <Container maxWidth="lg" sx={{ padding: 4 }}>
      <Box sx={{ backgroundColor: "#f5f8fc", p: 2 }}>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          {t("Terms and Conditions")}
        </Typography>
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          {t("Important Notes")}
        </Typography>
        <Paper
          variant="outlined"
          sx={{ p: 2, backgroundColor: "#fff", borderRadius: 2 }}
        >
          <List sx={{ pl: 1 }}>
            {noteItems.map((item, index) => (
              <ListItem
                key={index}
                alignItems="center"
                disableGutters
                sx={{ padding: 0, marginBottom: 0 }}
              >
                <ListItemIcon sx={{ minWidth: "20px" }}>
                  <FiberManualRecordIcon sx={{ fontSize: 8, color: "red" }} />
                </ListItemIcon>
                <ListItemText primary={t(item)} />
              </ListItem>
            ))}
          </List>
        </Paper>
      </Box>
      <Box>
        <FormControlLabel
          control={
            <Checkbox
              name="terms"
              color="primary"
              checked={checked}
              onChange={handleCheckboxChange}
            />
          }
          label={
            <Typography variant="body2">
              {t("I agree to the terms and conditions of the ISAR program.")}
            </Typography>
          }
        />
        <PaymentForISAR disabledForThePayment={!checked} type={attributeType} />
      </Box>
    </Container>
  );
};

export default ISARPayment;
