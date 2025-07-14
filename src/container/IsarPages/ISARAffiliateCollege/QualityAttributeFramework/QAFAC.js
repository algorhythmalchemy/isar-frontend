import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import {
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
  Typography,
  Box,
} from "@mui/material";

import { lazy, Suspense, useState } from "react";
import { setCollegeAfStep } from "@/store/isarAFCSlice";

const CurriculumForm = lazy(() => import("./CurriculamAC"));
const FacultyForm = lazy(() => import("./FacultyResourcesAC"));
const InfrastructureForm = lazy(() => import("./InfrastructureAC"));
const FinancialResourcesForm = lazy(() => import("./FinancialResourcesAC"));

const LearningTeachingForm = lazy(() => import("./LearningAndTeachingAC"));
const ExtendedCurricularForm = lazy(() => import("./ExtendedCurricularAC.js"));
const GovernanceAdministrationForm = lazy(() =>
  import("./GovernanceAndAdministrationAC")
);

const StudentOutcomesForm = lazy(() => import("./StudentOutcomesAC"));
const ResearchInnovationOutcomesForm = lazy(() =>
  import("./ResearchAndInnovationAC")
);
const SustainabilityOutcomesForm = lazy(() =>
  import("./SustainabilityOutcomesAC")
);

const UniquenessImpactForm = lazy(() => import("./UniquenessImpactAC"));

// Define per-step validation schemas
const stepSchemas = [
  /* ... */
];

