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
import ExtendedCurricularForm from "./ExtendedCurricularForm";
import LearningTeachingForm from "./LearningTeachingForm";
import GovernanceAdministrationForm from "./GovernanceAdministrationForm";
import StudentOutcomesForm from "./StudentOutcomesForm";
import ResearchInnovationOutcomesForm from "./ResearchInnovationOutcomesForm";
import SustainabilityOutcomesForm from "./SustainabilityOutcomesForm";
import UniquenessImpactForm from "./UniquenessImpactForm";

const stepSchemas = [];

export default function QualityFormContainer() {
  const dispatch = useDispatch();
  const { currentStep, values } = useSelector((s) => s.isarqualityform);
  console.log(values);
  const isLast = currentStep === 11;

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
            { title: "5. Learning & Teaching", questions: 6 },
            { title: "6. Extended Curricular Engagements", questions: 6 },
            { title: "7. Governance and Administration", questions: 6 },
            { title: "8. Student Outcomes", questions: 6 },
            { title: "9. Research and Innovation Outcomes", questions: 6 },
            {
              title: "10. Sustainability Outcomes & Green Initiatives",
              questions: 6,
            },
            { title: "11. Uniqueness-Impact/Situatedness", questions: 6 },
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
                {idx === 4 && <LearningTeachingForm />}
                {idx === 5 && <ExtendedCurricularForm />}
                {idx === 6 && <GovernanceAdministrationForm />}
                {idx === 7 && <StudentOutcomesForm />}
                {idx === 8 && <ResearchInnovationOutcomesForm />}
                {idx === 9 && <SustainabilityOutcomesForm />}
                {idx === 10 && <UniquenessImpactForm />}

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
