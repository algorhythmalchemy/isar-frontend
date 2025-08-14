import React, { useState } from "react";

import Box from "@mui/material/Box";
import Checkbox from "@mui/material/Checkbox";
import Container from "@mui/material/Container";
import FormControlLabel from "@mui/material/FormControlLabel";
import Typography from "@mui/material/Typography";

import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";

import GlobalNotesCard from "@/components/GlobalNotesCard";

import PaymentForISAR from "../PaymentForISAR";

const ISARPayment = () => {
  const { t } = useTranslation();
  const [checked, setChecked] = useState(false);

  const router = useRouter();
  const { attributeType } = router?.query;

  const handleCheckboxChange = (event) => {
    setChecked(event.target.checked);
  };

  const noteItems = [
    <>
      <strong>{t("Payment Details")}:</strong>{" "}
      {t(
        "All payments will be processed through a secure payment gateway. You must provide accurate and complete payment information to complete the transaction."
      )}
    </>,
    <>
      <strong>{t("Transaction Security")}:</strong>{" "}
      {t(
        "Your payment details are encrypted using industry-standard security protocols to ensure safe and secure processing."
      )}
    </>,
    <>
      <strong>{t("Pricing and Currency")}:</strong>{" "}
      {t(
        "Prices are subject to change without notice. All amounts are quoted in Rupees unless otherwise specified. Taxes and additional fees may apply depending on your location."
      )}
    </>,
    <>
      <strong>{t("Order Confirmation")}:</strong>{" "}
      {t(
        "Upon successful payment, you will receive an order confirmation via email. Please ensure that your email address is correct at the time of checkout."
      )}
    </>,
    <>
      <strong>{t("Eligibility")}:</strong>{" "}
      {t(
        "You confirm that you are authorized to make the payment and that the payment method you are using is valid and legal for use."
      )}
    </>,
    <>
      <strong>{t("Changes to Terms")}:</strong>{" "}
      {t(
        "We reserve the right to update or modify these terms at any time. You will be notified of any significant changes prior to the completion of your payment."
      )}
    </>,
    <>
      {t("By clicking")} <strong>{t("“Checkbox”")}</strong>{" "}
      {t(
        "you indicate that you have read, understood, and agree to these terms and conditions."
      )}
    </>,
  ];

  return (
    <Container maxWidth="lg" sx={{ padding: 2 }}>
      <GlobalNotesCard
        noteHeading={t("Terms and Conditions")}
        noteTitle={t("Important Notes")}
        noteItems={noteItems}
      />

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