const QAFAC = () => {
  const [submittedData, setSubmittedData] = useState(null);
  const dispatch = useDispatch();
  const { CollegeAfCurrentStep, valuesA } = useSelector((s) => s.isarafcform);

  // Group sections under headings
  const sectionGroups = [
    {
      header: "A. Input Attribute",
      sections: [
        {
          key: "curriculum",
          title: "1. Curriculum",
          questions: 8,
          Form: CurriculumForm,
        },
        {
          key: "faculty",
          title: "2. Faculty Resources",
          questions: 3,
          Form: FacultyForm,
        },
        {
          key: "infrastructure",
          title: "3. Infrastructure",
          questions: 6,
          Form: InfrastructureForm,
        },
        {
          key: "financial",
          title: "4. Financial Resources & Management",
          questions: 3,
          Form: FinancialResourcesForm,
        },
      ],
    },
    {
      header: "B. Process Attribute",
      sections: [
        {
          key: "learningTeaching",
          title: "5. Learning & Teaching",
          questions: 7,
          Form: LearningTeachingForm,
        },
        {
          key: "Extended",
          title: "6. Extended Curricular Engagements",
          questions: 7,
          Form: ExtendedCurricularForm,
        },
        {
          key: "Governance",
          title: "7. Governance & Administration",
          questions: 7,
          Form: GovernanceAdministrationForm,
        },
      ],
    },
    {
      header: "C. Outcome Attribute",
      sections: [
        {
          key: "studentOutcomes",
          title: "8. Student Outcomes",
          questions: 10,
          Form: StudentOutcomesForm,
        },
        {
          key: "researchInnovation",
          title: "9. Research & Innovation Outcomes",
          questions: 7,
          Form: ResearchInnovationOutcomesForm,
        },
        {
          key: "Sustainability",
          title: "10. Sustainability Outcomes including Green Initiatives",
          questions: 7,
          Form: SustainabilityOutcomesForm,
        },
      ],
    },
    {
      header: "D. Extended Attribute",
      sections: [
        {
          key: "uniqueness",
          title: "11. Uniqueness-Impact/Situatedness",
          questions: 4,
          Form: UniquenessImpactForm,
        },
      ],
    },
  ];

  const isLast =
    CollegeAfCurrentStep ===
    sectionGroups.reduce((sum, grp) => sum + grp.sections.length, 0) - 1;

  const handleNext = (stepValues, { setSubmitting }) => {
    // dispatch(saveStep(stepValues));
    if (false) {
      // console.log("Final payload:", { ...valuesA, ...stepValues });
    } else {
      // console.log("Final payload:", { ...valuesA, ...stepValues });
      if (CollegeAfCurrentStep == 0) {
        // Curriculum Form
      } else if (CollegeAfCurrentStep == 1) {
      } else if (CollegeAfCurrentStep == 2) {
        // Infrastructure Form
      } else if (CollegeAfCurrentStep == 3) {
        // Financial Resource & Management Form
      } else if (CollegeAfCurrentStep == 4) {
        // Learning & Teaching Form
      } else if (CollegeAfCurrentStep == 5) {
        // Extended Curricular Engagements Form
      } else if (CollegeAfCurrentStep == 6) {
        // Governance and Administration Form
      } else if (CollegeAfCurrentStep == 7) {
        // Student Outcomes Form
      } else if (CollegeAfCurrentStep == 8) {
        // Research & Innovation Outcomes Form
      } else if (CollegeAfCurrentStep == 9) {
        // Sustainability Outcomes Form
      } else if (CollegeAfCurrentStep == 10) {
        // Uniqueness & Impact Form
      }
    }
    setSubmitting(false);
  };

  // Helper to count answered fields in each section
  const getAnsweredCount = (sectionKey) => {
    const sectionData = valuesA[sectionKey] || {};
    // If it's an object, count non-empty values
    return Object.values(sectionData).filter((v) => v !== "" && v != null)
      .length;
  };

  return (
    <Formik
      initialValues={{
        ...valuesA,
      }}
      validationSchema={stepSchemas[CollegeAfCurrentStep]}
      onSubmit={handleNext}
      enableReinitialize
    >
      {({ isSubmitting, submitForm }) => (
        <Form>
          {sectionGroups.map((group, gi) => (
            <Box key={gi} mb={4} mt={2}>
              {/* Group header */}
              <Typography
                variant="h6"
                sx={{
                  px: 2,
                  py: 1,
                  backgroundColor: "#f5f5f5",
                  borderRadius: "8px",
                }}
              >
                {group.header}
              </Typography>

              {/* Sections under this group */}
              {group.sections.map((item, idx) => {
                const globalIndex =
                  sectionGroups
                    .slice(0, gi)
                    .reduce((sum, grp) => sum + grp.sections.length, 0) + idx;
                const answered = getAnsweredCount(item.key);
                const FormComponent = item.Form;

                return (
                  <Paper
                    key={item.key}
                    elevation={1}
                    sx={{
                      borderRadius: "20px",
                      my: 2,
                      overflow: "hidden",
                      width: "95%",
                      mx: "auto",
                    }}
                  >
                    <Accordion
                      expanded={CollegeAfCurrentStep === globalIndex}
                      onChange={() => dispatch(setCollegeAfStep(globalIndex))}
                      TransitionProps={{ unmountOnExit: true }}
                    >
                      <AccordionSummary
                        disableGutters
                        sx={{
                          backgroundColor: "rgba(22, 47, 106, 0.1)",
                          color: "#162F6A",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            width: "100%",
                          }}
                        >
                          <Typography>{item.title}</Typography>
                          <Typography>
                            Answered: {answered} / {item.questions}
                          </Typography>
                        </Box>
                      </AccordionSummary>

                      <AccordionDetails>
                        <Suspense
                          fallback={<Typography>Loading form…</Typography>}
                        >
                          <FormComponent />
                        </Suspense>

                        <Box mt={2} display="flex" justifyContent="flex-end">
                          {globalIndex > 0 && (
                            <Button
                              variant="outlined"
                              onClick={() =>
                                dispatch(setCollegeAfStep(globalIndex - 1))
                              }
                              sx={{ mr: 1 }}
                            >
                              Back
                            </Button>
                          )}
                          <Button
                            variant="contained"
                            disabled={isSubmitting}
                            onClick={submitForm}
                          >
                            {globalIndex <
                            sectionGroups.reduce(
                              (sum, grp) => sum + grp.sections.length,
                              0
                            ) -
                              1
                              ? "Save & Next"
                              : "Finish"}
                          </Button>
                        </Box>
                      </AccordionDetails>
                    </Accordion>
                  </Paper>
                );
              })}
            </Box>
          ))}

          {/* 🔽 JSON Preview Output */}
          {submittedData && (
            <Box mt={4}>
              <Typography variant="h6">Submitted JSON:</Typography>
              <pre
                style={{
                  background: "#1e1e1e",
                  color: "#f1f1f1",
                  padding: "16px",
                  borderRadius: "8px",
                  overflow: "auto",
                  maxHeight: "400px",
                }}
              >
                {JSON.stringify(submittedData, null, 2)}
              </pre>
            </Box>
          )}
        </Form>
      )}
    </Formik>
  );
};

export default QAFAC;
