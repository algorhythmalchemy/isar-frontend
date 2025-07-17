import React, { useEffect, useState, useRef } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import { useTheme } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import HelpTooltip from "../HelpToolTip";
import { styeleTextDropdwon, textField } from "../../../styles/TextFieldStyle";
import MuiFileUploadComponent from "@/components/FileUpload/MuiFileUploadComponent";
import SelectDropdown from "@/components/SelectDropdown";
import InputAdornment from "@mui/material/InputAdornment";
import Divider from "@mui/material/Divider";
import FormControl from "@mui/material/FormControl";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import { DatePicker } from "@mui/x-date-pickers";
import FeildShower from "../FeildShower";
import {
  clarificationStep2University,
  fetchAllStates,
  fetchDistrictByStateId,
  getDisciplineUniversity,
  getEstablishUniFetchAll,
  getSpecialStatus,
  getUniversityGenderType,
  getUniversityManagementTypes,
} from "@/lib/axiosApiServices";

import {
  fallbackSchema,
  maxDate,
  maxYear,
  minYear,
} from "../validationSchemas";
import { useDispatch, useSelector } from "react-redux";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { useFormik } from "formik";
import ClarificationDialog from "@/components/Clarification/ClarificationDialog";

import ClarifiableField from "@/components/Clarification/ClarifiableField";
import { handleGeneralInfoUni, setBasicDetails } from "../formikHelpers";
import { setInstituteDetails } from "@/store/instituteSlice";
import { useAuth } from "@/context/AuthContext";
import Button from "@mui/material/Button";
import {
  buildClarificationData,
  useClarificationMapperForUniGeneralInfo,
} from "@/components/Clarification/clarificationMapperForUniGeneralInfo";
import { setLoader } from "@/store/uiHelperSlice";
import dayjs from "dayjs";
import { deepMerge } from "@/components/Clarification/clarificationConstants";

