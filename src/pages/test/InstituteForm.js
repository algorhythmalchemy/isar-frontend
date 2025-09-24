import { useEffect, useMemo, useState } from "react";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useFormik } from "formik";
import * as Yup from "yup";
import SelectDropdown from "@/components/SelectDropdown";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import {
  getSurveySelection,
  submitSurveySelection,
} from "@/container/IsarPages/ISARUniversity/ISARUniversityAPIServices";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/router";
import routes from "@/utils/routes";

// MUI Dialog imports (added)
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Typography from "@mui/material/Typography";
import { ATTRIBUTE_TYPE, UNIVERSITY_SOB } from "@/utils/constant";

// ----- DATA -----
const instituteTypes = [
  { label: "University", value: 1 },
  { label: "Affiliated College", value: 2 },
  { label: "Autonomous College", value: 3 },
];

const instituteCategories = {
  1: [
    { label: "General", value: 1, link_key: 1 },
    { label: "Specialized", value: 2, link_key: 2 },
  ],
  2: [
    { label: "General", value: 1, link_key: 4 },
    { label: "Specialized", value: 2, link_key: 5 },
  ],
  3: [{ label: "General", value: 1, link_key: 3 }],
};

const surveyCategories = {
  1: [
    { label: "Old and Established ( Above 50 Years Old)", value: 1 },
    { label: "New and Upcoming (Less than 10 years old)", value: 2 },
    { label: "Multi-disciplinary Education and Research-Intensive", value: 3 },
    { label: "Teaching-Intensive", value: 4 },
    { label: "Research-Intensive", value: 5 },
    { label: "Community Engagement & Service", value: 6 },
    { label: "Rural & Remote location", value: 7 },
  ],
  2: [
    {
      label: "Health Sciences",
      value: 8,
    },
    {
      label: "Legal Education",
      value: 9,
    },
    {
      label: "Skill-Intensive",
      value: 11,
    },
  ],
  3: [
    { label: "Old and Established ( Above 50 Years Old)", value: 1 },
    { label: "New and Upcoming (Less than 10 years old)", value: 2 },
    { label: "Multi-disciplinary Education and Research-Intensive", value: 3 },
    { label: "Teaching-Intensive", value: 4 },
    { label: "Research-Intensive", value: 5 },
    { label: "Community Engagement & Service", value: 6 },
    { label: "Rural & Remote location", value: 7 },
  ],
  4: [
    { label: "Old and Established ( Above 50 Years Old)", value: 1 },
    { label: "New and Upcoming (Less than 10 years old)", value: 2 },
    { label: "Multi-disciplinary Education and Research-Intensive", value: 3 },
    { label: "Teaching-Intensive", value: 4 },
    { label: "Research-Intensive", value: 5 },
    { label: "Community Engagement & Service", value: 6 },
    { label: "Rural & Remote location", value: 7 },
  ],
  5: [
    {
      label: "Health Sciences",
      value: 8,
    },
    {
      label: "Legal Education",
      value: 9,
    },
    {
      label: "Teacher education",
      value: 10,
    },
  ],
};

// ----- VALIDATION -----
const validationSchema = Yup.object({
  instituteType: Yup.string().required("Institute Type is required"),
  instituteCategory: Yup.string().required("Institute Category is required"),
  surveyCategory: Yup.string().required("Survey Category is required"),
});

