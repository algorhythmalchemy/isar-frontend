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

import { saveStep, setStep } from "@/store/isrQualitySlice";
import { lazy, Suspense, useState, useRef, useEffect } from "react";
import {
  submitCurriculum,
  submitExtendedCurricularEngagements,
  submitFacultyResources,
  submitFinancialResourcesManagement,
  submitGovernanceAdministration,
  submitInfrastructure,
  submitLearningTeaching,
  submitResearchInnovationOutcomes,
  submitStudentOutcomes,
  submitSustainabilityOutcomes,
  submitUniquenessImpact,
} from "../../ISARUniversityAPIServices";
import { useAuth } from "@/context/AuthContext";
import useNotifier from "@/components/NotifierProvider/useNotifier";
const CurriculumForm = lazy(() => import("./CurriculumForm"));
const FacultyForm = lazy(() => import("./FacultyForm"));
const InfrastructureForm = lazy(() => import("./InfrastructureForm"));
const FinancialResourcesForm = lazy(() => import("./FinancialResourcesForm"));
const LearningTeachingForm = lazy(() => import("./LearningTeachingForm"));
const ExtendedCurricularForm = lazy(() => import("./ExtendedCurricularForm"));
const GovernanceAdministrationForm = lazy(() =>
  import("./GovernanceAdministrationForm")
);
const StudentOutcomesForm = lazy(() => import("./StudentOutcomesForm"));
const ResearchInnovationOutcomesForm = lazy(() =>
  import("./ResearchInnovationOutcomesForm")
);
const SustainabilityOutcomesForm = lazy(() =>
  import("./SustainabilityOutcomesForm")
);
const UniquenessImpactForm = lazy(() => import("./UniquenessImpactForm"));
import CheckIcon from "@mui/icons-material/Check";
import { useRouter } from "next/router";
import routes from "@/utils/routes";

