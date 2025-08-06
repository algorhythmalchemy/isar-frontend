import React, { useState } from "react";

import Button from "@mui/material/Button";
import Box from "@mui/system/Box";

import { useTranslation } from "react-i18next";

import useNotifier from "@/components/NotifierProvider/useNotifier";

import { submitPaymentForISARAFC } from "./ISARAffiliateCollege/ISARAffiliateAPIServices";
import { submitPaymentForISARATC } from "./ISARAutonomousCollege/ISARAutonomousAPIServices";
import { submitPaymentForISARU } from "./ISARUniversity/ISARUniversityAPIServices";

function PaymentForISAR({ disabledForThePayment, type }) {
  const { t } = useTranslation();
  const { notify } = useNotifier();
  const [loader, setLoader] = useState(false);

  const paymentForCourse = async () => {
    setLoader(true);
    let data = {
      // messageType: '0100',
      // serviceId: 'IIQA001',
      // orderId: '',
      // userId: '006a9c32-1ee4-4f47-9f54-d58885505d7d',
      // transactionAmount: '1000.00',
      // additionalField1: '',
      // additionalField2: '',
      // additionalField3: '',
      // additionalField5: '',
    };

    try {
      let response;

      switch (type) {
        case "autonomous":
          response = await submitPaymentForISARATC();
          break;
        case "affiliate":
          response = await submitPaymentForISARAFC();
          break;
        case "university":
          response = await submitPaymentForISARU();
          break;
        default:
          // throw new Error("Invalid type for payment");
          response = await submitPaymentForISARU();
      }

      if (response) {
        notify({
          message: `You are now being redirected to the payment page...`,
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        const form = document.createElement("form");
        form.method = "post";
        form.action = `https://pilot.surepay.ndml.in/SurePayPayment/sp/processRequest`;
        const key = Object.keys(response?.data)[0];
        const payload = response?.data?.[key];

        form.appendChild(
          Object.assign(document.createElement("input"), {
            type: "hidden",
            name: "checksum",
            id: "checksum",
            value: key,
          })
        );

        Object.entries(payload).forEach(([key, value]) => {
          console.log(key, value);
          const input = document.createElement("input");
          input.type = "text";
          input.name = key;
          input.id = key;
          input.value = value;
          input.setAttribute("value", value);
          form.appendChild(input);
        });

        console.log(form.outerHTML);

        document.body.appendChild(form);
        form.submit();
      }
    } catch (error) {
      notify({
        message: ` ${
          error?.response.data?.message ||
          error?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } finally {
      setLoader(false);
    }
  };

  return (
    <Box display={"flex"} justifyContent={"center"} alignItems={"center"}>
      <Button
        onClick={() => paymentForCourse()}
        variant="contained"
        color="primary"
        disabled={disabledForThePayment || loader}
        loading={loader}
        // fullWidth
        sx={{ marginTop: 2 }}
      >
        {t("Make Payment")}
      </Button>
    </Box>
  );
}
export default PaymentForISAR;
