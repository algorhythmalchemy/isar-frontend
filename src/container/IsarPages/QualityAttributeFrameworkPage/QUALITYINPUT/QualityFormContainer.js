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

import { saveStep, setStep } from "@/store/isrQualitySlice";
import { CurriculumForm } from "./CurriculumForm";
import { FacultyForm } from "./FacultyForm";
import { InfrastructureForm } from "./InfrastructureForm";
import { FinancialResourcesForm } from "./FinancialResourcesForm";

const stepSchemas = [];

export default function QualityFormContainer() {
  const dispatch = useDispatch();
  const { currentStep, values } = useSelector((s) => s.isarqualityform);
  console.log(values);
  const isLast = currentStep === 3;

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
            { title: "2. Faculty Resources", questions: 3 },
            { title: "3. Infrastructure", questions: 6 },
            { title: "4. Financial Resources & Management", questions: 6 },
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
                {idx === 1 && <FacultyForm />}
                {idx === 2 && <InfrastructureForm />}
                {idx === 3 && <FinancialResourcesForm />}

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
                    {idx < 3 ? "Save & Next" : "Finish"}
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