// Define per-step validation schemas
const stepSchemas = [
  Yup.object().shape({
    form1Curriculum1: Yup.boolean().required("Please select Yes or No"),
    form1Curriculum1Doc: Yup.object().shape({
      purpose: Yup.string().when("form1Curriculum1", {
        is: true,
        then: (schema) =>
          schema.required("Purpose is required when curriculum is selected"),
        otherwise: (schema) => schema.notRequired(),
      }),
      fileId: Yup.string().when("form1Curriculum1", {
        is: true,
        then: (schema) => schema.required("Please upload a file"),
        otherwise: (schema) => schema.notRequired(),
      }),
      questionId: Yup.string(), // keep as is, since static
      previewUrl: Yup.string(), // optional preview URL
    }),
    form1Curriculum42: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form1Curriculum44: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form1Curriculum45: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),

    form1Curriculum71: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),

    form1Curriculum81: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),

    form1Curriculum4Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form1Curriculum7Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form1Curriculum84: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form1Curriculum6: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),

    form1Curriculum3: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),

    form1Curriculum5: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),

    form1Curriculum2: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
  }),
  Yup.object().shape({
    form2faculty3: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form2faculty9: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form2faculty12: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form2faculty6: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),

    form2faculty4Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form2faculty7Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form2faculty10Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form2faculty13Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
  }),

  Yup.object().shape({
    form1Infrastructure1: Yup.array()
      .length(10, "You must add exactly 11 items Essential form.")
      .of(
        Yup.object().shape({
          // Define the shape of each object in the array, e.g.:
          number: Yup.string().required("Required"),
          details: Yup.string().required("Required"),
        })
      ),

    form1InfrastructureAuxilliary: Yup.array()
      .length(10, "You must add exactly 11 items in Auxilliary form.")
      .of(
        Yup.object().shape({
          // Define the shape of each object in the array, e.g.:
          number: Yup.string().required("Required"),
          details: Yup.string().required("Required"),
        })
      ),

    form1Infrastructure3: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form1Infrastructure5: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form1Infrastructures6: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),

    form1Infrastructure2Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form1Infrastructure4Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form1Infrastructure21: Yup.array().of(
      Yup.object().shape({
        year1: Yup.number()
          .typeError("Year‑1 must be a number")
          .required("Year‑1 is required"),
        year2: Yup.number()
          .typeError("Year‑2 must be a number")
          .required("Year‑2 is required"),
        year3: Yup.number()
          .typeError("Year‑3 must be a number")
          .required("Year‑3 is required"),
      })
    ),

    form1Infrastructure2Year1: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form1Infrastructure2Year2: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form1Infrastructure2Year3: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),

    form1Infrastructure4: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),

    form1Infrastructure42: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
  }),

  Yup.object().shape({
    form1Financial12: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form1Financial14: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form1Financial22: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form1Financial24: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form1Financial3: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().required(),
            // …other document props
          }),
        })
      ),

    form1Financial12Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form1Financial14Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form1Financial21Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form1Financial22Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
  }),

  Yup.object().shape({
    form5Strategy: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),

    form5effectiveUses: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form5AssessmentComponents: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form5LearningDiversitySupport: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),

    form5AcademicGrievanceRedressal: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),

    form5IndustryAcademiaLinkage: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),

    form5AcademicGrievanceRedressal: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form5TeachingDays: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form5ExamToResultDays: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form5ResultToDegreeDays: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form5Learning7Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
  }),

  Yup.object().shape({
    form6Field1: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form6Field2: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form6Field3: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form6Field10: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form6Field11: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form6Field12: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form6Field4: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form6Field5: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),

    form6Field8: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Must be a number")
            .required("Required")
            .min(0, "Cannot be negative"),
          year2: Yup.number()
            .typeError("Must be a number")
            .required("Required")
            .min(0, "Cannot be negative"),
          year3: Yup.number()
            .typeError("Must be a number")
            .required("Required")
            .min(0, "Cannot be negative"),
        })
      )
      .min(1, "At least one row is required")
      .required("Table data is required"),

    form6Field6Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form6Field9Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    // … other fields
  }),

  Yup.object().shape({
    form7Field12: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form7Field1: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form7Field2: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form7Field5: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form7Field6: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form7Field7: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form7Field8: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form7Field9: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form7Field10: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),

    form7Field11: Yup.array()
      .length(6, "You must provide exactly 6 collaboration entries")
      .of(
        Yup.object()
          .shape({
            collaborationId: Yup.string().required(
              "Collaboration ID is required"
            ),

            national: Yup.boolean().required("Please specify if national"),

            international: Yup.boolean().required(
              "Please specify if international"
            ),

            supportingDocuments: Yup.array()
              // conditionally require whenever a checkbox is true
              .when(["national", "international"], {
                is: (national, international) => national || international,
                then: (schema) =>
                  schema
                    .min(1, "At least one supporting document is required")
                    .of(
                      Yup.object().shape({
                        fileId: Yup.string().required("File ID is required"),
                        // …other document fields…
                      })
                    ),
                otherwise: (schema) =>
                  schema
                    // you can still enforce the shape if desired,
                    // but allow an empty array when neither is checked
                    .of(
                      Yup.object().shape({
                        fileId: Yup.string().required("File ID is required"),
                      })
                    ),
              }),
          })
          // optional: still ensure at least one of the two boxes is checked
          .test(
            "at-least-one-checkbox",
            "Please select either national or international",
            (value) => value?.national || value?.international
          )
      ),
  }),

  Yup.object().shape({
    form2Student12: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form2Student13: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form2Student21: Yup.array()
      .of(
        Yup.object().shape({
          higherEducation: Yup.number()
            .typeError("higherEducation must be a number")
            .required("higherEducation is required"),
          placed: Yup.number()
            .typeError("placed must be a number")
            .required("placed is required"),
          entrepreneur: Yup.number()
            .typeError("entrepreneur must be a number")
            .required("entrepreneur is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form2Student23: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1  must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑1 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form2Student3: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form2Student31: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),

    form2Student1Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form2Student2Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form2Student3Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form2Student4Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
  }),

  Yup.object().shape({
    form2External12: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form2External14: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),
    form2External2: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form2External21: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),

    form2External3: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form2External41: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),

    form2External4: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),

    form2External5: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form2External51: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),

    form2External4: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),

    form2External61: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form2External64: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form2External71: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form2External73: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form2External75: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form2External77: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form2External1Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form2External2Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form2External4Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form2External2Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form2External5Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form2External6Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form2External7Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
  }),

  Yup.object().shape({
    form10Field3: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form10Field5: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form10Field7: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form10Field9: Yup.array()
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required"),
        })
      )
      .min(1, "At least one financial year row is required"),

    form10Field11: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form10Field12: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form10Field13: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            fileId: Yup.string().nullable().required("please Upload Document"),
            previewUrl: Yup.string().nullable(),
            // …other document props
          }),
        })
      ),
    form10Field10Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
  }),

  // Form 11 Validations
  Yup.lazy((values) => {
    const institutionalSchema = Yup.object().shape({
      form11IUPartA1: Yup.string().required("This field is required"),
      form11IUPartA2: Yup.string().required("This field is required"),
      form11IUPartA3: Yup.string().required("This field is required"),
      form11IUPartA4: Yup.string().required("This field is required"),
      form11IUPartA5: Yup.string().required("This field is required"),
      form11IUPartASD: Yup.array().min(1, "Please select at least one"),
      form11IUPartB1: Yup.string().required("This field is required"),
      form11IUPartB2: Yup.string().required("This field is required"),
      form11IUPartB3: Yup.string().required("This field is required"),
      form11IUPartB4: Yup.string().required("This field is required"),
      form11IUPartB5: Yup.string().required("This field is required"),
      form11IUPartB6: Yup.string().required("This field is required"),
      form11IUPartB7: Yup.string().required("This field is required"),
      form11IUPartBSD: Yup.array().min(1, "Please select at least one"),
      form11IUPartC1: Yup.string().required("This field is required"),
      form11IUPartC2: Yup.string().required("This field is required"),
      form11IUPartC3: Yup.string().required("This field is required"),
      form11IUPartC4: Yup.string().required("This field is required"),
      form11IUPartC5: Yup.string().required("This field is required"),
      form11IUPartCSD: Yup.array().min(1, "Please select at least one"),
    });

    // schema when Tab 2 is active
    const situatednessSchema = Yup.object().shape({
      form11SPartA1: Yup.string().required("This field is required"),
      form11SPartA2: Yup.string().required("This field is required"),
      form11SPartA3: Yup.string().required("This field is required"),
      // form11SPartA4: Yup.string().required("This field is required"),
      // form11SPartA5: Yup.string().required("This field is required"),
      form11SPartASD: Yup.array().min(1, "Please select at least one"),
      form11SPartB1: Yup.string().required("This field is required"),
      form11SPartB2: Yup.string().required("This field is required"),
      form11SPartB3: Yup.string().required("This field is required"),
      form11SPartB4: Yup.string().required("This field is required"),
      form11SPartB5: Yup.string().required("This field is required"),
      form11SPartB6: Yup.string().required("This field is required"),
      form11SPartBSD: Yup.array().min(1, "Please select at least one"),
      form11SPartC1: Yup.string().required("This field is required"),
      form11SPartC2: Yup.string().required("This field is required"),
      form11SPartC3: Yup.string().required("This field is required"),
      form11SPartC4: Yup.string().required("This field is required"),
      form11SPartC5: Yup.string().required("This field is required"),
      form11SPartCSD: Yup.array().min(1, "Please select at least one"),
    });

    // pick the correct one
    switch (values?.form11AttributeType) {
      case "institutional":
        return institutionalSchema;
      case "situatedness":
        return situatednessSchema;
      default:
        // fallback if no valid tab yet
        return Yup.object().shape({
          form11AttributeType: Yup.string()
            .oneOf(["institutional", "situatedness"])
            .required("Please select Institutional or Situatedness"),
        });
    }
  }),
];

