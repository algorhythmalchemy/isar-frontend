import React, { useState } from "react";

import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

import { useTranslation } from "react-i18next";

import useNotifier from "@/components/NotifierProvider/useNotifier";

import { submitPaymentForISAR } from "../ISARAPIServices";

import { GATEWAY_URL } from "@/lib/apiConstant";

const PaymentForISAR = ({ disabledForThePayment }) => {
  const { t } = useTranslation();
  const { notify } = useNotifier();
  const [loader, setLoader] = useState(false);

  const extractErrorMessage = (msg) => {
    if (!msg) return "Something went wrong";
    const jsonMatch = msg.match(/\[({.*})\]/);
    if (jsonMatch && jsonMatch[1]) {
      try {
        const parsed = JSON.parse(jsonMatch[1]);
        return parsed.message || msg;
      } catch {
        return msg;
      }
    }
    return msg;
  };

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
      const response = await submitPaymentForISAR();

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
        form.action = GATEWAY_URL;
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
          // console.log(key, value);
          const input = document.createElement("input");
          input.type = "text";
          input.name = key;
          input.id = key;
          input.value = value;
          input.setAttribute("value", value);
          form.appendChild(input);
        });

        // console.log(form.outerHTML);

        document.body.appendChild(form);
        form.submit();
      }
    } catch (error) {
      const rawMessage =
        error?.response?.data?.message ||
        error?.message ||
        "An unexpected server error occurred.";
      const finalMessage = extractErrorMessage(rawMessage);
      notify({
        message: finalMessage,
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
};

export default PaymentForISAR;
