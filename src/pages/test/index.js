import React from "react";
import { Box, Typography } from "@mui/material";
import Head from "next/head";
import CustomNote from "@/components/GlobalNotesCard/CustomNote";
import {
  SAMPLE_SURVEY_FILE_ALUMNI_XLS,
  SAMPLE_SURVEY_FILE_ALUMNI_XLSX,
  SAMPLE_SURVEY_FILE_STUDENT_XLS,
  SAMPLE_SURVEY_FILE_STUDENT_XLSX,
} from "@/lib/apiConstant";
import { useTranslation } from "react-i18next";

export default function Test() {
  const { t } = useTranslation();

  const noteItems1 = [
    t(
      "The ISAR has to be filled in an online format available on the NAAC portal."
    ),
    t(
      "The QAF given below presents the Metrics for all the eleven Attributes."
    ),
    <>
      {t(
        "For the Metrics wherever formula is given, it must be noted that these are given merely to inform the HEIs about the manner in which data submitted will be used."
      )}{" "}
      <Typography component="span" fontStyle="italic" display="inline">
        {t(
          "The actual online format seeks only data in specified manner which will be processed digitally."
        )}
      </Typography>
    </>,
    t("Metric wise score is also given."),
  ];

  const noteItems2 = [
    t("Please use only .xls OR .xlsx format for uploading."),
    t("Please Upload Maximum 500 entries per one Excel File."),
    t("Please Ensure that Excel File contain only 1 Sheet."),
    t("Sample images of Excel File: Correct ✅ Wrong ❌"),
    t("All fields are Mandatory"),
    t('"Email ID" and "Enrollment ID" must be unique'),
    t("Do not use formulas in excel sheet."),
    t("Do not use single quotes or special characters in excel sheet."),
    t("Please enter Year of joining in yyyy format."),
  ];

  const noteItems3 = [
    <>
      <strong>{t("Payment Details:")}</strong>{" "}
      {t(
        "All payments will be processed through a secure payment gateway. You must provide accurate and complete payment information to complete the transaction."
      )}
    </>,
    <>
      <strong>{t("Transaction Security:")}</strong>{" "}
      {t(
        "Your payment details are encrypted using industry-standard security protocols to ensure safe and secure processing."
      )}
    </>,
    <>
      <strong>{t("Pricing and Currency:")}</strong>{" "}
      {t(
        "Prices are subject to change without notice. All amounts are quoted in Rupees unless otherwise specified. Taxes and additional fees may apply depending on your location."
      )}
    </>,
    <>
      <strong>{t("Order Confirmation:")}</strong>{" "}
      {t(
        "Upon successful payment, you will receive an order confirmation via email. Please ensure that your email address is correct at the time of checkout."
      )}
    </>,
    <>
      <strong>{t("Eligibility:")}</strong>{" "}
      {t(
        "You confirm that you are authorized to make the payment and that the payment method you are using is valid and legal for use."
      )}
    </>,
    <>
      <strong>{t("Changes to Terms:")}</strong>{" "}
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

  const handleDownloadSample = (filePath, fileName) => {
    const link = document.createElement("a");
    link.href = filePath;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const buttonGroupOptions = {
    isButtonGroup: true,
    downloadData: [
      {
        label: "Student File Downloads",
        files: [
          {
            label: "(.xlsx)",
            path: SAMPLE_SURVEY_FILE_STUDENT_XLSX,
            name: "studentfile.xlsx",
          },
          {
            label: "(.xls)",
            path: SAMPLE_SURVEY_FILE_STUDENT_XLS,
            name: "studentfile.xlsx",
          },
        ],
      },
      {
        label: "Alumni File Downloads",
        files: [
          {
            label: "(.xlsx)",
            path: SAMPLE_SURVEY_FILE_ALUMNI_XLSX,
            name: "alumnifile.xlsx",
          },
          {
            label: "(.xls)",
            path: SAMPLE_SURVEY_FILE_ALUMNI_XLS,
            name: "alumnifile.xlsx",
          },
        ],
      },
    ],
    onDownloadClick: handleDownloadSample,
  };

  return (
    <Box>
      <Head>
        <title>Test | NAAC</title>
        <meta name="description" content="NAAC Test" />
        <meta property="og:title" content="Test" />
        <meta property="og:description" content="NAAC Test" />
      </Head>
      <Typography>This is test Page</Typography>
      {/* Code Here */}

      {/* Normal Note */}
      <CustomNote
        noteHeading={"Executive Summary"}
        noteTitle={"Executive Summary"}
        noteItems={noteItems1}
      />

      {/* Note with ButtonGroup - student survey */}
      <CustomNote
        noteHeading={"Student details for satisfaction survey"}
        noteTitle={"Instructions"}
        noteItems={noteItems2}
        buttonGroupOptions={buttonGroupOptions}
      />

      {/* Note with no button - Terms and Condition */}
      <CustomNote
        noteHeading={"Terms and Conditions"}
        noteTitle={"Important Notes"}
        noteItems={noteItems3}
      />
    </Box>
  );
}
