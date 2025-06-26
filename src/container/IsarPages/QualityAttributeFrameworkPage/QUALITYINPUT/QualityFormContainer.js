// /components/Wizard/FormContainer.jsx
import { useSelector, useDispatch } from "react-redux";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
  Typography,
  Box,
} from "@mui/material";

import FormB from "./FormB";
import FormC from "./FormC";
import { saveStep, setStep } from "@/store/isrQualitySlice";
import { CurriculumForm } from "./CurriculumForm";

const stepSchemas = [
  Yup.object({
    aField1: Yup.string().required(),
    aField2: Yup.string().required(),
  }),
  Yup.object({
    bField1: Yup.string().required(),
    bField2: Yup.string().required(),
  }),
  Yup.object({
    cField1: Yup.string().required(),
    cField2: Yup.string().required(),
  }),
];

export default function QualityFormContainer() {
  const dispatch = useDispatch();
  const { currentStep, values } = useSelector((s) => s.isarqualityform);
  const isLast = currentStep === 2;

  const handleNext = (stepValues, { setSubmitting }) => {
    dispatch(saveStep(stepValues));
    if (isLast) {
      console.log("Final payload:", { ...values, ...stepValues });
    } else {
      console.log(currentStep);
      dispatch(setStep(currentStep + 1));
    }
    setSubmitting(false);
  };

  return (
    <Formik
      initialValues={values}
      validationSchema={stepSchemas[currentStep]}
      onSubmit={handleNext}
      enableReinitialize
    >
      {({ isSubmitting, submitForm }) => (
        <Form>
          {[
            { title: "1. Curriculum", questions: 8 },
            { title: "Form B", questions: 3 },
            { title: "Form C", questions: 6 },
          ].map((item, idx) => (
            <Accordion
              key={idx}
              expanded={currentStep === idx}
              onChange={() => dispatch(setStep(idx))}
              sx={{
                width: "95%",
                marginBottom: "10px",
              }}
            >
              <AccordionSummary
                sx={{
                  backgroundColor: "rgba(22, 47, 106, 0.1)",
                  color: "#162F6A",
                  borderRadius: "10px",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    width: "100%",
                  }}
                >
                  <Typography>{item?.title}</Typography>
                  <Typography>
                    No.of question Answered: {0 / item?.questions}
                  </Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                {idx === 0 && <CurriculumForm />}
                {idx === 1 && <FormB />}
                {idx === 2 && <FormC />}
                <div style={{ marginTop: 16 }}>
                  {idx > 0 && (
                    <Button
                      variant="outlined"
                      onClick={() => dispatch(setStep(idx - 1))}
                      style={{ marginRight: 8 }}
                    >
                      Back
                    </Button>
                  )}
                  <Button
                    variant="contained"
                    disabled={isSubmitting}
                    onClick={submitForm}
                  >
                    {idx < 2 ? "Save & Next" : "Finish"}
                  </Button>
                </div>
              </AccordionDetails>
            </Accordion>
          ))}
        </Form>
      )}
    </Formik>
  );
}