export default function GeneralInformation({
  previewData,
  clarificationData,
  handlePreClarificationAll,
  onUnsavedChanges,
  targetField,
}) {
  const { authenticated, userInfo } = useAuth();
  const theme = useTheme();
  const { notify } = useNotifier();
  const dispatch = useDispatch();
  const { clarificationId, viewOnly } = useSelector(
    (state) => state.irbaClarification.clarificationData
  );
  const [UniversityActoptions, setUniversityActOptions] = useState([]);
  const [sateOp, setSateOp] = useState([]);
  const [districtOp, setDistrictOp] = useState([]);
  const [specialStatus, setSpecialStatus] = useState([]);
  const [UniversityManagementoptions, setUniversityManagementoptions] =
    useState([]);
  const [genderTypeforUniversity, setGenderTypeforUniversity] = useState([]);
  const [programTypesforUniversity, setProgramTypesforUniversity] = useState(
    []
  );
  const [dropdownLoading, setDropdownLoading] = useState(false);
  const instituteDetails = useSelector(
    (state) => state.institute.instituteDetails
  );
  const [clarificationDialog, setClarificationDialog] = useState({
    open: false,
    fieldName: "",
    label: "",
    message: "",
  });
  const [payload, setPayload] = useState(null);

  const openClarificationDialog = (fieldName, label) => {
    const existing = formik.values.clarificationData?.[fieldName];
    setClarificationDialog({
      open: true,
      fieldName,
      label,
      message: existing?.clarificationMessage || "",
    });
  };

  const clarificationFieldPathMap = {
    // 2.1 - 2.5: Institution Details
    universityName: "institutionDetails.name",
    aisheCertificate: "institutionDetails.aisheCertificateDocument",
    addressLine1: "institutionDetails.addressLine1",
    addressLine2: "institutionDetails.addressLine2",
    state: "institutionDetails.state",
    district: "institutionDetails.district",
    city: "institutionDetails.townOrCity",
    pincode: "institutionDetails.pincode",
    location: "institutionDetails.locationType",
    website: "institutionDetails.websiteUrl",

    // 2.6: Communication Details (Head of Institution)
    instiHeadName: "communicationDetails.headOfInstitution",
    instiDesignation: "communicationDetails.headDesignation",
    instiAlternateMobile: "communicationDetails.alternateMobileNumber",
    instiAlternateEmail: "communicationDetails.alternateEmailId",

    // 2.7: Quality Assurance Details (IQAC)
    iqacName: "qualityAssuranceDetails.iqacDirectorName",
    iqacDesignation: "qualityAssuranceDetails.directorDesignation",
    iqacMobile: "qualityAssuranceDetails.primaryMobileNumber",
    iqacAlternateMobile: "qualityAssuranceDetails.alternateMobileNumber",
    iqacEmail: "qualityAssuranceDetails.officialEmailId",
    iqacAlternateEmail: "qualityAssuranceDetails.alternateEmailId",

    // 2.8 - 2.14: Classification & Type
    natureOfUniversityAct: "classification.natureByAct",
    specialStatus: "classification.specialStatus",
    natureByManagement: "classification.natureByManagement",
    genderSpecific: "classification.genderClassification",
    typeOfUniversity: "classification.type",
    specificType: "classification.discipline",

    // 2.12: Minority Status
    minorityStatusYes: "minorityStatus.minorityCertificateDocument",

    // 2.15: Student Enrollment
    maleStudents: "studentEnrollment.male",
    femaleStudents: "studentEnrollment.female",
    transgenderStudents: "studentEnrollment.transgender",
    totalStudents: "studentEnrollment.total",

    // 2.16: Previous Accreditation
    "previouslyAccreditedYes[].cycle":
      "previousAccreditation.accreditationRecords[].cycle",
    "previouslyAccreditedYes[].grade":
      "previousAccreditation.accreditationRecords[].grade",
    "previouslyAccreditedYes[].cgpa":
      "previousAccreditation.accreditationRecords[].cgpa",
    "previouslyAccreditedYes[].declarationDate":
      "previousAccreditation.accreditationRecords[].declarationDate",
  };

  const closeClarificationDialog = () =>
    setClarificationDialog((prev) => ({ ...prev, open: false }));

  const getClarificationPayload = useClarificationMapperForUniGeneralInfo(
    clarificationFieldPathMap
  );

  const saveClarificationMessage = async () => {
    const field = clarificationDialog.fieldName;
    const message = clarificationDialog.message;

    if (!field || !message?.trim()) return;

    const newClarificationData = {
      ...formik.values.clarificationData,
      [field]: {
        isClarificationRequired: true,
        clarificationMessage: message,
      },
    };
    await formik.setFieldValue("clarificationData", newClarificationData);
    const savePayload = getClarificationPayload(newClarificationData);
    setPayload(savePayload);
    // 3. Close dialog
    closeClarificationDialog();
  };

  const handleSubmit = async () => {
    dispatch(setLoader(true));
    const merged = deepMerge(clarificationData, payload);

    try {
      const res = await clarificationStep2University(merged, clarificationId);
      handlePreClarificationAll(clarificationId);
      notify({
        message: `${res?.message || "Success"}`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "center",
        },
      });
      setPayload(null);
    } catch (err) {
      notify({
        message: ` ${
          err?.response?.data?.message ||
          err?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "center",
        },
      });
    } finally {
      dispatch(setLoader(false));
    }
  };

  const requiredFields = [
    "universityName",
    "aisheCertificate",
    "addressLine1",
    "location",
    "website",
    "instiHeadName",
    "iqacName",
    "natureOfUniversityAct",
    "natureByManagement",
    "genderSpecific",
    "previouslyAccredited",
    "minorityStatus",
    "typeOfUniversity",
    "specificType",
    "totalStudents",
    "previouslyAccredited",
  ];

  const formik = useFormik({
    initialValues: {
      universityName: "",
      aisheId: "", // disabled field
      aisheCertificate: null,
      aisheCertificateFileSize: 2,
      aisheCertificateFileType: ".pdf",
      aisheCertificateFileId: null,
      aisheCertificateFileUrl: null,
      addressLine1: "",
      addressLine2: "",
      state: "",
      district: "",
      city: "",
      pincode: "",
      location: "",
      // 2.6
      instiHeadName: "",
      instiDesignation: "",
      instiRegisteredMobile: "", // disabled field
      instiAlternateMobile: "",
      instiRegisteredEmail: "", // disabled field
      instiAlternateEmail: "",

      iqacName: "",
      iqacDesignation: "",
      iqacMobile: "",
      iqacAlternateMobile: "",
      iqacEmail: "",
      iqacAlternateEmail: "",
      website: "",
      natureOfUniversityAct: "",
      specialStatus: "",
      natureByManagement: "",
      genderSpecific: "",

      minorityStatus: "",
      minorityStatusYes: null,
      minorityStatusFileSize: 2,
      minorityStatusYesFileId: null,
      minorityStatusYesFileUrl: null,

      typeOfUniversity: "",
      specificType: "",

      maleStudents: "",
      femaleStudents: "",
      transgenderStudents: "",
      totalStudents: "", // calculated

      previouslyAccredited: true,
      previouslyAccreditedYes: [],
    },
    validateOnBlur: true,
    validateOnChange: true,
    validationSchema: fallbackSchema,
    onSubmit: (values) => {},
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
    return <span style={{ color: `${theme.palette.error.main}` }}>*</span>;
  };
  let total = requiredFields.length;
  let answered = requiredFields.reduce(
    (count, field) =>
      count +
      (values[field] !== 0 && values[field] !== null && values[field] !== ""
        ? 1
        : 0),
    0
  );

  const handleChangeState = (e) => {
    const { name, value } = e.target;
    if (value) {
      setFieldValue("state", value);
      getDistrictOptions(value);
    }
  };

  useEffect(() => {
    if (
      values?.previouslyAccredited === "yes" &&
      values?.previouslyAccreditedYes.length === 0
    ) {
      setFieldValue("previouslyAccreditedYes", [
        {
          cycle: "",
          grade: "",
          cgpa: "",
          declarationDate: null,
        },
      ]);
    }

    if (formik.values?.previouslyAccredited === "no") {
      setFieldValue("previouslyAccreditedYes", []);
    }
  }, [formik.values?.previouslyAccredited]);

  // 2️⃣ Separated async function
  const fetchUniversityDropdowns = async () => {
    return Promise.all([
      getEstablishUniFetchAll(),
      getSpecialStatus(),
      getUniversityManagementTypes(),
      getUniversityGenderType(),
      getDisciplineUniversity(),
    ]);
  };

  useEffect(() => {
    setDropdownLoading(true);

    fetchUniversityDropdowns()
      .then(
        ([
          universityActRes,
          specialStatusRes,
          managementTypesRes,
          genderTypeRes,
          programTypesRes,
        ]) => {
          if (universityActRes && universityActRes?.data?.length > 0) {
            const newEsta = universityActRes?.data?.map((ele, idx) => {
              return {
                label: ele?.establishName,
                value: ele?.establishId,
              };
            });

            setUniversityActOptions(newEsta);
          }
          if (specialStatusRes && specialStatusRes?.data?.length > 0) {
            const newSpeSta = specialStatusRes?.data?.map((ele, idx) => {
              return {
                label: ele?.statusName,
                value: ele?.specialStatusId,
              };
            });

            setSpecialStatus(newSpeSta);
          }
          if (managementTypesRes && managementTypesRes?.data?.length > 0) {
            const newManTres = managementTypesRes?.data?.map((ele, idx) => {
              return {
                label: ele?.managementName,
                value: ele?.managementId,
              };
            });
            setUniversityManagementoptions(newManTres);
          }
          if (genderTypeRes && genderTypeRes?.data?.length > 0) {
            const newGenTyres = genderTypeRes?.data?.map((ele, idx) => {
              return {
                label: ele?.genderName,
                value: ele?.universityByGenderId,
              };
            });
            setGenderTypeforUniversity(newGenTyres);
          }
          if (programTypesRes && programTypesRes?.data?.length > 0) {
            const newDeciTyres = programTypesRes?.data?.map((ele, idx) => {
              return {
                label: ele?.disciplineName,
                value: ele?.disciplineId,
              };
            });
            setProgramTypesforUniversity(newDeciTyres);
          }
        }
      )
      .catch((err) => {
        notify({
          message: ` ${
            err.response.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        setDropdownLoading(false);
      });
  }, []);

  // Automatically calculate total
  useEffect(() => {
    const male = Number(values?.maleStudents) || 0;
    const female = Number(values?.femaleStudents) || 0;
    const trans = Number(values?.transgenderStudents) || 0;
    setFieldValue("totalStudents", male + female + trans);
  }, [
    values?.maleStudents,
    values?.femaleStudents,
    values?.transgenderStudents,
  ]);

  const getSateOptions = () => {
    fetchAllStates()
      .then((res) => {
        if (res?.data && res?.data?.length > 0) {
          const newData = res?.data?.map((ele) => {
            return {
              ...ele,
              label: ele?.stateName,
              value: ele?.stateId,
            };
          });
          setSateOp(newData);
        }
      })
      .catch((err) => {
        notify({
          message: ` ${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "center",
          },
        });
      })
      .finally(() => {});
  };
  const getDistrictOptions = (stateId) => {
    fetchDistrictByStateId(stateId)
      .then((res) => {
        if (res && res?.length > 0) {
          const newData = res?.map((ele) => {
            return {
              ...ele,
              label: ele?.districtName,
              value: ele?.districtId,
            };
          });
          setDistrictOp(newData);
        }
      })
      .catch((err) => {
        notify({
          message: ` ${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "center",
          },
        });
      })
      .finally(() => {});
  };

  useEffect(() => {
    getSateOptions();
  }, []);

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
        formik.setFieldError(fieldName, "Only PDF files are allowed");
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
        ? await UpdateNewFile(UpdatedFormData)
        : await UploadFile(formData);
      if (res?.status === 200 || res?.success) {
        return res;
      } else {
        return {
          success: false,
          error: res?.message || "Unexpected server error.",
        };
      }
    } catch (error) {
      return {
        success: false,
        error:
          error?.response?.status === 500
            ? "Server error (500). Please try again later."
            : error.message === "Network Error"
            ? "Network error. Check your internet connection."
            : "Something went wrong while uploading.",
      };
    }
  };
  const handlePreData = async () => {
    await handleGeneralInfoUni(
      formik,
      previewData.generalInformation,
      getDistrictOptions
    );
  };

  useEffect(() => {
    if (onUnsavedChanges) {
      // Inform the parent if there is a payload ready to be saved.
      onUnsavedChanges(payload !== null);
    }
  }, [payload, onUnsavedChanges]);

  useEffect(() => {
    if (previewData?.generalInformation) {
      setBasicDetails(formik, previewData?.basicDetails);
      handlePreData();
    }
  }, [previewData]);

  useEffect(() => {
    if (clarificationData) {
      const newClarificationData = buildClarificationData(
        clarificationData,
        clarificationFieldPathMap
      );

      formik.setFieldValue(`clarificationData`, newClarificationData);
    }
  }, [clarificationData]);

  const fieldRefs = useRef({});

  useEffect(() => {
    if (
      targetField &&
      targetField.sectionKey === "generalInformation" &&
      targetField.fieldId
    ) {
      let refKey;

      if (
        targetField.fieldIndex !== undefined &&
        targetField.fieldIndex !== null
      ) {
        refKey = `${targetField.fieldId}-${targetField.fieldIndex}`;
      } else {
        refKey = targetField.fieldId;
      }

      const targetElement = fieldRefs.current[refKey];

      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth", block: "center" });

        targetElement.style.transition = "background-color 0.5s ease-in-out";
        targetElement.style.backgroundColor = "#fff9c4"; // Light yellow
      } else {
        console.warn(`Could not find element with refKey: ${refKey}`);
      }
    }
  }, [targetField]); // Dependency array is correct

  return (
    <Box>
      <FeildShower
        title="2. General Details"
        answered={answered}
        total={total}
      />
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2} rowGap={3}>
          <Grid size={12}>
            <Typography variant="h6">
              2.1 Name of the University {requireSpan()}
              <HelpTooltip title="(This is the authorized name under which the institution is recognized and functioning)" />
            </Typography>
            <Box ref={(el) => (fieldRefs.current["name"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="universityName"
                fieldLabel="Enter Name of the University"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <TextField
                  disabled={clarificationId}
                  autoComplete="off"
                  // required
                  fullWidth
                  placeholder="Enter Name of the University"
                  name="universityName"
                  value={values?.universityName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={
                    touched.universityName && Boolean(errors.universityName)
                  }
                  helperText={touched.universityName && errors.universityName}
                  size="medium"
                  sx={textField}
                />
              </ClarifiableField>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="h6">2.2 AISHE ID</Typography>
            <Box ref={(el) => (fieldRefs.current["aisheId"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="aisheId"
                fieldLabel="AISHE ID"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <TextField
                  disabled={clarificationId}
                  autoComplete="off"
                  // required
                  fullWidth
                  value={values?.aisheId}
                  error={touched.aisheId && Boolean(errors.aisheId)}
                  helperText={touched.aisheId && errors.aisheId}
                  size="small"
                  sx={textField}
                />
              </ClarifiableField>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }} mt={4.5}>
            <Box
              ref={(el) => (fieldRefs.current["aisheCertificateDocument"] = el)}
            >
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="aisheCertificate"
                fieldLabel="Upload AISHE certificate"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <MuiFileUploadComponent
                  name={"aisheCertificate"}
                  value={values?.aisheCertificate}
                  onClear={() => {
                    handleFileClear(`aisheCertificate`);
                  }}
                  onFileSelect={async (file, error) => {
                    await handleFileSelect(file, error, "aisheCertificate");
                  }}
                  onUpload={async (file) => {
                    const response = await handleUpload(
                      file,
                      "aisheCertificate"
                    );
                    if (response?.success) {
                      handleUploadSuccess(response, "aisheCertificate");
                      await formik.setFieldValue(
                        "aisheCertificateFileId",
                        response?.data?.mediaId || ""
                      );
                      return response;
                    }
                  }}
                  acceptedFileTypes=".pdf"
                  maxFileSizeMB={values?.aisheCertificateFileSize}
                  fullWidth
                  fError={
                    (formik.values?.aisheCertificate &&
                      !formik.values?.aisheCertificateFileId &&
                      `Click the upload icon to upload the PDF.`) ||
                    errors?.aisheCertificateFileId ||
                    errors?.aisheCertificate
                  }
                  onBlur={formik.handleBlur}
                  placeholder={"Upload AISHE certificate"}
                  // required
                  mediaId={values?.aisheCertificateFileId || ""}
                  formik={formik}
                  disabled={clarificationId}
                />
              </ClarifiableField>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6">2.3 Address Line 1</Typography>
            <Box ref={(el) => (fieldRefs.current["addressLine1"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="addressLine1"
                fieldLabel="Address Line 1"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <TextField
                  disabled={clarificationId}
                  autoComplete="off"
                  // required
                  fullWidth
                  placeholder="Enter Address Line 1"
                  name="addressLine1"
                  value={values?.addressLine1}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.addressLine1 && Boolean(errors.addressLine1)}
                  helperText={touched.addressLine1 && errors.addressLine1}
                  sx={textField}
                />
              </ClarifiableField>
            </Box>
          </Grid>

          {/* Address Line 2 */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6">
              Address Line 2 <span style={{ color: "grey" }}>(optional)</span>
            </Typography>
            <Box ref={(el) => (fieldRefs.current["addressLine2"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="addressLine2"
                fieldLabel="Address Line 2"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <TextField
                  disabled={clarificationId}
                  autoComplete="off"
                  fullWidth
                  placeholder="Enter Address Line 2"
                  name="addressLine2"
                  value={values?.addressLine2}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.addressLine2 && Boolean(errors.addressLine2)}
                  helperText={touched.addressLine2 && errors.addressLine2}
                  sx={textField}
                />
              </ClarifiableField>
            </Box>
          </Grid>

          {/* State/UT */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="h6">State/UT</Typography>
            <Box ref={(el) => (fieldRefs.current["state"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="state"
                fieldLabel="State/UT"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <SelectDropdown
                  disabled={clarificationId}
                  // required
                  fullWidth
                  label={`${!values?.state ? "Select" : ""}`}
                  name="state"
                  value={values?.state}
                  onChange={handleChangeState}
                  onBlur={handleBlur}
                  error={touched.state && Boolean(errors.state)}
                  helperText={touched.state && errors.state}
                  options={sateOp}
                  sx={styeleTextDropdwon}
                />
              </ClarifiableField>
            </Box>
          </Grid>

          {/* District */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="h6">District</Typography>
            <Box ref={(el) => (fieldRefs.current["district"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="district"
                fieldLabel="District"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <SelectDropdown
                  disabled={clarificationId}
                  // required
                  fullWidth
                  label={`${!values?.district ? "Select" : ""}`}
                  name="district"
                  value={values?.district}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.district && Boolean(errors.district)}
                  helperText={touched.district && errors.district}
                  options={districtOp}
                  sx={styeleTextDropdwon}
                />
              </ClarifiableField>
            </Box>
          </Grid>

          {/* Town/City */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="h6">Town/City</Typography>
            <Box ref={(el) => (fieldRefs.current["townOrCity"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="city"
                fieldLabel="Enter Town/City Name"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <TextField
                  disabled={clarificationId}
                  autoComplete="off"
                  // required
                  fullWidth
                  name="city"
                  value={values?.city}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.city && Boolean(errors.city)}
                  helperText={touched.city && errors.city}
                  placeholder="Enter Town/City Name"
                  sx={textField}
                />
              </ClarifiableField>
            </Box>
          </Grid>

          {/* Pincode */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="h6">Pincode</Typography>
            <Box ref={(el) => (fieldRefs.current["pincode"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="pincode"
                fieldLabel="Enter Pincode"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <TextField
                  disabled={clarificationId}
                  autoComplete="off"
                  fullWidth
                  name="pincode"
                  value={values.pincode}
                  onChange={(e) => {
                    const digits = e.target.value
                      .replace(/\D/g, "")
                      .slice(0, 6);
                    formik.setFieldValue("pincode", digits);
                  }}
                  onBlur={handleBlur}
                  error={touched.pincode && Boolean(errors.pincode)}
                  helperText={touched.pincode && errors.pincode}
                  placeholder="Enter Pincode"
                  sx={textField}
                  slotProps={{
                    input: {
                      maxLength: 6,
                      inputMode: "numeric",
                      pattern: "[0-9]*",
                    },
                  }}
                />
              </ClarifiableField>
            </Box>
          </Grid>
          <Grid size={12}>
            <Box ref={(el) => (fieldRefs.current["locationType"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="location"
                fieldLabel="Enter location"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <FormControl>
                  <Typography variant="h6">
                    2.4 Location (Type) {requireSpan()}
                  </Typography>
                  <RadioGroup
                    disabled={clarificationId}
                    row
                    name="location"
                    value={values?.location}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    sx={{ mt: 1, color: "grey" }}
                  >
                    {["Urban", "Semi-Urban", "Rural", "Tribal"].map((loc) => (
                      <FormControlLabel
                        disabled={clarificationId}
                        key={loc}
                        value={loc}
                        control={<Radio sx={{ color: "grey" }} />}
                        label={loc}
                      />
                    ))}
                  </RadioGroup>
                  {touched.location && errors.location && (
                    <Typography color="error" variant="caption">
                      {errors.location}
                    </Typography>
                  )}
                </FormControl>
              </ClarifiableField>
            </Box>
          </Grid>
          {/* Website URL */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="h6">
              2.5 Website URL {requireSpan()}
            </Typography>
            <Box ref={(el) => (fieldRefs.current["websiteUrl"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="website"
                fieldLabel="e.g https://example.com | http://example.com | www.example.com |example.com"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <TextField
                  disabled={clarificationId}
                  autoComplete="off"
                  fullWidth
                  placeholder="e.g https://example.com | http://example.com | www.example.com |example.com"
                  name="website"
                  value={values?.website}
                  onChange={handleChange}
                  onBlur={formik.handleBlur}
                  error={touched.website && Boolean(errors.website)}
                  helperText={touched.website && errors.website}
                  sx={textField}
                />
              </ClarifiableField>
            </Box>
          </Grid>
          {/* Communication Details */}
          <Grid size={12}>
            <Box border={1} p={2} borderRadius={2}>
              <Grid container spacing={2} rowGap={4}>
                <Grid size={12}>
                  <Typography variant="h6">
                    2.6 Communication Details
                  </Typography>
                </Grid>
                {/* Head Name */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" mb={1}>
                    Name of the Head of the Institution
                  </Typography>
                  <Box
                    ref={(el) => (fieldRefs.current["headOfInstitution"] = el)}
                  >
                    <ClarifiableField
                      viewOnly={viewOnly}
                      fieldName="instiHeadName"
                      fieldLabel="Institution Head Name"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        autoComplete="off"
                        fullWidth
                        name="instiHeadName"
                        value={formik.values?.instiHeadName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={Boolean(
                          formik.touched.instiHeadName && errors.instiHeadName
                        )}
                        helperText={
                          formik.touched.instiHeadName && errors.instiHeadName
                        }
                        placeholder="Institution Head Name"
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>

                {/* Designation */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" mb={1}>
                    Designation
                  </Typography>
                  <Box
                    ref={(el) => (fieldRefs.current["headDesignation"] = el)}
                  >
                    <ClarifiableField
                      viewOnly={viewOnly}
                      fieldName="instiDesignation"
                      fieldLabel="Enter the Designation"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        autoComplete="off"
                        fullWidth
                        name="instiDesignation"
                        value={formik.values?.instiDesignation}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={Boolean(
                          touched.instiDesignation && errors.instiDesignation
                        )}
                        helperText={
                          formik.touched.instiDesignation &&
                          errors.instiDesignation
                        }
                        placeholder="Enter the Designation"
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>

                {/* Registered Mobile Number (with +91 and divider) */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" mb={1}>
                    Registered Mobile Number
                  </Typography>
                  <Box
                    ref={(el) =>
                      (fieldRefs.current["instiRegisteredMobile"] = el)
                    }
                  >
                    <ClarifiableField
                      viewOnly={viewOnly}
                      fieldName="instiRegisteredMobile"
                      fieldLabel=" Registered Mobile Number"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        fullWidth
                        name="instiRegisteredMobile"
                        autoComplete="off"
                        value={formik.values?.instiRegisteredMobile}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={Boolean(
                          touched.instiRegisteredMobile &&
                            errors.instiRegisteredMobile
                        )}
                        helperText={
                          touched.instiRegisteredMobile &&
                          errors.instiRegisteredMobile
                        }
                        sx={textField}
                        slotProps={{
                          maxLength: 10,
                          input: {
                            inputMode: "numeric",
                            startAdornment: (
                              <InputAdornment position="start">
                                <span
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    fontWeight: 500,
                                  }}
                                >
                                  +91
                                  <Divider
                                    orientation="vertical"
                                    flexItem
                                    sx={{
                                      mx: 1,
                                      height: 28,
                                      bgcolor: theme.palette.divider,
                                    }}
                                  />
                                </span>
                              </InputAdornment>
                            ),
                          },
                        }}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>

                {/* Alternate Mobile Number (with +91 and divider) */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" mb={1}>
                    Alternate Number (Optional)
                  </Typography>
                  <Box
                    ref={(el) =>
                      (fieldRefs.current["alternateMobileNumber"] = el)
                    }
                  >
                    <ClarifiableField
                      viewOnly={viewOnly}
                      fieldName="instiAlternateMobile"
                      fieldLabel="Alternate Number (Optional)"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        fullWidth
                        name="instiAlternateMobile"
                        autoComplete="off"
                        value={formik.values?.instiAlternateMobile}
                        onChange={(e) => {
                          const onlyNums = e.target.value.replace(/\D/g, ""); // remove non-digits
                          if (onlyNums.length <= 10) {
                            formik.setFieldValue(
                              "instiAlternateMobile",
                              onlyNums
                            );
                          }
                        }}
                        onBlur={formik.handleBlur}
                        error={Boolean(
                          touched.instiAlternateMobile &&
                            errors.instiAlternateMobile
                        )}
                        helperText={
                          touched.instiAlternateMobile &&
                          errors.instiAlternateMobile
                        }
                        placeholder="Enter alternate mobile Number"
                        sx={textField}
                        slotProps={{
                          maxLength: 10,
                          input: {
                            inputMode: "numeric",
                            pattern: "[0-9]*",
                            startAdornment: (
                              <InputAdornment position="start">
                                <span
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    fontWeight: 500,
                                  }}
                                >
                                  +91
                                  <Divider
                                    orientation="vertical"
                                    flexItem
                                    sx={{
                                      mx: 1,
                                      height: 28,
                                      bgcolor: theme.palette.divider,
                                    }}
                                  />
                                </span>
                              </InputAdornment>
                            ),
                          },
                        }}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>

                {/* Registered Email */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" mb={1}>
                    Registered Official e-mail
                  </Typography>
                  <Box
                    ref={(el) =>
                      (fieldRefs.current["instiRegisteredEmail"] = el)
                    }
                  >
                    <ClarifiableField
                      viewOnly={viewOnly}
                      fieldName="instiRegisteredEmail"
                      fieldLabel="Registered Official e-mail"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        fullWidth
                        name="instiRegisteredEmail"
                        autoComplete="off"
                        value={formik.values?.instiRegisteredEmail}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={Boolean(
                          touched.instiRegisteredEmail &&
                            errors.instiRegisteredEmail
                        )}
                        helperText={
                          touched.instiRegisteredEmail &&
                          errors.instiRegisteredEmail
                        }
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>

                {/* Alternate Email */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" mb={1}>
                    Alternate e-mail (Optional)
                  </Typography>
                  <Box
                    ref={(el) => (fieldRefs.current["alternateEmailId"] = el)}
                  >
                    <ClarifiableField
                      viewOnly={viewOnly}
                      fieldName="instiAlternateEmail"
                      fieldLabel=" Alternate e-mail (Optional)"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        fullWidth
                        name="instiAlternateEmail"
                        autoComplete="off"
                        value={formik.values?.instiAlternateEmail}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={Boolean(
                          touched.instiAlternateEmail &&
                            errors.instiAlternateEmail
                        )}
                        helperText={
                          touched.instiAlternateEmail &&
                          errors.instiAlternateEmail
                        }
                        placeholder="Enter alternate Email-id"
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </Grid>

          {/* 1. IAQC */}
          <Grid size={12}>
            <Box border={1} p={2} borderRadius={2}>
              <Grid container spacing={2} rowGap={4}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" gutterBottom>
                    2.7 Name of the IQAC Director {requireSpan()}
                  </Typography>
                  <Box
                    ref={(el) => (fieldRefs.current["iqacDirectorName"] = el)}
                  >
                    <ClarifiableField
                      viewOnly={viewOnly}
                      fieldName="iqacName"
                      fieldLabel="Name of the IQAC Director"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        autoComplete="off"
                        fullWidth
                        placeholder="Name of the IQAC Director"
                        name="iqacName"
                        value={formik.values?.iqacName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.iqacName &&
                          Boolean(formik.errors.iqacName)
                        }
                        helperText={formik.touched.iqacName && errors.iqacName}
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>

                {/* 2. Designation */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" gutterBottom>
                    Designation {requireSpan()}
                  </Typography>
                  <Box
                    ref={(el) =>
                      (fieldRefs.current["directorDesignation"] = el)
                    }
                  >
                    <ClarifiableField
                      viewOnly={viewOnly}
                      fieldName="iqacDesignation"
                      fieldLabel="Enter Designation"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        autoComplete="off"
                        fullWidth
                        placeholder="Enter Designation"
                        name="iqacDesignation"
                        value={formik.values?.iqacDesignation}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.iqacDesignation &&
                          Boolean(formik.errors.iqacDesignation)
                        }
                        helperText={
                          formik.touched.iqacDesignation &&
                          errors.iqacDesignation
                        }
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>

                {/* 3. Mobile Number */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" gutterBottom>
                    Mobile Number {requireSpan()}
                  </Typography>
                  <Box
                    ref={(el) =>
                      (fieldRefs.current["primaryMobileNumber"] = el)
                    }
                  >
                    <ClarifiableField
                      viewOnly={viewOnly}
                      fieldName="iqacMobile"
                      fieldLabel=" Mobile Number"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        autoComplete="off"
                        fullWidth
                        name="iqacMobile"
                        value={formik.values?.iqacMobile}
                        placeholder="Enter your Mobile number"
                        onChange={(e) => {
                          const onlyNums = e.target.value.replace(/\D/g, "");
                          if (onlyNums.length <= 10) {
                            formik.setFieldValue("iqacMobile", onlyNums);
                          }
                        }}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.iqacMobile &&
                          Boolean(formik.errors.iqacMobile)
                        }
                        helperText={
                          formik.touched.iqacMobile && errors.iqacMobile
                        }
                        slotProps={{
                          maxLength: 10,
                          input: {
                            inputMode: "numeric",
                            pattern: "[0-9]*",
                            startAdornment: (
                              <InputAdornment position="start">
                                <span
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    fontWeight: 500,
                                  }}
                                >
                                  +91
                                  <Divider
                                    orientation="vertical"
                                    flexItem
                                    sx={{
                                      mx: 1,
                                      height: 28,
                                      bgcolor: theme.palette.divider,
                                    }}
                                  />
                                </span>
                              </InputAdornment>
                            ),
                          },
                        }}
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>

                {/* 4. Alternate Mobile */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" gutterBottom>
                    Alternate Number
                  </Typography>
                  <Box
                    ref={(el) =>
                      (fieldRefs.current["alternateMobileNumber"] = el)
                    }
                  >
                    <ClarifiableField
                      viewOnly={viewOnly}
                      fieldName="iqacAlternateMobile"
                      fieldLabel="Alternate Number"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        autoComplete="off"
                        fullWidth
                        placeholder="Enter your mobile number"
                        name="iqacAlternateMobile"
                        value={formik.values?.iqacAlternateMobile}
                        onChange={(e) => {
                          const onlyNums = e.target.value.replace(/\D/g, "");
                          if (onlyNums.length <= 10) {
                            formik.setFieldValue(
                              "iqacAlternateMobile",
                              onlyNums
                            );
                          }
                        }}
                        onBlur={formik.handleBlur}
                        error={
                          touched.iqacAlternateMobile &&
                          Boolean(formik.errors.iqacAlternateMobile)
                        }
                        helperText={
                          touched.iqacAlternateMobile &&
                          errors.iqacAlternateMobile
                        }
                        slotProps={{
                          maxLength: 10,
                          input: {
                            inputMode: "numeric",
                            pattern: "[0-9]*",
                            startAdornment: (
                              <InputAdornment position="start">
                                <span
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    fontWeight: 500,
                                  }}
                                >
                                  +91
                                  <Divider
                                    orientation="vertical"
                                    flexItem
                                    sx={{
                                      mx: 1,
                                      height: 28,
                                      bgcolor: theme.palette.divider,
                                    }}
                                  />
                                </span>
                              </InputAdornment>
                            ),
                          },
                        }}
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>

                {/* 5. Official Email */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" gutterBottom>
                    Official e-mail {requireSpan()}
                  </Typography>
                  <Box
                    ref={(el) => (fieldRefs.current["officialEmailId"] = el)}
                  >
                    <ClarifiableField
                      viewOnly={viewOnly}
                      fieldName="iqacEmail"
                      fieldLabel="Official e-mail"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        autoComplete="off"
                        fullWidth
                        placeholder="Enter Email-id"
                        name="iqacEmail"
                        value={formik.values?.iqacEmail}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.iqacEmail &&
                          Boolean(formik.errors.iqacEmail)
                        }
                        helperText={
                          formik.touched.iqacEmail && errors.iqacEmail
                        }
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>

                {/* 6. Alternate Email */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" gutterBottom>
                    Alternate e-mail
                  </Typography>
                  <Box
                    ref={(el) => (fieldRefs.current["alternateEmailId"] = el)}
                  >
                    <ClarifiableField
                      viewOnly={viewOnly}
                      fieldName="iqacAlternateEmail"
                      fieldLabel=" Alternate e-mail"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        autoComplete="off"
                        fullWidth
                        placeholder="Enter Email-id"
                        name="iqacAlternateEmail"
                        value={formik.values?.iqacAlternateEmail}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          touched.iqacAlternateEmail &&
                          Boolean(formik.errors.iqacAlternateEmail)
                        }
                        helperText={
                          touched.iqacAlternateEmail &&
                          errors.iqacAlternateEmail
                        }
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6">
              2.8 Nature of the University (Established as per Act){" "}
              {requireSpan()}
            </Typography>
            <Box ref={(el) => (fieldRefs.current["natureByAct"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="natureOfUniversityAct"
                fieldLabel="Select"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <SelectDropdown
                  disabled={clarificationId}
                  fullWidth
                  label={"Select"}
                  name={"natureOfUniversityAct"}
                  value={values["natureOfUniversityAct"]}
                  onChange={handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    touched["natureOfUniversityAct"] &&
                    Boolean(errors["natureOfUniversityAct"])
                  }
                  helperText={
                    touched["natureOfUniversityAct"] &&
                    errors["natureOfUniversityAct"]
                  }
                  options={UniversityActoptions}
                  sx={styeleTextDropdwon}
                  MenuProps={{
                    PaperProps: {
                      sx: {
                        borderRadius: "10px",
                        boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
                        mt: 1,
                        px: 14,
                        py: 5,
                      },
                    },
                    MenuListProps: {
                      disablePadding: true,
                    },
                  }}
                />
              </ClarifiableField>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6">2.9 Special Status (If any) </Typography>
            <Box ref={(el) => (fieldRefs.current["specialStatus"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="specialStatus"
                fieldLabel="Select"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <SelectDropdown
                  disabled={clarificationId}
                  fullWidth
                  label={"Select"}
                  name={"specialStatus"}
                  value={values["specialStatus"]}
                  onChange={handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    touched["specialStatus"] && Boolean(errors["specialStatus"])
                  }
                  helperText={
                    touched["specialStatus"] && errors["specialStatus"]
                  }
                  options={specialStatus}
                  sx={styeleTextDropdwon}
                />
              </ClarifiableField>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6" gutterBottom>
              2.10 Nature of the University (by Management) {requireSpan()}
            </Typography>
            <Box ref={(el) => (fieldRefs.current["natureByManagement"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="natureByManagement"
                fieldLabel="Select"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <SelectDropdown
                  disabled={clarificationId}
                  fullWidth
                  // required
                  label={"Select"}
                  name={"natureByManagement"}
                  value={values["natureByManagement"]}
                  onChange={handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    touched["natureByManagement"] &&
                    Boolean(errors["natureByManagement"])
                  }
                  helperText={
                    touched["natureByManagement"] &&
                    errors["natureByManagement"]
                  }
                  options={UniversityManagementoptions}
                  sx={styeleTextDropdwon}
                />
              </ClarifiableField>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6" gutterBottom>
              2.11 Specify the University by Gender {requireSpan()}
            </Typography>
            <Box ref={(el) => (fieldRefs.current["genderClassification"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="genderSpecific"
                fieldLabel="Select"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <SelectDropdown
                  disabled={clarificationId}
                  fullWidth
                  // required
                  label={"Select"}
                  name={"genderSpecific"}
                  value={values["genderSpecific"]}
                  onChange={handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    touched["genderSpecific"] &&
                    Boolean(errors["genderSpecific"])
                  }
                  helperText={
                    touched["genderSpecific"] && errors["genderSpecific"]
                  }
                  options={genderTypeforUniversity}
                  sx={styeleTextDropdwon}
                />
              </ClarifiableField>
            </Box>
          </Grid>

          {/* Minority Status */}
          <Grid size={12}>
            <Box ref={(el) => (fieldRefs.current["minorityStatus"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="minorityStatus"
                fieldLabel="Minority Status of the University"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <FormControl>
                  <Typography variant="h6">
                    2.12 Minority Status of the University {requireSpan()}
                  </Typography>
                  <RadioGroup
                    disabled={clarificationId}
                    row
                    name="minorityStatus"
                    value={values?.minorityStatus}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    sx={{ mt: 2, color: "grey" }}
                  >
                    <FormControlLabel
                      disabled={clarificationId}
                      value="yes"
                      control={<Radio sx={{ color: "grey" }} />}
                      label="yes"
                    />
                    <FormControlLabel
                      disabled={clarificationId}
                      value="no"
                      control={<Radio sx={{ color: "grey" }} />}
                      label="no"
                    />
                  </RadioGroup>
                  {touched.minorityStatus && errors.minorityStatus && (
                    <Typography color="error" variant="caption">
                      {errors.minorityStatus}
                    </Typography>
                  )}
                </FormControl>
              </ClarifiableField>
            </Box>
          </Grid>
          {values?.minorityStatus === "yes" && (
            <Grid size={12}>
              <Box
                ref={(el) =>
                  (fieldRefs.current["minorityCertificateDocument"] = el)
                }
              >
                <ClarifiableField
                  viewOnly={viewOnly}
                  fieldName="minorityStatusYes"
                  fieldLabel="Upload file"
                  values={values}
                  openClarificationDialog={openClarificationDialog}
                >
                  <MuiFileUploadComponent
                    name={"minorityStatusYes"}
                    value={values?.minorityStatusYes}
                    onClear={() => {
                      handleFileClear(`minorityStatusYes`);
                    }}
                    onFileSelect={async (file, error) => {
                      await handleFileSelect(file, error, "minorityStatusYes");
                    }}
                    onUpload={async (file) => {
                      const response = await handleUpload(
                        file,
                        "minorityStatusYes"
                      );
                      if (response?.success) {
                        handleUploadSuccess(response, "minorityStatusYes");
                        await formik.setFieldValue(
                          "minorityStatusYesFileId",
                          response?.data?.mediaId || ""
                        );
                        return response;
                      }
                    }}
                    acceptedFileTypes=".pdf"
                    maxFileSizeMB={values?.minorityStatusFileSize}
                    fullWidth
                    fError={
                      errors?.minorityStatusYes ||
                      errors?.minorityStatusYesFileId ||
                      (values?.minorityStatusYes &&
                        !values?.minorityStatusYesFileId &&
                        `Click the upload icon to upload the PDF.`)
                    }
                    onBlur={formik.handleBlur}
                    placeholder="Upload file"
                    mediaId={values.minorityStatusYesFileId || ""}
                    formik={formik}
                    disabled={clarificationId}
                  />
                </ClarifiableField>
              </Box>
            </Grid>
          )}

          {/* Type of University */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box ref={(el) => (fieldRefs.current["type"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="typeOfUniversity"
                fieldLabel="Type of University"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <FormControl required>
                  <Typography variant="h6">
                    2.13 Type of University {requireSpan()}
                  </Typography>
                  <RadioGroup
                    disabled={clarificationId}
                    row
                    name="typeOfUniversity"
                    value={values?.typeOfUniversity}
                    onChange={handleChange}
                    sx={{ mt: 2, color: "grey" }}
                  >
                    <FormControlLabel
                      disabled={clarificationId}
                      value="Affiliating"
                      control={<Radio sx={{ color: "grey" }} />}
                      label="Affiliating"
                    />
                    <FormControlLabel
                      disabled={clarificationId}
                      value="Unitary"
                      control={<Radio sx={{ color: "grey" }} />}
                      label="Unitary"
                    />
                  </RadioGroup>
                  {touched.typeOfUniversity && errors.typeOfUniversity && (
                    <Typography color="error" variant="caption">
                      {errors.typeOfUniversity}
                    </Typography>
                  )}
                </FormControl>
              </ClarifiableField>
            </Box>
          </Grid>

          {/* Specify Specific Type (Discipline) */}

          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6" gutterBottom>
              2.14 Specify Specific Type (Discipline) {requireSpan()}
              <HelpTooltip title="If the university is offering 50% and above of the programmes in a specific discipline, then it may opt for the specific discipline manual.# All other universities shall apply under general university manual" />
            </Typography>
            <Box ref={(el) => (fieldRefs.current["discipline"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="specificType"
                fieldLabel="Select"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <SelectDropdown
                  disabled={clarificationId}
                  fullWidth
                  // required
                  label="Select"
                  name="specificType"
                  value={values?.specificType}
                  onChange={handleChange}
                  error={touched.specificType && Boolean(errors.specificType)}
                  helperText={touched.specificType && errors.specificType}
                  options={programTypesforUniversity}
                  sx={styeleTextDropdwon}
                />
              </ClarifiableField>
            </Box>
          </Grid>
          {/* 12-15 Student counts */}

          <Grid size={12}>
            <Typography variant="h6" gutterBottom>
              2.15 Number of students on roll by gender {requireSpan()}
            </Typography>

            <Box display="flex" gap={2} flexWrap="wrap">
              {[
                {
                  label: "Male",
                  name: "maleStudents",
                  placeholder: "Enter the male count",
                  fieldId: "male",
                },
                {
                  label: "Female",
                  name: "femaleStudents",
                  placeholder: "Enter the Female count",
                  fieldId: "female",
                },
                {
                  label: "Transgender",
                  name: "transgenderStudents",
                  placeholder: "Enter the Transgender count",
                  fieldId: "transgender",
                },
                {
                  label: "Total",
                  name: "totalStudents",
                  disabled: true,
                  fieldId: "total",
                },
              ].map(({ label, name, disabled, placeholder, fieldId }) => (
                <Grid
                  size={{ xs: 6, sm: 3, md: 3 }}
                  key={name}
                  display="flex"
                  flexDirection="column"
                >
                  <Typography variant="body1" fontWeight={500} mb={0.5}>
                    {label}
                  </Typography>
                  <Box ref={(el) => (fieldRefs.current[fieldId] = el)}>
                    <ClarifiableField
                      viewOnly={viewOnly}
                      fieldName={name}
                      fieldLabel={placeholder}
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        autoComplete="off"
                        // required
                        type="number"
                        fullWidth
                        name={name}
                        placeholder={placeholder}
                        value={values[name]}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (Number(value) < 0) return;
                          handleChange(e);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "-" || e.key === "e" || e.key === "+") {
                            e.preventDefault();
                          }
                        }}
                        onBlur={handleBlur}
                        error={touched[name] && Boolean(errors[name])}
                        helperText={touched[name] && errors[name]}
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>
              ))}
            </Box>
          </Grid>

          {/* Previously Accredited */}
          <Grid size={12}>
            <Box ref={(el) => (fieldRefs.current["previouslyAccredited"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="previouslyAccredited"
                fieldLabel="Are you previously accredited or not"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <FormControl>
                  <Typography variant="h6">
                    2.16 Are you previously accredited or not ? &nbsp;
                    <HelpTooltip title="NAAC Accreditation Status" />
                  </Typography>

                  <RadioGroup
                    disabled={clarificationId}
                    row
                    name="previouslyAccredited"
                    value={values?.previouslyAccredited}
                    onChange={handleChange}
                    sx={{ mt: 2, color: "grey" }}
                  >
                    <FormControlLabel
                      disabled={clarificationId}
                      value="yes"
                      control={<Radio sx={{ color: "grey" }} />}
                      label="Yes"
                    />
                    <FormControlLabel
                      disabled={clarificationId}
                      value="no"
                      control={<Radio sx={{ color: "grey" }} />}
                      label="No"
                      // disabled={isPreviouslyAccreditedToggle}
                    />
                  </RadioGroup>
                </FormControl>
              </ClarifiableField>
            </Box>

            {formik.values?.previouslyAccredited === "yes" && (
              <Box>
                {formik.values?.previouslyAccreditedYes.map((item, index) => (
                  <Box key={index}>
                    <Grid container spacing={2} alignItems="center">
                      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Box
                          ref={(el) =>
                            (fieldRefs.current[`cycle-${index}`] = el)
                          }
                        >
                          <ClarifiableField
                            viewOnly={viewOnly}
                            fieldName={`previouslyAccreditedYes[${index}].cycle`}
                            fieldLabel="Enter Cycle details"
                            values={values}
                            openClarificationDialog={openClarificationDialog}
                          >
                            <TextField
                              disabled={clarificationId}
                              autoComplete="off"
                              // required
                              placeholder="Enter Cycle details"
                              fullWidth
                              name={`previouslyAccreditedYes[${index}].cycle`}
                              value={item.cycle}
                              onInput={(e) => {
                                e.target.value = e.target.value
                                  .replace(/[^0-9]/g, "")
                                  .slice(0, 5);
                              }}
                              onChange={formik.handleChange}
                              error={
                                !!formik.errors.previouslyAccreditedYes?.[index]
                                  ?.cycle
                              }
                              helperText={
                                formik.errors.previouslyAccreditedYes?.[index]
                                  ?.cycle
                              }
                              sx={textField}
                            />
                          </ClarifiableField>
                        </Box>
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Box
                          ref={(el) =>
                            (fieldRefs.current[`grade-${index}`] = el)
                          }
                        >
                          <ClarifiableField
                            viewOnly={viewOnly}
                            fieldName={`previouslyAccreditedYes[${index}].grade`}
                            fieldLabel="Select Grade"
                            values={values}
                            openClarificationDialog={openClarificationDialog}
                          >
                            <SelectDropdown
                              disabled={clarificationId}
                              fullWidth
                              label="Select Grade"
                              name={`previouslyAccreditedYes[${index}].grade`}
                              value={
                                formik.values.previouslyAccreditedYes?.[index]
                                  ?.grade || ""
                              }
                              onChange={formik.handleChange}
                              onBlur={formik.handleBlur}
                              error={Boolean(
                                formik.touched.previouslyAccreditedYes?.[index]
                                  ?.grade &&
                                  formik.errors.previouslyAccreditedYes?.[index]
                                    ?.grade
                              )}
                              helperText={
                                formik.touched.previouslyAccreditedYes?.[index]
                                  ?.grade &&
                                formik.errors.previouslyAccreditedYes?.[index]
                                  ?.grade
                              }
                              options={[
                                { label: "A++", value: "1" },
                                { label: "A+", value: "2" },
                                { label: "A", value: "3" },
                                { label: "B++", value: "4" },
                                { label: "B+", value: "5" },
                                { label: "B", value: "6" },
                                { label: "C", value: "7" },
                                { label: "D", value: "8" },
                              ]}
                              sx={styeleTextDropdwon}
                            />
                          </ClarifiableField>
                        </Box>
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Box
                          ref={(el) =>
                            (fieldRefs.current[`cgpa-${index}`] = el)
                          }
                        >
                          <ClarifiableField
                            viewOnly={viewOnly}
                            fieldName={`previouslyAccreditedYes[${index}].cgpa`}
                            fieldLabel="Enter CGPA"
                            values={values}
                            openClarificationDialog={openClarificationDialog}
                          >
                            <TextField
                              disabled={clarificationId}
                              autoComplete="off"
                              placeholder="Enter CGPA"
                              fullWidth
                              name={`previouslyAccreditedYes[${index}].cgpa`}
                              value={item.cgpa}
                              onChange={(e) => {
                                const val = e.target.value;
                                if (/^\d{0,1}(\.\d{0,2})?$/.test(val)) {
                                  formik.setFieldValue(
                                    `previouslyAccreditedYes[${index}].cgpa`,
                                    val
                                  );
                                }
                              }}
                              error={
                                !!formik.errors.previouslyAccreditedYes?.[index]
                                  ?.cgpa
                              }
                              helperText={
                                formik.errors.previouslyAccreditedYes?.[index]
                                  ?.cgpa
                              }
                              sx={textField}
                            />
                          </ClarifiableField>
                        </Box>
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6, md: 3 }} mt={2}>
                        <Box
                          ref={(el) =>
                            (fieldRefs.current[`declarationDate-${index}`] = el)
                          }
                        >
                          <ClarifiableField
                            viewOnly={viewOnly}
                            fieldName={`previouslyAccreditedYes[${index}].declarationDate`}
                            fieldLabel="Date of Declaration"
                            values={values}
                            openClarificationDialog={openClarificationDialog}
                          >
                            <DatePicker
                              label="Date of Declaration"
                              name={`previouslyAccreditedYes[${index}].declarationDate`}
                              value={
                                item.declarationDate
                                  ? dayjs(item.declarationDate)
                                  : null
                              }
                              onChange={(value) => {
                                const field = `previouslyAccreditedYes[${index}].declarationDate`;
                                setFieldValue(field, value);
                                setFieldTouched(field, true, true); // mark as touched
                              }}
                              slotProps={{
                                textField: {
                                  require: true,
                                  helperText:
                                    formik.touched.previouslyAccreditedYes?.[
                                      index
                                    ]?.declarationDate &&
                                    formik.errors.previouslyAccreditedYes?.[
                                      index
                                    ]?.declarationDate
                                      ? formik.errors.previouslyAccreditedYes[
                                          index
                                        ].declarationDate
                                      : " ",

                                  onblur: handleBlur,
                                  size: "small",
                                  style: textField,
                                },
                              }}
                              minDate={minYear}
                              maxDate={maxDate}
                              disabled={clarificationId}
                            />
                          </ClarifiableField>
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>
                ))}
              </Box>
            )}
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Box display={"flex"} justifyContent={"center"}>
              <Button
                onClick={handleSubmit}
                variant="contained"
                disabled={payload === null ? true : false}
              >
                {" "}
                Save
              </Button>
            </Box>
          </Grid>
        </Grid>
        <ClarificationDialog
          open={clarificationDialog.open}
          fieldLabel={clarificationDialog.label}
          value={clarificationDialog.message}
          onChange={(msg) =>
            setClarificationDialog((prev) => ({ ...prev, message: msg }))
          }
          onClose={closeClarificationDialog}
          onSubmit={saveClarificationMessage}
        />
      </Container>
    </Box>
  );
}