const InstituteForm = () => {
  const { userInfo, instituteData } = useAuth();
  const InstId = userInfo?.instituteId;
  const { notify } = useNotifier();
  const router = useRouter();

  const [surveyFetched, setSurveyFetched] = useState(false);

  // Dialog state (added)
  const [confirmOpen, setConfirmOpen] = useState(false);

  const formik = useFormik({
    initialValues: {
      instituteType: "",
      instituteCategory: "",
      surveyCategory: "",
    },
    validationSchema,
    onSubmit: (values) => {
      const payload = {
        instituteTypeId: values.instituteType,
        categoryId: values.instituteCategory,
        surveyOptionId: values.surveyCategory,
      };

      const isValidInstId =
        InstId !== undefined &&
        InstId !== null &&
        InstId !== 0 &&
        InstId !== "";
      if (isValidInstId) {
        handleFinalSubmit(payload, InstId);
      } else {
        notify({
          message: "Institute ID is not valid.",
          variant: "error",
          anchorOrigin: { vertical: "top", horizontal: "right" },
        });
      }
    },
  });

  const handleFinalSubmit = (payload, id) => {
    submitSurveySelection(payload, id)
      .then((res) => {
        if (res) {
          notify({
            message: res?.message || "Submitted Successfully",
            variant: "success",
            anchorOrigin: {
              vertical: "top",
              horizontal: "right",
            },
          });
          formik.resetForm();
          handleRoute(payload?.surveyOptionId);
        }
      })
      .catch((err) => {
        notify({
          message: `${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
      })
      .finally(() => {
        formik.setSubmitting(false);
      });
  };

  // dependent options
  const categoryOptions = useMemo(
    () =>
      formik.values.instituteType
        ? instituteCategories[formik.values.instituteType] || []
        : [],
    [formik.values.instituteType]
  );

  const surveyOptions = useMemo(() => {
    if (!formik.values.instituteCategory || !formik.values.instituteType)
      return [];
    const selectedCat = categoryOptions.find(
      (cat) => String(cat.value) === String(formik.values.instituteCategory)
    );
    return selectedCat ? surveyCategories[selectedCat.link_key] || [] : [];
  }, [
    formik.values.instituteCategory,
    formik.values.instituteType,
    categoryOptions,
  ]);

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      // fetchSurveySelection();
    }
  }, [InstId]);

  const fetchSurveySelection = async () => {
    try {
      const res = await getSurveySelection(InstId);
      if (res) {
        formik.setFieldValue("instituteType", res?.instituteTypeId);
        formik.setFieldValue("instituteCategory", res?.categoryId);
        formik.setFieldValue("surveyCategory", res?.surveyOptionId);
        setSurveyFetched(true);
      }
    } catch (err) {
      console.error(err);
      setSurveyFetched(false);
    }
  };

  // Confirm dialog handlers (added)
  const openConfirmDialog = (e) => {
    // prevent default form submit when the button is clicked
    if (e && e.preventDefault) e.preventDefault();
    setConfirmOpen(true);
  };

  const handleConfirm = async () => {
    setConfirmOpen(false);
    // use formik.submitForm to trigger validation + onSubmit
    await formik.submitForm();
  };

  const handleCancel = () => {
    setConfirmOpen(false);
  };
  const handleRoute = (key) => {
    const { institutionType, subCategory } = instituteData;

    const lowerType = institutionType?.toLowerCase();

    const lowerSubCat = subCategory?.toLowerCase();
    if (lowerType === ATTRIBUTE_TYPE?.UNIVERSITY) {
      switch (key) {
        case 1:
          //Old and Established ( Above 50 Years Old)
          router.push(`${routes?.ISAR_UNIVERSITY_EXTENDED_PROFILE}`);
          break;
        case 2:
          //New and Upcoming (Less than 10 years old)
          router.push(`${routes?.ISAR_UNIVERSITY_EXTENDED_PROFILE}`);
          break;
        case 3:
          //Multi-disciplinary Education and Research-Intensive
          router.push(`${routes?.ISAR_MLT_UNIVERSITY_EXTENDED_PROFILE}`);
          break;
        case 4:
          //Teaching-Intensive
          router.push(`${routes?.ISAR_TEI_UNIVERSITY_EXTENDED_PROFILE}`);
          break;
        case 5:
          //Research-Intensive
          router.push(`${routes?.ISAR_RS_UNIVERSITY_EXTENDED_PROFILE}`);
          break;
        case 6:
          //Community Engagement & Service
          router.push(`${routes?.ISAR_CE_UNIVERSITY_EXTENDED_PROFILE}`);
          break;
        case 7:
          //Rural & Remote location
          router.push(`${routes?.ISAR_RAR_UNIVERSITY_EXTENDED_PROFILE}`);
          break;
        case 8:
          //Health Science
          router.push(`${routes?.ISAR_HS_UNIVERSITY_EXTENDED_PROFILE}`);
          break;
        case 9:
          //Legal Education
          router.push(`${routes?.ISAR_LE_UNIVERSITY_EXTENDED_PROFILE}`);
          break;
        case 11:
          //Skill-Intensive
          router.push(`${routes?.ISAR_SK_UNIVERSITY_EXTENDED_PROFILE}`);
          break;

        default:
          router.push(routes?.ISAR);
          break;
      }
    } else if (lowerSubCat === ATTRIBUTE_TYPE?.AFFILIATE) {
      switch (key) {
        case 1:
          //Old and Established ( Above 50 Years Old)
          router.push(routes?.ISAR_COLLEGE_EXTENDED_PROFILE);
          break;
        case 2:
          //New and Upcoming (Less than 10 years old)
          router.push(routes?.ISAR_COLLEGE_EXTENDED_PROFILE);
          break;
        case 3:
          //Multi-disciplinary Education and Research-Intensive
          router.push(routes?.ISAR_MLT_COLLEGE_EXTENDED_PROFILE);
          break;
        case 4:
          //Teaching-Intensive
          router.push(routes?.ISAR_TIAF_COLLEGE_EXTENDED_PROFILE);
          break;
        case 5:
          //Research-Intensive
          router.push(routes?.ISAR_RS_COLLEGE_EXTENDED_PROFILE);
          break;
        case 6:
          //Community Engagement & Service
          router.push(routes?.ISAR_CESAF_COLLEGE_EXTENDED_PROFILE);
          break;
        case 7:
          //Rural & Remote location
          router.push(routes?.ISAR_RAR_COLLEGE_EXTENDED_PROFILE);
          break;
        case 8:
          //Health Science
          router.push(`${routes?.ISAR_HSC_COLLEGE_EXTENDED_PROFILE}`);
          break;
        case 9:
          //Legal Education
          router.push(`${routes?.ISAR_LEAGAL_COLLEGE_EXTENDED_PROFILE}`);
          break;
        case 10:
          //Teacher education
          router.push(routes?.ISAR_TEACHER_COLLEGE_EXTENDED_PROFILE);
          break;

        default:
          router.push(routes?.ISAR);
          break;
      }
    } else if (lowerSubCat === ATTRIBUTE_TYPE?.AUTONOMOUS) {
      switch (key) {
        case 1:
          //Old and Established ( Above 50 Years Old)
          router.push(routes?.ISAR_AUTO_COLLEGE_EXTENDED_PROFILE);
          break;
        case 2:
          //New and Upcoming (Less than 10 years old)
          router.push(routes?.ISAR_AUTO_COLLEGE_EXTENDED_PROFILE);
          break;
        case 3:
          //Multi-disciplinary Education and Research-Intensive
          router.push(routes?.ISAR_MLT_AUTO_COLLEGE_EXTENDED_PROFILE);
          break;
        case 4:
          //Teaching-Intensive
          router.push(routes?.ISAR_TIAU_COLLEGE_EXTENDED_PROFILE);
          break;
        case 5:
          //Research-Intensive
          router.push(routes?.ISAR_RI_AUTO_COLLEGE_EXTENDED_PROFILE);
          break;
        case 6:
          //Community Engagement & Service
          router.push(routes?.ISAR_CESAU_COLLEGE_EXTENDED_PROFILE);
          break;
        case 7:
          //Rural & Remote location
          router.push(routes?.ISAR_RAR_AUTO_COLLEGE_EXTENDED_PROFILE);
          break;

        default:
          router.push(routes?.ISAR);
          break;
      }
    }
  };

  // auto-fill from instituteData
  useEffect(() => {
    if (!instituteData) return;

    const {
      institutionType,
      specializationType,
      instituteDiscipline,
      subCategory,
    } = instituteData;

    const lowerType = institutionType?.toLowerCase();
    const lowerDiscipline = instituteDiscipline?.toLowerCase();
    const lowerSubCat = subCategory?.toLowerCase();

    if (lowerType === ATTRIBUTE_TYPE?.UNIVERSITY) {
      formik.setFieldValue("instituteType", 1);
      formik.setFieldValue("instituteCategory", specializationType);

      if (specializationType === 2) {
        const mapping = {
          [UNIVERSITY_SOB?.HEALTH_SCIENCE]: 8,
          [UNIVERSITY_SOB?.LEGAL_EDUCATION]: 9,
          [UNIVERSITY_SOB?.SKILL_INTENSIVE]: 11,
        };
        formik.setFieldValue("surveyCategory", mapping[lowerDiscipline] || "");
      }
    }

    if (lowerType === ATTRIBUTE_TYPE?.COLLEGE) {
      formik.setFieldValue("instituteCategory", specializationType);

      if (lowerSubCat === ATTRIBUTE_TYPE?.AFFILIATE) {
        formik.setFieldValue("instituteType", 2);
        if (specializationType === 2) {
          const mapping = {
            [UNIVERSITY_SOB?.HEALTH_SCIENCE]: 8,
            [UNIVERSITY_SOB?.LEGAL_EDUCATION]: 9,
            [UNIVERSITY_SOB?.TEACHER_EDUCATION]: 10,
          };
          formik.setFieldValue(
            "surveyCategory",
            mapping[lowerDiscipline] || ""
          );
        }
      }

      if (lowerSubCat === ATTRIBUTE_TYPE?.AUTONOMOUS) {
        formik.setFieldValue("instituteType", 3);
      }
    }
  }, [instituteData]);

  return (
    <Box p={2}>
      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={2}>
          {/* Instruction Message */}
          <Grid size={{ xs: 12 }}>
            <Box mb={2}>
              <p>
                To proceed with the survey, please select the relevant options
              </p>
            </Box>
          </Grid>

          {/* Institute Type */}
          <Grid size={{ xs: 12, md: 4 }}>
            <SelectDropdown
              id="instituteType"
              name="instituteType"
              label="Select Institute Type"
              options={instituteTypes}
              value={formik.values.instituteType}
              onChange={(e) => {
                formik.setFieldValue("instituteType", e.target.value);
                formik.setFieldValue("instituteCategory", "");
                formik.setFieldValue("surveyCategory", "");
              }}
              onBlur={formik.handleBlur}
              error={
                formik.touched.instituteType && formik.errors.instituteType
              }
              helperText={
                formik.touched.instituteType && formik.errors.instituteType
              }
              placeholder="Choose Type"
              fullWidth
              disabled
            />
          </Grid>

          {/* Institute Category */}
          <Grid size={{ xs: 12, md: 4 }}>
            <SelectDropdown
              id="instituteCategory"
              name="instituteCategory"
              label="Select Institute Category"
              options={categoryOptions}
              value={formik.values.instituteCategory}
              onChange={(e) => {
                formik.setFieldValue("instituteCategory", e.target.value);
                formik.setFieldValue("surveyCategory", "");
              }}
              onBlur={formik.handleBlur}
              error={
                formik.touched.instituteCategory &&
                formik.errors.instituteCategory
              }
              helperText={
                formik.touched.instituteCategory &&
                formik.errors.instituteCategory
              }
              placeholder="Choose Category"
              fullWidth
              // disabled={!formik.values.instituteType}
              disabled
            />
          </Grid>

          {/* Survey Category */}
          <Grid size={{ xs: 12, md: 4 }}>
            <SelectDropdown
              id="surveyCategory"
              name="surveyCategory"
              label="Select Survey Category"
              options={surveyOptions}
              value={formik.values.surveyCategory}
              onChange={(e) =>
                formik.setFieldValue("surveyCategory", e.target.value)
              }
              onBlur={formik.handleBlur}
              error={
                formik.touched.surveyCategory && formik.errors.surveyCategory
              }
              helperText={
                formik.touched.surveyCategory && formik.errors.surveyCategory
              }
              placeholder="Choose Survey"
              fullWidth
              // disabled={!formik.values.instituteCategory}
              disabled={
                instituteData?.specializationType === 2
                  ? true
                  : surveyFetched || !formik.values.instituteCategory
              }
            />
          </Grid>

          {/* Submit Button */}
          <Grid size={{ xs: 12 }} alignItems={"flex-end"}>
            <Box display="flex" justifyContent="flex-end">
              <Button
                // changed to type="button" so we open confirmation dialog first
                type="button"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                onClick={openConfirmDialog}
                // keep original comment lines intact (no functional change to other logic)
                // disabled={!(formik.isValid && formik.dirty)}
                // disabled={!(formik.isValid && formik.dirty) || !surveyFetched}
              >
                Save & Next
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>

      {/* Confirmation Dialog (added) */}
      <Dialog
        open={confirmOpen}
        onClose={handleCancel}
        aria-labelledby="confirm-save-dialog-title"
      >
        <DialogTitle id="confirm-save-dialog-title">
          Confirm Submission
        </DialogTitle>
        <DialogContent>
          <Typography>
            choice once selected by the institution cannot be edited. Please
            make sure the correct choice before moving forward.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancel} disabled={formik.isSubmitting}>
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            variant="contained"
            disabled={formik.isSubmitting}
          >
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default InstituteForm;