export default function QualityFormContainer() {
  const router = useRouter();
  const { notify } = useNotifier();

  const dispatch = useDispatch();
  const { currentStep, valuesA, valuesB } = useSelector(
    (s) => s.isarqualityform
  );

  const [curriculumFormCount, setCurriculumFormCount] = useState(0);
  const [facultyFormCount, setFacultyFormCount] = useState(0);
  const [infrastructureFormCount, setInfrastructureFormCount] = useState(0);
  const [financialFormCount, setFinancialFormCount] = useState(0);
  const [learningTeachingFormCount, setLearningTeachingFormCount] = useState(0);
  const [extendedFormCount, setExtendedFormCount] = useState(0);
  const [governanceFormCount, setGovernanceFormCount] = useState(0);
  const [studentOutcomesFormCount, setStudentOutcomesFormCount] = useState(0);
  const [researchInnovationFormCount, setResearchInnovationFormCount] =
    useState(0);
  const [sustainabilityFormCount, setSustainabilityFormCount] = useState(0);
  const [uniquenessFormCount, setUniquenessFormCount] = useState(0);

  const sectionRefs = useRef({});

  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  // Group sections under headings
  const sectionGroups = [
    {
      header: "A. Input Attribute",
      sections: [
        {
          key: "curriculum",
          title: "1. Curriculum",
          questions: 8,
          total: curriculumFormCount,
          Form: CurriculumForm,
          setCount: setCurriculumFormCount,
        },
        {
          key: "faculty",
          title: "2. Faculty Resources",
          questions: 3,
          total: facultyFormCount,
          Form: FacultyForm,
          setCount: setFacultyFormCount,
        },
        {
          key: "infrastructure",
          title: "3. Infrastructure",
          questions: 6,
          total: infrastructureFormCount,
          Form: InfrastructureForm,
          setCount: setInfrastructureFormCount,
        },
        {
          key: "financial",
          title: "4. Financial Resources & Management",
          questions: 3,
          total: financialFormCount,
          Form: FinancialResourcesForm,
          setCount: setFinancialFormCount,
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
          total: learningTeachingFormCount,
          Form: LearningTeachingForm,
          setCount: setLearningTeachingFormCount,
        },
        {
          key: "Extended",
          title: "6. Extended Curricular Engagements",
          questions: 7,
          total: extendedFormCount,
          Form: ExtendedCurricularForm,
          setCount: setExtendedFormCount,
        },
        {
          key: "Governance",
          title: "7. Governance & Administration",
          questions: 7,
          total: governanceFormCount,
          Form: GovernanceAdministrationForm,
          setCount: setGovernanceFormCount,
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
          total: studentOutcomesFormCount,
          Form: StudentOutcomesForm,
          setCount: setStudentOutcomesFormCount,
        },
        {
          key: "researchInnovation",
          title: "9. Research & Innovation Outcomes",
          questions: 7,
          total: researchInnovationFormCount,
          Form: ResearchInnovationOutcomesForm,
          setCount: setResearchInnovationFormCount,
        },
        {
          key: "Sustainability",
          title: "10. Sustainability Outcomes including Green Initiatives",
          questions: 7,
          total: sustainabilityFormCount,
          Form: SustainabilityOutcomesForm,
          setCount: setSustainabilityFormCount,
        },
      ],
    },
    {
      header: "D. Extended Attribute",
      sections: [
        {
          key: "uniqueness",
          title: "11. Uniqueness‑Impact/Situatedness",
          questions: 4,
          total: uniquenessFormCount,
          Form: UniquenessImpactForm,
          setCount: setUniquenessFormCount,
        },
      ],
    },
  ];

  const totalSteps = sectionGroups.reduce(
    (sum, grp) => sum + grp.sections.length,
    0
  );

  useEffect(() => {
    // Find which sectionKey corresponds to currentStep
    let count = 0;
    outer: for (const group of sectionGroups) {
      for (const section of group.sections) {
        if (count === currentStep) {
          const node = sectionRefs.current[section.key];
          if (node) {
            node.scrollIntoView({ behavior: "smooth", block: "start" });
          }
          break outer;
        }
        count++;
      }
    }
  }, [currentStep]);

  const submitCurriculumForm1 = async (payload) => {
    try {
      const data = await submitCurriculum(payload, InstId);
      setCurriculumFormCount(8);
      dispatch(setStep(null));
      notify({
        message: `Successfully Sumbimtted`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } catch (error) {
      notify({
        message: `${
          error?.response?.data?.message ||
          error?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "center",
        },
      });
    }
  };

  const submitFacultyResourcesForm2 = async (payload) => {
    try {
      const data = await submitFacultyResources(payload, InstId);
      setFacultyFormCount(3);
      dispatch(setStep(null));
      notify({
        message: `Successfully Sumbimtted`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } catch (error) {
      notify({
        message: `${
          error?.response?.data?.message ||
          error?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "center",
        },
      });
    }
  };

  const submitInfrastructureForm3 = async (payload) => {
    try {
      const data = await submitInfrastructure(payload, InstId);
      setInfrastructureFormCount(6);
      dispatch(setStep(null));
      notify({
        message: `Successfully Sumbimtted`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } catch (error) {
      notify({
        message: `${
          error?.response?.data?.message ||
          error?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "center",
        },
      });
    }
  };

  const submitFinancialResourcesManagementForm4 = async (payload) => {
    try {
      const data = await submitFinancialResourcesManagement(payload, InstId);
      setFinancialFormCount(3);
      dispatch(setStep(null));
      notify({
        message: `Successfully Sumbimtted`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } catch (error) {
      notify({
        message: `${
          error?.response?.data?.message ||
          error?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "center",
        },
      });
    }
  };
  const submitSubmitLearningTeachingForm5 = async (payload) => {
    try {
      const data = await submitLearningTeaching(payload, InstId);
      setLearningTeachingFormCount(7);
      dispatch(setStep(null));
      notify({
        message: `Successfully Sumbimtted`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } catch (error) {
      notify({
        message: `${
          error?.response?.data?.message ||
          error?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "center",
        },
      });
    }
  };

  const submitExtendedCurricularEngagementsForm6 = async (payload) => {
    try {
      const data = await submitExtendedCurricularEngagements(payload, InstId);
      setExtendedFormCount(7);
      dispatch(setStep(null));
      notify({
        message: `Successfully Sumbimtted`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } catch (error) {
      notify({
        message: `${
          error?.response?.data?.message ||
          error?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "center",
        },
      });
    }
  };

  const submitGovernanceAdministrationForm7 = async (payload) => {
    try {
      const data = await submitGovernanceAdministration(payload, InstId);
      setGovernanceFormCount(7);
      dispatch(setStep(null));
      notify({
        message: `Successfully Sumbimtted`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } catch (error) {
      notify({
        message: `${
          error?.response?.data?.message ||
          error?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "center",
        },
      });
    }
  };

  const submitStudentOutcomesForm8 = async (payload) => {
    try {
      const data = await submitStudentOutcomes(payload, InstId);
      setStudentOutcomesFormCount(10);
      dispatch(setStep(null));
      notify({
        message: `Successfully Sumbimtted`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } catch (error) {
      notify({
        message: `${
          error?.response?.data?.message ||
          error?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "center",
        },
      });
    }
  };

  const submitResearchInnovationOutcomesForm9 = async (payload) => {
    try {
      const data = await submitResearchInnovationOutcomes(payload, InstId);
      setResearchInnovationFormCount(7);
      dispatch(setStep(null));
      notify({
        message: `Successfully Sumbimtted`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } catch (error) {
      notify({
        message: `${
          error?.response?.data?.message ||
          error?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "center",
        },
      });
    }
  };

  const submitSustainabilityOutcomesForm10 = async (payload) => {
    try {
      const data = await submitSustainabilityOutcomes(payload, InstId);
      setSustainabilityFormCount(7);
      dispatch(setStep(null));
      notify({
        message: `Successfully Sumbimtted`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } catch (error) {
      notify({
        message: `${
          error?.response?.data?.message ||
          error?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "center",
        },
      });
    }
  };

  const submitUniquenessImpactForm11 = async (payload) => {
    try {
      const data = await submitUniquenessImpact(payload, InstId);
      setUniquenessFormCount(4);
      dispatch(setStep(null));
      notify({
        message: `Successfully Sumbimtted`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
      router.push(routes?.ISAR_UNIVERSITY_STUDENT_DETAILS);
    } catch (error) {
      notify({
        message: `${
          error?.response?.data?.message ||
          error?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "center",
        },
      });
    }
  };

  const handleNext = (stepValues, { setSubmitting }) => {
    if (currentStep == 0) {
      // Curriculum Form
      const form1PayLoad = {
        outcomeBasedCurriculum: {
          id: "1.1",
          supportingDocuments: [stepValues?.form1Curriculum1Doc],
          obeAligned: stepValues?.form1Curriculum1,
          isObeAligned: stepValues?.form1Curriculum1,
        },
        stakeholderParticipation: {
          id: "1.2",
          stakeholderDocuments: stepValues?.form1Curriculum2?.map(
            (item) => item?.documents
          ),
        },
        curriculumFlexibility: {
          id: "1.3",
          flexibilityOptions: [
            {
              optionId: stepValues?.form1Curriculum3?.map((item) =>
                item?.optionId.toString()
              ),
              documents: stepValues?.form1Curriculum3?.map(
                (item) => item?.documents
              ),
            },
          ],
        },
        practicalAndIndustryFocus: {
          id: "1.4",
          skillBasedCoursesCount: stepValues?.form1Curriculum42,
          programsWithProjectsCount: stepValues?.form1Curriculum44,
          totalProgramsCount: stepValues?.form1Curriculum45,
          supportingDocuments: stepValues?.form1Curriculum4Doc,
        },
        skillOrientation: {
          id: "1.5",
          frameworkDocuments: [
            {
              optionId: stepValues?.form1Curriculum5?.map((item) =>
                item?.optionId.toString()
              ),
              documents: stepValues?.form1Curriculum5?.map(
                (item) => item?.documents
              ),
            },
          ],
        },
        indianKnowledgeSystem: {
          id: "1.6",
          promotionMethodDocuments: [
            {
              optionId: stepValues?.form1Curriculum6?.map((item) =>
                item?.optionId.toString()
              ),
              documents: stepValues?.form1Curriculum6?.map(
                (item) => item?.documents
              ),
            },
          ],
        },
        onlineAndBlendedLearning: {
          id: "1.7",
          onlineCoursesCount: stepValues?.form1Curriculum71,
          supportingDocuments: stepValues?.form1Curriculum7Doc,
        },
        curriculumRevision: {
          id: "1.8",
          revisedCoursesCount: stepValues?.form1Curriculum81,
          supportingDocuments: stepValues?.form1Curriculum84,
        },
      };
      submitCurriculumForm1(form1PayLoad);
    } else if (currentStep == 1) {
      // Faculty Resources Form
      const form2PayLoad = {
        facultyQualityDoctoralDto: {
          id: "2.2.1.1",
          teachersWithDoctoralOrEquivalentCount: Number(
            stepValues?.form2faculty3
          ),
          supportingDocuments: stepValues?.form2faculty4Doc,
        },
        facultyQualityExperienceDto: {
          id: "2.2.2.1",
          totalFacultyTeachingExperienceYears: Number(
            stepValues?.form2faculty6
          ),
          supportingDocuments: stepValues?.form2faculty7Doc,
        },
        facultyDevelopmentDto: {
          id: "2.3.1.1",
          teachersInDevelopmentProgramsCount: Number(stepValues?.form2faculty9),
          supportingDocuments: stepValues?.form2faculty10Doc,
        },
        facultyDevelopmentTrainingDto: {
          id: "2.3.2.1",
          facultySponsoredForTrainingCount: Number(stepValues?.form2faculty12),
          supportingDocuments: stepValues?.form2faculty13Doc,
        },
      };
      submitFacultyResourcesForm2(form2PayLoad);
    } else if (currentStep == 2) {
      // Infrastructure Form
      const form3PayLoad = {
        physicalInfrastructure: {
          id: "3.1",
          facilities: [
            ...(stepValues?.form1Infrastructure1 ?? []).map((item, index) => {
              if (index === 3 || index === 4) {
                return {
                  facilityId: index + 1,
                  facilityType: "ESSENTIAL",
                  details: {
                    text: null,
                    capacity: item?.number,
                    facilitiesDescription: item?.details,
                  },
                  booleanValue: {
                    isAvailable: false,
                    details: "",
                  },
                  supportingDocuments: [item?.supportingDocuments],
                };
              } else if (index === 8) {
                return {
                  facilityId: index + 1,
                  facilityType: "ESSENTIAL",
                  details: {
                    text: "",
                    capacity: "",
                    facilitiesDescription: "",
                  },
                  booleanValue: {
                    isAvailable: Boolean(item?.number),
                    details: item?.details,
                  },
                  supportingDocuments: [item?.supportingDocuments],
                };
              } else {
                return {
                  facilityId: index + 1,
                  facilityType: "ESSENTIAL",
                  details: {
                    text: item?.number,
                    capacity: null,
                    facilitiesDescription: item?.details,
                  },
                  booleanValue: { isAvailable: false, details: "" },
                  supportingDocuments: [item?.supportingDocuments],
                };
              }
            }),
            ...(stepValues?.form1InfrastructureAuxilliary ?? []).map(
              (item, index) => {
                if (
                  index === 3 ||
                  index === 4 ||
                  index == 5 ||
                  index == 6 ||
                  index == 7 ||
                  index == 8
                ) {
                  return {
                    facilityId: index + 1,
                    facilityType: "AUXILIARY",
                    details: {
                      text: null,
                      capacity: item?.number,
                      facilitiesDescription: item?.details,
                    },
                    booleanValue: {
                      isAvailable: false,
                      details: "",
                    },
                    supportingDocuments: [item?.supportingDocuments],
                  };
                } else {
                  return {
                    facilityId: index + 1,
                    facilityType: "AUXILIARY",
                    details: {
                      text: item?.number,
                      capacity: null,
                      facilitiesDescription: item?.details,
                    },
                    booleanValue: { isAvailable: false, details: "" },
                    supportingDocuments: [item?.supportingDocuments],
                  };
                }
              }
            ),
          ],
        },
        learningResources: {
          id: "3.2",
          expenditureOnBooks: {
            year1: stepValues?.form1Infrastructure2Year1,
            year2: stepValues?.form1Infrastructure2Year2,
            year3: stepValues?.form1Infrastructure2Year3,
          },
          totalExpenditureExcludingSalary: stepValues?.form1Infrastructure21[0],
          supportingDocuments: stepValues?.form1Infrastructure2Doc,
        },
        researchResources: {
          id: "3.3",
          selectedResourceIds: stepValues?.form1Infrastructure3?.map(
            (item) => item?.optionId
          ),
          otherResourceDetails: stepValues?.form1Infrastructure3Other,
          supportingDocuments: stepValues?.form1Infrastructure3?.map(
            (item) => item?.documents
          ),
        },
        itInfrastructure: {
          id: "3.4",
          totalBandwidthMbps: stepValues?.form1Infrastructure4,
          desktopsLaptopsForStudentsCount: stepValues?.form1Infrastructure42,
          supportingDocuments: stepValues?.form1Infrastructure4Doc,
        },
        divyangjanFriendlyFacilities: {
          id: "3.5",
          selectedFacilityIds: stepValues?.form1Infrastructure5?.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form1Infrastructure5?.map(
            (item) => item?.documents
          ),
        },
        innovationResources: {
          id: "3.6",
          availableResources: stepValues?.form1Infrastructures6?.map(
            (item) => item?.optionId
          ),
          otherResourcesdetails: stepValues?.form1Infrastructures6Other,
          supportingDocuments: stepValues?.form1Infrastructures6?.map(
            (item) => item?.documents
          ),
        },
      };
      submitInfrastructureForm3(form3PayLoad);
    } else if (currentStep == 3) {
      // Financial Resource & Management Form
      const form4PayLoad = {
        capitalData: {
          capitalIncome: {
            id: "4.1.1",
            data: stepValues?.form1Financial12[0],
            supportingDocuments: stepValues?.form1Financial12Doc,
          },
          capitalExpenditure: {
            id: "4.1.2",
            data: stepValues?.form1Financial14[0],
            supportingDocuments: stepValues?.form1Financial14Doc,
          },
        },
        revenueData: {
          revenueIncome: {
            id: "4.2.1",
            data: stepValues?.form1Financial22[0],
            supportingDocuments: stepValues?.form1Financial21Doc,
          },
          revenueExpenditure: {
            id: "4.2.2",
            data: stepValues?.form1Financial24[0],
            supportingDocuments: stepValues?.form1Financial22Doc,
          },
        },
        financialSustainabilityControls: {
          id: "4.3",
          selectedSustainabilityIds: stepValues?.form1Financial3.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form1Financial3.map(
            (item) => item?.documents
          ),
        },
      };
      submitFinancialResourcesManagementForm4(form4PayLoad);
    } else if (currentStep == 4) {
      // Learning & Teaching Form
      const form5PayLoad = {
        pedagogicalApproaches: {
          id: "5.1",
          selectedStrategyIds: stepValues?.form5Strategy.map(
            (item) => item.optionId
          ),
          otherStrategyDetails: stepValues?.form5OtherStrategyDetails,
          supportingDocuments: stepValues?.form5Strategy.map(
            (item) => item.documents
          ),
        },
        learningManagementSystem: {
          id: "5.2",
          effectiveUses: [
            {
              optionId: "string",
              details: "string",
            },
          ],
          supportingDocuments: stepValues?.form5effectiveUses?.map(
            (item) => item?.documents
          ),
          selectedLMSIds: stepValues?.form5effectiveUses?.map(
            (item) => item?.optionId
          ),
        },
        industryAcademiaLinkage: {
          id: "5.3",
          selectedCollaborationIds:
            stepValues?.form5IndustryAcademiaLinkage?.map(
              (item) => item?.optionId
            ),
          supportingDocuments: stepValues?.form5IndustryAcademiaLinkage?.map(
            (item) => item?.documents
          ),
        },
        assessmentComponents: {
          id: "5.4",
          selectedComponentIds: stepValues?.form5AssessmentComponents?.map(
            (item) => item?.optionId
          ),
          otherComponentDetails: stepValues?.form5AssessmentOtherDetails,
          supportingDocuments: stepValues?.form5AssessmentComponents?.map(
            (item) => item?.documents
          ),
        },
        learningDiversitySupport: {
          id: "5.5",
          selectedSupportIds: stepValues?.form5LearningDiversitySupport?.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form5LearningDiversitySupport?.map(
            (item) => item?.documents
          ),
        },
        academicGrievanceRedressal: {
          id: "5.6",
          selectedRedressalIds:
            stepValues?.form5AcademicGrievanceRedressal?.map(
              (item) => item?.optionId
            ),
          supportingDocuments: stepValues?.form5AcademicGrievanceRedressal?.map(
            (item) => item?.documents
          ),
        },
        academicCalendarAdherence: {
          id: "5.7",
          teachingDays: stepValues?.form5TeachingDays[0],
          examToResultDays: stepValues?.form5ExamToResultDays[0],
          resultToDegreeDays: stepValues?.form5ResultToDegreeDays[0],
          supportingDocuments: stepValues?.form5Learning7Doc,
          averageTeachingDays: 0,
          examToResultAvg: 0,
          resultToDegreeAvg: 0,
        },
      };
      submitSubmitLearningTeachingForm5(form5PayLoad);
    } else if (currentStep == 5) {
      // Extended Curricular Engagements Form
      const form6PayLoad = {
        domainRelatedEngagements: {
          id: "6.1",
          selectedActivityIds: stepValues?.form6Field1?.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form6Field1?.map(
            (item) => item?.documents
          ),
        },
        culturalEngagements: {
          id: "6.2",
          selectedActivityIds: stepValues?.form6Field2?.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form6Field2?.map(
            (item) => item?.documents
          ),
        },
        mentalWellbeing: {
          id: "6.3",
          selectedActivityIds: stepValues?.form6Field3?.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form6Field3?.map(
            (item) => item?.documents
          ),
        },
        valueEducation: {
          id: "6.4",
          coursesCount: stepValues?.form6Field4,
          lecturesSeminarsCount: stepValues?.form6Field5,
          supportingDocuments: stepValues?.form6Field6Doc,
        },
        sportsParticipation: {
          id: "6.5",
          percentageOfStudentParticipated: 0,
          participationData: {
            state: stepValues?.form6Field8[0],
            regional: stepValues?.form6Field8[1],
            national: stepValues?.form6Field8[2],
          },
          supportingDocuments: stepValues?.form6Field9Doc,
        },
        communityAndHealth: {
          id: "6.6",
          communityFocus: {
            selectedOptionIds: stepValues?.form6Field10?.map(
              (item) => item?.optionId
            ),
            otherCommunityDetails: stepValues?.form6OtherCommunityDetails,
            supportingDocuments: stepValues?.form6Field10?.map(
              (item) => item?.documents
            ),
          },
          healthRelated: {
            healthRelatedOptionIds: stepValues?.form6Field11?.map(
              (item) => item?.optionId
            ),
            supportingDocuments: stepValues?.form6Field11?.map(
              (item) => item?.documents
            ),
          },
          villageAdopted: {
            supportingDocuments: stepValues?.form6Field12?.map(
              (item) => item?.documents
            ),
            adopted:
              stepValues?.form6Field12?.map((item) => item?.optionId).length >
              0,
          },
        },
      };
      // console.log(form6PayLoad)
      submitExtendedCurricularEngagementsForm6(form6PayLoad);
    } else if (currentStep == 6) {
      // Governance and Administration Form
      const form7Payload = {
        institutionalDevelopmentPlan: {
          id: "7.1",
          selectedPlanFeatureIds: stepValues?.form7Field1.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form7Field1.map(
            (item) => item?.documents
          ),
        },
        effectiveLeadership: {
          id: "7.2",
          leadershipPractices: {
            selectedPracticeIds: stepValues?.form7Field2.map(
              (item) => item?.optionId
            ),
          },
          autonomousCollegesData: {
            autonomousCount: stepValues?.form7Field3,
            totalAffiliatedCount: stepValues?.form7Field4,
            autonomousPercentage: 0,
          },
          supportingDocuments: stepValues?.form7Field2.map(
            (item) => item?.documents
          ),
        },
        qualityAssuranceSystem: {
          id: "7.3",
          selectedFacetIds: stepValues?.form7Field5.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form7Field5.map(
            (item) => item?.documents
          ),
        },
        statutoryCompliance: {
          id: "7.4",
          selectedDisclosureIds: stepValues?.form7Field6.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form7Field6.map(
            (item) => item?.documents
          ),
        },
        employeeWelfare: {
          id: "7.5",
          selectedWelfareIds: stepValues?.form7Field7.map(
            (item) => item?.optionId
          ),
          otherWelfareDetails: stepValues?.form7Field7OtherDetails,
          supportingDocuments: stepValues?.form7Field7.map(
            (item) => item?.documents
          ),
        },
        effortsForEmployability: {
          id: "7.6",
          selectedEmployabilityIds: stepValues?.form7Field8.map(
            (item) => item?.optionId
          ),
          otherEmployabilityDetails: stepValues?.form7Field8OtherDetails,
          supportingDocuments: stepValues?.form7Field8.map(
            (item) => item?.documents
          ),
        },
        grievanceHandling: {
          id: "7.7",
          selectedRedressalCellIds: stepValues?.form7Field9.map(
            (item) => item?.optionId
          ),
          otherCellDetails: stepValues?.form7Field9OtherDetails,
          supportingDocuments: stepValues?.form7Field9.map(
            (item) => item?.documents
          ),
        },
        collaborations: {
          id: "7.9",
          collaborationItems: stepValues?.form7Field11,
        },
        facultyRetention: {
          id: "7.10",
          retentionPercentage: stepValues?.form7Field12,
        },
        egovernance: {
          id: "7.8",
          selectedEgovIds: stepValues?.form7Field10.map(
            (item) => item?.optionId
          ),
          otherEgovDetails: stepValues?.form7Field10OtherDetails,
          supportingDocuments: stepValues?.form7Field10.map(
            (item) => item?.documents
          ),
        },
      };

      submitGovernanceAdministrationForm7(form7Payload);
    } else if (currentStep == 7) {
      // Student Outcomes Form
      const form8Payload = {
        studentEnrollment: {
          id: "8.1",
          studentsAdmitted: stepValues?.form2Student12[0],
          sanctionedSeats: stepValues?.form2Student13[0],
          supportingDocuments: stepValues?.form2Student1Doc,
        },
        graduateProgression: {
          id: "8.2",
          progressionData: {
            year1: stepValues?.form2Student21[0],
            year2: stepValues?.form2Student21[1],
            year3: stepValues?.form2Student21[2],
          },
          studentsGraduated: stepValues?.form2Student23[0],
          supportingDocuments: stepValues?.form2Student2Doc,
        },
        awardsAndRecognitions: {
          id: "8.3",
          academicAwardsCount: stepValues?.form2Student3,
          curricularAndSportsAwardsCount: stepValues?.form2Student31,
          supportingDocuments: stepValues?.form2Student3Doc,
        },
        learningExperienceSurvey: {
          id: "8.4",
          supportingDocuments: stepValues?.form2Student4Doc,
        },
      };
      submitStudentOutcomesForm8(form8Payload);
    } else if (currentStep == 8) {
      // Research & Innovation Outcomes Form
      const form9Payload = {
        externalResearchGrants: {
          id: "9.1",
          projectsCount: stepValues?.form2External12[0],
          grantsReceived: stepValues?.form2External14[0],
          supportingDocuments: stepValues?.form2External1Doc,
        },
        researchPublications: {
          id: "9.2",
          journalAndProceedingsCount: stepValues?.form2External2,
          bookAndChapterCount: stepValues?.form2External21,
          supportingDocuments: stepValues?.form2External2Doc,
        },
        researchQuality: {
          id: "9.3",
          hIndex: stepValues?.form2External3,
          citationIndex: stepValues?.form2External31,
        },
        phdsAwarded: {
          id: "9.4",
          phdsAwardedCount: stepValues?.form2External4,
          recognizedGuidesCount: stepValues?.form2External41,
          supportingDocuments: stepValues?.form2External4Doc,
        },
        researchFellowships: {
          id: "9.5",
          jrfSrfCount: stepValues?.form2External5,
          phdScholarsCount: stepValues?.form2External51,
          supportingDocuments: stepValues?.form2External5Doc,
        },
        intellectualProperty: {
          id: "9.6",
          iprGranted: stepValues?.form2External61[0],
          iprPublished: stepValues?.form2External61[1],
          oerContributed: stepValues?.form2External64[0],
          supportingDocuments: stepValues?.form2External6Doc,
        },
        consultancyAndTraining: {
          id: "9.7",
          consultancy: {
            projectsCount: stepValues?.form2External71[0],
            revenueGenerated: stepValues?.form2External73[0],
          },
          training: {
            programsCount: stepValues?.form2External75[0],
            revenueGenerated: stepValues?.form2External77[0],
          },
          supportingDocuments: stepValues?.form2External7Doc,
        },
      };
      submitResearchInnovationOutcomesForm9(form9Payload);
    } else if (currentStep == 9) {
      // Sustainability Outcomes Form
      const form10Payload = {
        communityActivities: {
          id: "10.1",
          nssNccActivities: {
            activitiesConducted: stepValues?.form10Field3[0],
            studentsParticipated: stepValues?.form10Field5[0],
          },
          collaborationActivities: {
            totalCommunityActivities: stepValues?.form10Field7[0],
            collaborationActivitiesConducted: stepValues?.form10Field9[0],
          },
          supportingDocuments: stepValues?.form10Field10Doc,
        },
        waterAndWasteManagement: {
          id: "10.2",
          selectedMeasureIds: stepValues?.form10Field11?.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form10Field11?.map(
            (item) => item?.documents
          ),
        },
        netZeroProgression: {
          id: "10.3",
          selectedMeasureIds: stepValues?.form10Field12?.map(
            (item) => item?.optionId
          ),
          otherMeasureDetails: stepValues?.form10OtherMeasureDetails,
          supportingDocuments: stepValues?.form10Field12?.map(
            (item) => item?.documents
          ),
        },
        greenAudits: {
          id: "10.4",
          selectedMonitoringIds: stepValues?.form10Field13?.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form10Field13?.map(
            (item) => item?.documents
          ),
        },
      };
      submitSustainabilityOutcomesForm10(form10Payload);
    } else if (currentStep == 10) {
      // Uniqueness & Impact Form
      const isInstitutional =
        stepValues?.form11AttributeType === "institutional";
      const prefix = isInstitutional ? "form11IU" : "form11S";
      const form11Payload = {
        id: "11.1",
        reportAttributeType: stepValues?.form11AttributeType || "",
        entryA: {
          attributeType: stepValues?.form11AttributeType || "",
          title: stepValues?.[`${prefix}PartA1`] || "",
          briefNote: stepValues?.[`${prefix}PartA2`] || "",
          contextOrLimitations: stepValues?.[`${prefix}PartA3`] || "",
          conceptualization: stepValues?.[`${prefix}PartA4`] || "",
          implementationPeriodFrom: stepValues?.[`${prefix}PartA5`] || "",
          implementationPeriodTo: stepValues?.[`${prefix}PartA6`] || "",
          supportingDocuments: stepValues?.[`${prefix}PartASD`] || [],
        },
        entryB: {
          stakeholderOrSituatedness: stepValues?.[`${prefix}PartB1`] || "",
          areasToImproveOrStakeholders: stepValues?.[`${prefix}PartB2`] || "",
          stepsTaken: stepValues?.[`${prefix}PartB3`] || "",
          resources: stepValues?.[`${prefix}PartB4`] || "",
          communication: stepValues?.[`${prefix}PartB5`] || "",
          collaboration: stepValues?.[`${prefix}PartB6`] || "",
          challenges: stepValues?.[`${prefix}PartB7`] || "",
          supportingDocuments: stepValues?.[`${prefix}PartBSD`] || [],
        },
        entryC: {
          successStoriesOrImprovements: stepValues?.[`${prefix}PartC1`] || "",
          plan: stepValues?.[`${prefix}PartC2`] || "",
          impactOrInterventions: stepValues?.[`${prefix}PartC3`] || "",
          commentOrConcerns: stepValues?.[`${prefix}PartC4`] || "",
          details: stepValues?.[`${prefix}PartC5`] || "",
          supportingDocuments: stepValues?.[`${prefix}PartCSD`] || [],
        },
      };
      submitUniquenessImpactForm11(form11Payload);
    }

    setSubmitting(false);

    // dispatch(saveStep(stepValues));
    if (false) {
      // console.log("Final payload:", { ...valuesA, ...stepValues });
    } else {
      // console.log("Final payload:", { ...valuesA, ...stepValues });
      // dispatch(setStep(currentStep + 1));
    }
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
        ...valuesB,
      }}
      validationSchema={stepSchemas[currentStep]}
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
                    ref={(el) => (sectionRefs.current[item.key] = el)}
                  >
                    <Accordion
                      expanded={currentStep === globalIndex}
                      onChange={() =>
                        dispatch(
                          setStep(
                            currentStep === globalIndex ? null : globalIndex
                          )
                        )
                      }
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
                          <Box
                            sx={{
                              display: "flex",
                            }}
                          >
                            {item.questions == item?.total && (
                              <Box
                                sx={{
                                  width: 24,
                                  height: 24,
                                  bgcolor: "#4caf50", // green[500]
                                  borderRadius: 1, // small rounded corners
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                }}
                              >
                                <CheckIcon
                                  sx={{ fontSize: 16, color: "#fff" }}
                                />
                              </Box>
                            )}

                            <Typography
                              sx={{
                                ml: 2,
                              }}
                            >
                              {item.title}
                            </Typography>
                          </Box>

                          {item.questions == item?.total && (
                            <Typography>
                              Answered: {item?.total} / {item.questions}
                            </Typography>
                          )}
                        </Box>
                      </AccordionSummary>

                      <AccordionDetails>
                        <Suspense
                          fallback={<Typography>Loading form…</Typography>}
                        >
                          <FormComponent setCountValue={item?.setCount} />
                        </Suspense>

                        <Box mt={2} display="flex" justifyContent="flex-end">
                          {globalIndex > 0 && (
                            <Button
                              variant="outlined"
                              onClick={() => dispatch(setStep(globalIndex - 1))}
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
                            Save & Next
                          </Button>
                        </Box>
                      </AccordionDetails>
                    </Accordion>
                  </Paper>
                );
              })}
            </Box>
          ))}
        </Form>
      )}
    </Formik>
  );
}
