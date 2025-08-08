import React, { useEffect, useState } from "react";
import FeildShower from "../FeildShower";
import { useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import MuiFileUploadComponent from "@/components/FileUpload/MuiFileUploadComponent";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import {
  clarificationMessageStyle,
  textAreaStyle,
  textField,
} from "../TextFieldStyle";
import { getIn, useFormik } from "formik";
import { fallbackSchema } from "./validationSchemas";
import * as Yup from "yup";

import Button from "@mui/material/Button";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import {
  submitCollegeStep4,
  submitStep4Status,
  UpdateNewFile,
  UploadFile,
} from "@/lib/axiosApiServices";
import { useAuth } from "@/context/AuthContext";
import { MEDIA_VIEW_URL } from "@/lib/apiConstant";
import FormControl from "@mui/material/FormControl";
import { useRouter } from "next/router";
import CommonMessageBox from "../CommonMessageBox";
import { hasClarificationMessage } from "@/utils/constant";
import { useTranslation } from "react-i18next";

export default function DeclarationPayment({
  previewData,
  clarificationId,
  requireToUpadte,
  onUpdate,
  setExpandedIndex,
  summaryData,
  status,
  setUIsUpadte,
}) {
  const theme = useTheme();
  const { t } = useTranslation();
  const [fileUplodItems, setFileUplodItems] = useState({});
  const [gstNumber, setgstNumber] = useState({});
  const { notify } = useNotifier();
  const { userInfo } = useAuth();
  const userRegId = userInfo?.family_name;
  const router = useRouter();
  const institutionId = userInfo?.instituteId;

  useEffect(() => {
    if (requireToUpadte && Object?.keys(requireToUpadte).length > 0) {
      setFileUplodItems(requireToUpadte?.affidavitDocument);
      formik.setFieldValue(
        "affidavitUgcOthrClarificationResponse",
        requireToUpadte?.affidavitDocument?.clarificationResponse
      );
      setgstNumber(requireToUpadte?.gstNumber);
      formik.setFieldValue(
        "gstNumberClarificationResponse",
        requireToUpadte?.gstNumber?.clarificationResponse
      );
    }
  }, [requireToUpadte]);

  useEffect(() => {
    if (!router.isReady) return;

    const attemptScroll = () => {
      const rawHash = window.location.hash;
      if (!rawHash) return;

      const hash = rawHash.substring(1); // remove #

      const match = summaryData.find((item) => item?.fieldId == hash);
      if (match) {
        setExpandedIndex(3);
      }

      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    };

    attemptScroll();
  }, [router.isReady, router.asPath]);

  const dynamicSchema = Yup.object({
    affidavitUgcOthrClarificationResponse: Yup.string().when([], {
      is: () => fileUplodItems.isClarificationRequired,
      then: () =>
        Yup.string()
          .min(5, t("Clarification response must be at least 5 characters"))
          .max(500, t("Clarification response cannot exceed 500 characters"))
          .required(t("Clarification response is required")),
      otherwise: () => Yup.string().notRequired(),
    }),

    gstNumberClarificationResponse: Yup.string().when([], {
      is: () => gstNumber.isClarificationRequired,
      then: () =>
        Yup.string()
          .min(5, t("Clarification response must be at least 5 characters"))
          .max(500, t("Clarification response cannot exceed 500 characters"))
          .required(t("Clarification response is required")),
      otherwise: () => Yup.string().notRequired(),
    }),
    affidavitUgcOthrFileId: Yup.string()
      .nullable() // Allows the initial value to be null without causing an error
      .required(t("File is required")),
    gstNumber: Yup.string()
      .trim()
      .matches(
        /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
        t("Invalid GST number format")
      )
      .nullable()
      .notRequired()
      .test(
        t("gst-optional-valid"),
        t("Invalid GST number format"),
        (value) =>
          !value ||
          value.length === 0 ||
          /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(
            value
          )
      ),
  });

  const requiredFields = ["affidavitUgcOthr", "gstNumber"];

  const formik = useFormik({
    initialValues: {
      affidavitUgcOthr: "",
      affidavitUgcOthrClarificationResponse: "",
      affidavitUgcOthrFileSize: 2,
      affidavitUgcOthrFileType: ".pdf",
      affidavitUgcOthrFileId: null,
      affidavitUgcOthrFileUrl: null,
      gstNumber: "",
      gstNumberClarificationResponse: "",
    },
    validateOnBlur: true,
    validateOnChange: true,
    validationSchema: dynamicSchema,
    onSubmit: (values) => {
      const declarationAndPayment = {
        affidavitDocument: {
          fileId: formik.values.affidavitUgcOthrFileId,
          purpose: "affidavitDocument",
        },
        gstNumber: formik.values.gstNumber || "",
      };
      saveDeclationPaymentData(declarationAndPayment);
    },
  });

  const {
    values,
    touched,
    errors,
    handleChange,
    handleBlur,
    setFieldValue,
    setFieldTouched,
  } = formik;

  const requireSpan = () => {
    return <span style={{ color: `${theme.palette?.error.main}` }}>*</span>;
  };
  let total = requiredFields.length;
  let answered = requiredFields.reduce(
    (count, field) =>
      count + (values[field] !== null && values[field] !== "" ? 1 : 0),
    0
  );

  // file releted functions

  const handleFileSelect = (file, error, fieldName) => {
    if (error) {
      formik.setFieldError(fieldName, error);
      formik.setFieldValue(fieldName, null);
    } else if (file) {
      const isPdf =
        file.type === "application/pdf" &&
        file.name.toLowerCase().endsWith(".pdf");
      if (!isPdf) {
        formik.setFieldError(fieldName, t("Only PDF files are allowed"));
        formik.setFieldValue(fieldName, null);
      } else {
        formik.setFieldValue(fieldName, file);
      }
    }
  };

  const handleFileClear = (fieldName) => {
    formik.setFieldValue(`${fieldName}`, null);
    formik.setFieldValue(`${fieldName}FileId`, null);
    formik.setFieldValue(`${fieldName}FileUrl`, null);
  };

  const handleUploadSuccess = (response, fieldName) => {
    if (response?.data?.mediaId) {
      formik.setFieldValue(`${fieldName}FileId`, response?.data?.mediaId);
      formik.setFieldValue(
        `${fieldName}FileUrl`,
        MEDIA_VIEW_URL + response?.data?.previewUrl
      );
    }
    return;
  };

  const handleUpload = async (file, fieldName) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("mediaPurpose", "testing");
    const existingMediaId = formik.values?.[`${fieldName}FileId`];
    const UpdatedFormData = new FormData();
    if (existingMediaId) {
      UpdatedFormData.append("file", file);
      UpdatedFormData.append("mediaVersionId", existingMediaId);
    }
    try {
      const res = existingMediaId
        ? await UpdateNewFile(UpdatedFormData) // update existing file
        : await UploadFile(formData);
      // const res = await UploadFile(formData); // <- actual API call
      if (res?.status === 200 || res?.success) {
        return res;
      } else {
        return {
          success: false,
          error: res?.message || t("Unexpected server error"),
        };
      }
    } catch (error) {
      console.error(t("Upload error"), error);

      showSnackbar(
        error?.response?.data?.message ||
          (error?.response?.status === 401
            ? t("Unauthorized. Please log in again.")
            : error?.message || t("File upload failed.")),
        t("error")
      );

      return {
        success: false,
      };
    }
  };

  const UpdateMeassageResponse = async () => {
    const payload = {
      affidavitDocument: {
        clarificationMessage: fileUplodItems?.clarificationMessage,
        isClarificationRequired: fileUplodItems?.isClarificationRequired,
        clarificationResponse:
          formik.values.affidavitUgcOthrClarificationResponse,
      },
      gstNumber: {
        clarificationMessage: gstNumber?.clarificationMessage,
        isClarificationRequired: gstNumber?.isClarificationRequired,
        clarificationResponse: formik.values.gstNumberClarificationResponse,
      },
    };

    try {
      if (clarificationId === undefined) {
        throw new Error(t("clarification ID is required"));
      }
      const data = await submitStep4Status(
        clarificationId,
        payload,
        userInfo?.instRole == "hei" ? "institution" : userInfo?.instRole,
        institutionId
      );
      onUpdate();
      setUIsUpadte("Declaration Payment is Update");

      notify({
        message: t(`Successfully Updated`),
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } catch (err) {
      notify({
        message: `${
          err?.response?.data?.message ||
          err?.message ||
          t("An unexpected server error occurred")
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "center",
        },
      });
    }
  };

  const saveDeclationPaymentData = async (payload) => {
    try {
      if (userRegId == undefined) {
        throw new Error(t("Institute ID is required"));
      }
      const saveDataStep4 = await submitCollegeStep4(userRegId, payload);
      UpdateMeassageResponse();

      notify({ message: saveDataStep4?.message, variant: "success" });
    } catch (err) {
      notify({
        message: `${
          err?.response?.data?.message ||
          err?.message ||
          t("An unexpected server error occurred")
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "center",
        },
      });
    }
  };

  useEffect(() => {
    if (previewData?.declarationAndPayment) {
      formik.setFieldValue("step3", previewData?.declarationAndPayment);

      formik.setFieldValue(
        "affidavitUgcOthrFileId",
        previewData?.declarationAndPayment?.affidavitDocument?.fileId || ""
      );
      formik.setFieldValue(
        "gstNumber",
        previewData?.declarationAndPayment?.gstNumber || ""
      );
    }
  }, [previewData]);

  return (
    <Box>
      {/* <FeildShower
        title="4. Declaration & Payment"
        answered={answered}
        total={total}
      /> */}
      <form onSubmit={formik.handleSubmit} noValidate>
        <Container sx={{ mt: 3 }}>
          <Grid container spacing={2}>
            <Grid size={12}>
              <Typography variant="h6">
                4.1{" "}
                {t(
                  "Upload_a_filled_and_signed_Affidavit_as_per_the_template_provided"
                )}{" "}
                {requireSpan()}{" "}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                display={"flex"}
                alignItems="center"
                justifyContent={"flex-start"}
              >
                <MuiFileUploadComponent
                  disabled={!fileUplodItems?.isClarificationRequired || status}
                  name={"affidavitUgcOthr"}
                  value={values?.affidavitUgcOthr}
                  onClear={() => {
                    handleFileClear(`affidavitUgcOthr`);
                  }}
                  acceptedFileTypes={values?.affidavitUgcOthrFileType}
                  onFileSelect={(file, error) =>
                    handleFileSelect(file, error, "affidavitUgcOthr")
                  }
                  onUpload={async (file) => {
                    const response = await handleUpload(
                      file,
                      "affidavitUgcOthr"
                    );
                    if (response?.success) {
                      handleUploadSuccess(response, "affidavitUgcOthr");
                      return response;
                    }
                  }}
                  maxFileSizeMB={values?.affidavitUgcOthrFileSize}
                  fullWidth
                  fError={
                    (formik.touched.affidavitUgcOthrFileId &&
                      formik.errors.affidavitUgcOthrFileId) ||
                    (formik.values?.affidavitUgcOthr &&
                      !formik.values?.affidavitUgcOthrFileId &&
                      `Click the upload icon to upload the PDF.`)
                  }
                  onBlur={formik.handleBlur}
                  title={"Choose a file"}
                  mediaId={values.affidavitUgcOthrFileId || ""}
                  formik={formik}
                />
              </Box>

              {fileUplodItems?.isClarificationRequired && !status ? (
                <>
                  {" "}
                  <Typography sx={clarificationMessageStyle}>
                    Clarification Requested:{" "}
                    {fileUplodItems?.clarificationMessage}
                  </Typography>
                  <FormControl
                    component="fieldset"
                    fullWidth
                    error={
                      touched.affidavitUgcOthrClarificationResponse &&
                      Boolean(errors.affidavitUgcOthrClarificationResponse)
                    }
                  >
                    <TextField
                      sx={textAreaStyle}
                      label="clarification message"
                      name="affidavitUgcOthrClarificationResponse"
                      multiline
                      rows={2} // You can adjust this number based on the desired height
                      value={
                        formik.values.affidavitUgcOthrClarificationResponse
                      }
                      onChange={(e) => {
                        formik.setFieldValue(
                          "affidavitUgcOthrClarificationResponse",
                          e.target.value
                        );
                      }}
                      error={
                        touched.affidavitUgcOthrClarificationResponse &&
                        Boolean(errors.affidavitUgcOthrClarificationResponse)
                      }
                      helperText={
                        touched.affidavitUgcOthrClarificationResponse &&
                        errors.affidavitUgcOthrClarificationResponse
                      }
                    />
                  </FormControl>
                </>
              ) : fileUplodItems?.isClarificationRequired && status ? (
                <CommonMessageBox
                  message={fileUplodItems?.clarificationMessage}
                  reply={getIn(
                    formik.values,
                    "affidavitUgcOthrClarificationResponse"
                  )}
                />
              ) : null}
            </Grid>

            <Grid size={12}>
              <Typography variant="h6">
                4.2 {t("GST_Number")} ({t("If_applicable")})
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                disabled={!gstNumber?.isClarificationRequired || status}
                autoComplete="off"
                fullWidth
                placeholder="Enter GST number"
                name="gstNumber"
                value={values.gstNumber}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.gstNumber && Boolean(errors.gstNumber)}
                helperText={touched.gstNumber && errors.gstNumber}
                size="medium"
                sx={textField}
              />
              {gstNumber?.isClarificationRequired && !status ? (
                <>
                  <Typography sx={clarificationMessageStyle}>
                    Clarification Requested: {gstNumber?.clarificationMessage}
                  </Typography>
                  <FormControl
                    component="fieldset"
                    fullWidth
                    error={
                      touched.gstNumberClarificationResponse &&
                      Boolean(errors.gstNumberClarificationResponse)
                    }
                  >
                    <TextField
                      sx={textAreaStyle}
                      label="clarification message"
                      name="gstNumberClarificationResponse"
                      multiline
                      rows={2} // You can adjust this number based on the desired height
                      value={formik.values.gstNumberClarificationResponse}
                      onChange={(e) => {
                        formik.setFieldValue(
                          "gstNumberClarificationResponse",
                          e.target.value
                        );
                      }}
                      error={
                        touched.gstNumberClarificationResponse &&
                        Boolean(errors.gstNumberClarificationResponse)
                      }
                      helperText={
                        touched.gstNumberClarificationResponse &&
                        errors.gstNumberClarificationResponse
                      }
                    />
                  </FormControl>
                </>
              ) : gstNumber?.isClarificationRequired && status ? (
                <CommonMessageBox
                  message={gstNumber?.clarificationMessage}
                  reply={getIn(formik.values, "gstNumberClarificationResponse")}
                />
              ) : null}
            </Grid>

            <Grid
              container
              justifyContent="center"
              sx={{ mt: 2 }}
              size={{ xs: 12 }}
              disabled={status}
            >
              <Grid item>
                <Button
                  variant="contained"
                  color="warning"
                  type="submit"
                  disabled={!hasClarificationMessage(summaryData) || status}
                >
                  {t("Update")}
                </Button>
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </form>
    </Box>
  );
}
