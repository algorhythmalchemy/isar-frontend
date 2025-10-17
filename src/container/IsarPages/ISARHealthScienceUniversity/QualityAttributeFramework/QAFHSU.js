import React, { lazy, Suspense, useEffect, useRef, useState } from "react";

import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

import CheckIcon from "@mui/icons-material/Check";

import { Form, Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import * as Yup from "yup";

import useNotifier from "@/components/NotifierProvider/useNotifier";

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
} from "../ISARHealthSeienceUniversityAPIServices";

import { useAuth } from "@/context/AuthContext";

import { setHSUniversityStep } from "@/store/isarHSUSlice";

import routes from "@/utils/routes";

// Section A Forms
const CurriculamHSU = lazy(() => import("./CurriculamHSU"));
const FacultyResourcesHSU = lazy(() => import("./FacultyResourcesHSU"));
const InfrastructureHSU = lazy(() => import("./InfrastructureHSU"));
const FinancialResourcesHSU = lazy(() => import("./FinancialResourcesHSU"));
// Section B Forms
const LearningTeachingHSU = lazy(() => import("./LearningAndTeachingHSU"));
const ExtendedCurricularHSU = lazy(() => import("./ExtendedCurricularHSU"));
const GovernanceAndAdministrationHSU = lazy(() =>
  import("./GovernanceAndAdministrationHSU")
);
// Section C Forms
const StudentOutcomesHSU = lazy(() => import("./StudentOutcomesHSU"));
const ResearchAndInnovationHSU = lazy(() =>
  import("./ResearchAndInnovationHSU")
);
const SustainabilityOutcomesHSU = lazy(() =>
  import("./SustainabilityOutcomesHSU")
);
// Section D Form
const UniquenessImpactHSU = lazy(() => import("./UniquenessImpactHSU"));

// Define per-step validation schemas
const stepSchemas = [
  // Form 1 Validations
  Yup.object().shape({
    form1Curriculum1: Yup.boolean().required("Please select Yes or No"),
    // form1Curriculum1Doc: Yup.object().shape({
    //   purpose: Yup.string().when("form1Curriculum1", {
    //     is: true,
    //     then: (schema) =>
    //       schema.required("Purpose is required when curriculum is selected"),
    //     otherwise: (schema) => schema.notRequired(),
    //   }),
    //   fileId: Yup.string().when("form1Curriculum1", {
    //     is: true,
    //     then: (schema) => schema.required("Please upload a file"),
    //     otherwise: (schema) => schema.notRequired(),
    //   }),
    //   questionId: Yup.string(), // keep as is, since static
    //   previewUrl: Yup.string(), // optional preview URL
    // }),
    // form1Curriculum42: Yup.string()
    //   .required("This field is required")
    //   .matches(/^\d+$/, "Only numeric values are allowed"),
    // form1Curriculum44: Yup.string()
    //   .required("This field is required")
    //   .matches(/^\d+$/, "Only numeric values are allowed"),
    // form1Curriculum45: Yup.string()
    //   .required("This field is required")
    //   .matches(/^\d+$/, "Only numeric values are allowed"),
    // form1Curriculum71: Yup.string()
    //   .required("This field is required")
    //   .matches(/^\d+$/, "Only numeric values are allowed"),
    // form1Curriculum81: Yup.string()
    //   .required("This field is required")
    //   .matches(/^\d+$/, "Only numeric values are allowed"),
    // form1Curriculum4Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form1Curriculum7Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form1Curriculum84: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    form1Curriculum6: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          // optionId: Yup.number().required(),
          // documents: Yup.object().shape({
          //   fileId: Yup.string().nullable().required("please Upload Document"),
          //   previewUrl: Yup.string().nullable(),
          // }),
        })
      ),
    form1Curriculum3: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          // optionId: Yup.number().required(),
          // documents: Yup.object().shape({
          //   fileId: Yup.string().nullable().required("please Upload Document"),
          //   previewUrl: Yup.string().nullable(),
          // }),
        })
      ),
    // form1Curriculum5: Yup.array()
    //   .min(1, "Please select at least one option.")
    //   .of(
    //     Yup.object().shape({
    //       // optionId: Yup.number().required(),
    //       // documents: Yup.object().shape({
    //       //   fileId: Yup.string().nullable().required("please Upload Document"),
    //       //   previewUrl: Yup.string().nullable(),
    //       // }),
    //     })
    //   ),
    form1Curriculum2: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          // optionId: Yup.number().required(),
          // documents: Yup.object().shape({
          //   fileId: Yup.string().nullable().required("please Upload Document"),
          //   previewUrl: Yup.string().nullable(),
          // }),
        })
      ),
  }),
  // Form 2 Validations
  Yup.object().shape({
    form2Faculty3: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form2Faculty10: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form2Faculty12: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form2Faculty6: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    // form2Faculty4Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form2Faculty7Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form2Faculty10Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form2Faculty13Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
  }),
  // Form 3 Validations
  Yup.object().shape({
    // form3Infrastructure1: Yup.array()
    //   .length(12, "You must add exactly 12 items Essential form.")
    //   .of(
    //     Yup.object().shape({
    //       // Define the shape of each object in the array, e.g.:
    //       number: Yup.string().required("Required"),
    //       details: Yup.string().required("Required"),
    //     })
    //   ),
    // form3InfrastructureAuxilliary: Yup.array()
    //   .length(8, "You must add exactly 9 items in Auxilliary form.")
    //   .of(
    //     Yup.object().shape({
    //       // Define the shape of each object in the array, e.g.:
    //       number: Yup.string().required("Required"),
    //       details: Yup.string().required("Required"),
    //     })
    //   ),
    form3Infrastructure3: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          // optionId: Yup.number().required(),
          // documents: Yup.object().shape({
          //   fileId: Yup.string().nullable().required("please Upload Document"),
          //   previewUrl: Yup.string().nullable(),
          // }),
        })
      ),
    form3Infrastructure5: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          // optionId: Yup.number().required(),
          // documents: Yup.object().shape({
          //   fileId: Yup.string().nullable().required("please Upload Document"),
          //   previewUrl: Yup.string().nullable(),
          // }),
        })
      ),
    form3Infrastructures6: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          // optionId: Yup.number().required(),
          // documents: Yup.object().shape({
          //   fileId: Yup.string().nullable().required("please Upload Document"),
          //   previewUrl: Yup.string().nullable(),
          // }),
        })
      ),
    // form3Infrastructure2Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form3Infrastructure4Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    form3Infrastructure21: Yup.array().of(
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
    // form3Infrastructure2Year1: Yup.string()
    //   .required("This field is required")
    //   .matches(/^\d+$/, "Only numeric values are allowed"),
    // form3Infrastructure2Year2: Yup.string()
    //   .required("This field is required")
    //   .matches(/^\d+$/, "Only numeric values are allowed"),
    // form3Infrastructure2Year3: Yup.string()
    //   .required("This field is required")
    //   .matches(/^\d+$/, "Only numeric values are allowed"),
    form3Infrastructure4: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form3Infrastructure42: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
  }),
  // Form 4 Validations
  Yup.object().shape({
    form4Financial12: Yup.array()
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
    form4Financial14: Yup.array()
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
    form4Financial22: Yup.array()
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
    form4Financial24: Yup.array()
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
    form4Financial3: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          // optionId: Yup.number().required(),
          // documents: Yup.object().shape({
          //   fileId: Yup.string().nullable().required("please Upload Document"),
          //   previewUrl: Yup.string().required(),
          // }),
        })
      ),
    // form4Financial12Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form4Financial14Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form4Financial21Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form4Financial22Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
  }),
  // Form 5 Validations
  Yup.object().shape({
    form5Strategy: Yup.array().min(1, "Please select at least one option.").of(
      Yup.object().shape({
        // optionId: Yup.number().required(),
        // documents: Yup.object().shape({
        //   fileId: Yup.string().nullable().required("please Upload Document"),
        //   previewUrl: Yup.string().nullable(),
        // }),
      })
    ),
    form5EffectiveUses: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          // optionId: Yup.number().required(),
          // documents: Yup.object().shape({
          //   fileId: Yup.string().nullable().required("please Upload Document"),
          //   previewUrl: Yup.string().nullable(),
          // }),
        })
      ),
    form5AssessmentComponents: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          // optionId: Yup.number().required(),
          // documents: Yup.object().shape({
          //   fileId: Yup.string().nullable().required("please Upload Document"),
          //   previewUrl: Yup.string().nullable(),
          // }),
        })
      ),
    form5LearningDiversitySupport: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          // optionId: Yup.number().required(),
          // documents: Yup.object().shape({
          //   fileId: Yup.string().nullable().required("please Upload Document"),
          //   previewUrl: Yup.string().nullable(),
          // }),
        })
      ),
    form5AcademicGrievanceRedressal: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          // optionId: Yup.number().required(),
          // documents: Yup.object().shape({
          //   fileId: Yup.string().nullable().required("please Upload Document"),
          //   previewUrl: Yup.string().nullable(),
          // }),
        })
      ),
    form5IndustryAcademiaLinkage: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          // optionId: Yup.number().required(),
          // documents: Yup.object().shape({
          //   fileId: Yup.string().nullable().required("please Upload Document"),
          //   previewUrl: Yup.string().nullable(),
          // }),
        })
      ),
    form5AcademicGrievanceRedressal: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          // optionId: Yup.number().required(),
          // documents: Yup.object().shape({
          //   fileId: Yup.string().nullable().required("please Upload Document"),
          //   previewUrl: Yup.string().nullable(),
          // }),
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
    // form5Learning7Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
  }),
  // Form 6 Validations
  Yup.object().shape({
    form6Field1: Yup.array().min(1, "Please select at least one option.").of(
      Yup.object().shape({
        // optionId: Yup.number().required(),
        // documents: Yup.object().shape({
        //   fileId: Yup.string().nullable().required("please Upload Document"),
        //   previewUrl: Yup.string().nullable(),
        // }),
      })
    ),
    form6Field2: Yup.array().min(1, "Please select at least one option.").of(
      Yup.object().shape({
        // optionId: Yup.number().required(),
        // documents: Yup.object().shape({
        //   fileId: Yup.string().nullable().required("please Upload Document"),
        //   previewUrl: Yup.string().nullable(),
        // }),
      })
    ),
    form6Field3: Yup.array().min(1, "Please select at least one option.").of(
      Yup.object().shape({
        // optionId: Yup.number().required(),
        // documents: Yup.object().shape({
        //   fileId: Yup.string().nullable().required("please Upload Document"),
        //   previewUrl: Yup.string().nullable(),
        // }),
      })
    ),
    form6Field10: Yup.array().min(1, "Please select at least one option.").of(
      Yup.object().shape({
        // optionId: Yup.number().required(),
        // documents: Yup.object().shape({
        //   fileId: Yup.string().nullable().required("please Upload Document"),
        //   previewUrl: Yup.string().nullable(),
        // }),
      })
    ),
    form6Field11: Yup.array().min(1, "Please select at least one option.").of(
      Yup.object().shape({
        // optionId: Yup.number().required(),
        // documents: Yup.object().shape({
        //   fileId: Yup.string().nullable().required("please Upload Document"),
        //   previewUrl: Yup.string().nullable(),
        // }),
      })
    ),
    // form6Field12: Yup.array().min(1, "Please select at least one option.").of(
    //   Yup.object().shape({
    //     // optionId: Yup.number().required(),
    //     // documents: Yup.object().shape({
    //     //   fileId: Yup.string().nullable().required("please Upload Document"),
    //     //   previewUrl: Yup.string().nullable(),
    //     // }),
    //   })
    // ),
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
    // form6Field6Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form6Field9Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
  }),
  // Form 7 Validations
  Yup.object().shape({
    form7Field1: Yup.array().min(1, "Please select at least one option.").of(
      Yup.object().shape({
        // optionId: Yup.number().required(),
        // documents: Yup.object().shape({
        //   fileId: Yup.string().nullable().required("please Upload Document"),
        //   previewUrl: Yup.string().nullable(),
        // }),
      })
    ),
    form7Field2: Yup.array().min(1, "Please select at least one option.").of(
      Yup.object().shape({
        // optionId: Yup.number().required(),
        // documents: Yup.object().shape({
        //   fileId: Yup.string().nullable().required("please Upload Document"),
        //   previewUrl: Yup.string().nullable(),
        // }),
      })
    ),
    form7Field5: Yup.array().min(1, "Please select at least one option.").of(
      Yup.object().shape({
        // optionId: Yup.number().required(),
        // documents: Yup.object().shape({
        //   fileId: Yup.string().nullable().required("please Upload Document"),
        //   previewUrl: Yup.string().nullable(),
        // }),
      })
    ),
    form7Field6: Yup.array().min(1, "Please select at least one option.").of(
      Yup.object().shape({
        // optionId: Yup.number().required(),
        // documents: Yup.object().shape({
        //   fileId: Yup.string().nullable().required("please Upload Document"),
        //   previewUrl: Yup.string().nullable(),
        // }),
      })
    ),
    form7Field7: Yup.array().min(1, "Please select at least one option.").of(
      Yup.object().shape({
        // optionId: Yup.number().required(),
        // documents: Yup.object().shape({
        //   fileId: Yup.string().nullable().required("please Upload Document"),
        //   previewUrl: Yup.string().nullable(),
        // }),
      })
    ),
    form7Field8: Yup.array().min(1, "Please select at least one option.").of(
      Yup.object().shape({
        // optionId: Yup.number().required(),
        // documents: Yup.object().shape({
        //   fileId: Yup.string().nullable().required("please Upload Document"),
        //   previewUrl: Yup.string().nullable(),
        // }),
      })
    ),
    form7Field9: Yup.array().min(1, "Please select at least one option.").of(
      Yup.object().shape({
        // optionId: Yup.number().required(),
        // documents: Yup.object().shape({
        //   fileId: Yup.string().nullable().required("please Upload Document"),
        //   previewUrl: Yup.string().nullable(),
        // }),
      })
    ),
    form7Field10: Yup.array().min(1, "Please select at least one option.").of(
      Yup.object().shape({
        // optionId: Yup.number().required(),
        // documents: Yup.object().shape({
        //   fileId: Yup.string().nullable().required("please Upload Document"),
        //   previewUrl: Yup.string().nullable(),
        // }),
      })
    ),
    // form7Field11: Yup.array()
    //   .length(6, "You must provide exactly 6 collaboration entries")
    //   .of(
    //     Yup.object()
    //       .shape({
    //         collaborationId: Yup.string().required(
    //           "Collaboration ID is required"
    //         ),
    //         national: Yup.boolean().required("Please specify if national"),
    //         international: Yup.boolean().required(
    //           "Please specify if international"
    //         ),
    //         supportingDocuments: Yup.array()
    //           // conditionally require whenever a checkbox is true
    //           .when(["national", "international"], {
    //             is: (national, international) => national || international,
    //             then: (schema) =>
    //               schema
    //                 .min(1, "At least one supporting document is required")
    //                 .of(
    //                   Yup.object().shape({
    //                     fileId: Yup.string().required("File ID is required"),
    //                   })
    //                 ),
    //             otherwise: (schema) =>
    //               schema
    //                 // you can still enforce the shape if desired,
    //                 // but allow an empty array when neither is checked
    //                 .of(
    //                   Yup.object().shape({
    //                     fileId: Yup.string().required("File ID is required"),
    //                   })
    //                 ),
    //           }),
    //       })
    //       // optional: still ensure at least one of the two boxes is checked
    //       .test(
    //         "at-least-one-checkbox",
    //         "Please select either national or international",
    //         (value) => value?.national || value?.international
    //       )
    //   ),
  }),
  // Form 8 Validations
  Yup.object().shape({
    form8Student12: Yup.array()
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
    form8Student13: Yup.array()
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
    form8Student21: Yup.array()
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
    form8Student23: Yup.array()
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
    form8Student3: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form8Student31: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    // form8Student1Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form8Student2Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form8Student3Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form8Student4Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
  }),
  // Form 9 Validations
  Yup.object().shape({
    form9External12: Yup.array()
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
    form9External14: Yup.array()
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
    form9External2: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form9External21: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form9External3: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form9External41: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form9External4: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    // form9External5: Yup.string()
    //   .required("This field is required")
    //   .matches(/^\d+$/, "Only numeric values are allowed"),
    // form9External51: Yup.string()
    //   .required("This field is required")
    //   .matches(/^\d+$/, "Only numeric values are allowed"),
    form9External4: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form9External61: Yup.array()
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
    form9External64: Yup.array()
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
    form9External71: Yup.array()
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
    form9External73: Yup.array()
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
    form9External75: Yup.array()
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
    form9External77: Yup.array()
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
    // form9External1Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form9External2Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form9External4Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form9External2Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form9External5Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form9External6Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form9External7Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
  }),
  // Form 10 Validations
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
    form10Field11: Yup.array().min(1, "Please select at least one option.").of(
      Yup.object().shape({
        // optionId: Yup.number().required(),
        // documents: Yup.object().shape({
        //   fileId: Yup.string().nullable().required("please Upload Document"),
        //   previewUrl: Yup.string().nullable(),
        // }),
      })
    ),
    form10Field12: Yup.array().min(1, "Please select at least one option.").of(
      Yup.object().shape({
        // optionId: Yup.number().required(),
        // documents: Yup.object().shape({
        //   fileId: Yup.string().nullable().required("please Upload Document"),
        //   previewUrl: Yup.string().nullable(),
        // }),
      })
    ),
    form10Field13: Yup.array().min(1, "Please select at least one option.").of(
      Yup.object().shape({
        // optionId: Yup.number().required(),
        // documents: Yup.object().shape({
        //   fileId: Yup.string().nullable().required("please Upload Document"),
        //   previewUrl: Yup.string().nullable(),
        // }),
      })
    ),
    // form10Field10Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
  }),
  // Form 11 Validations
  Yup.lazy((values) => {
    const institutionalSchema = Yup.object().shape({
      form11IUPartA1: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11IUPartA2: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11IUPartA3: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11IUPartA4: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11IUPartA5: Yup.string().required("This field is required"),
      form11IUPartASD: Yup.array().min(1, "Please select at least one"),
      form11IUPartB1: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11IUPartB2: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11IUPartB3: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11IUPartB4: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11IUPartB5: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11IUPartB6: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11IUPartB7: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11IUPartBSD: Yup.array().min(1, "Please select at least one"),
      form11IUPartC1: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11IUPartC2: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11IUPartC3: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11IUPartC4: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11IUPartC5: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11IUPartCSD: Yup.array().min(1, "Please select at least one"),
    });

    // schema when Tab 2 is active
    const situatednessSchema = Yup.object().shape({
      form11SPartA1: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11SPartA2: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11SPartA3: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      // form11SPartA4: Yup.string().required("This field is required"),
      // form11SPartA5: Yup.string().required("This field is required"),
      form11SPartASD: Yup.array().min(1, "Please select at least one"),
      form11SPartB1: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11SPartB2: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11SPartB3: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11SPartB4: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11SPartB5: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11SPartB6: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11SPartBSD: Yup.array().min(1, "Please select at least one"),
      form11SPartC1: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11SPartC2: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11SPartC3: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11SPartC4: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
      form11SPartC5: Yup.string()
        .required("This field is required")
        .min(5, "Minimum 5 characters required")
        .max(500, "Maximum 500 characters allowed"),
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

const QAFHSU = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;
  const { notify } = useNotifier();
  const router = useRouter();

  const { HSUniversityCurrentStep, valuesA } = useSelector(
    (s) => s.isarhsuform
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

  const [openConfirmDialog, setOpenConfirmDialog] = useState(false);

  // Group sections under headings
  const sectionGroups = [
    {
      header: t("A. Input Attribute"),
      sections: [
        {
          key: "curriculum",
          statusKey: "curriculum",
          title: t("1. Curriculum"),
          questions: 8,
          form: CurriculamHSU,
          total: curriculumFormCount,
          setCount: setCurriculumFormCount,
        },
        {
          key: "faculty",
          statusKey: "faculty_resources",
          title: t("2. Faculty Resources"),
          questions: 3,
          form: FacultyResourcesHSU,
          total: facultyFormCount,
          setCount: setFacultyFormCount,
        },
        {
          key: "infrastructure",
          statusKey: "infrastructure",
          title: t("3. Infrastructure"),
          questions: 6,
          form: InfrastructureHSU,
          total: infrastructureFormCount,
          setCount: setInfrastructureFormCount,
        },
        {
          key: "financial",
          statusKey: "financial_resources",
          title: t("4. Financial Resources & Management"),
          questions: 4,
          form: FinancialResourcesHSU,
          total: financialFormCount,
          setCount: setFinancialFormCount,
        },
      ],
    },
    {
      header: t("B. Process Attribute"),
      sections: [
        {
          key: "learningTeaching",
          statusKey: "learning_teaching",
          title: t("5. Learning & Teaching"),
          questions: 7,
          form: LearningTeachingHSU,
          total: learningTeachingFormCount,
          setCount: setLearningTeachingFormCount,
        },
        {
          key: "extendedCurricular",
          statusKey: "extended_curricular",
          title: t("6. Extended Curricular Engagements"),
          questions: 6,
          form: ExtendedCurricularHSU,
          total: extendedFormCount,
          setCount: setExtendedFormCount,
        },
        {
          key: "Governance",
          statusKey: "governance_administration",
          title: t("7. Governance & Administration"),
          questions: 11,
          form: GovernanceAndAdministrationHSU,
          total: governanceFormCount,
          setCount: setGovernanceFormCount,
        },
      ],
    },
    {
      header: t("C. Outcome Attribute"),
      sections: [
        {
          key: "studentOutcomes",
          statusKey: "student_outcomes",
          title: t("8. Student Outcomes"),
          questions: 3,
          form: StudentOutcomesHSU,
          total: studentOutcomesFormCount,
          setCount: setStudentOutcomesFormCount,
        },
        {
          key: "researchInnovationOutcomes",
          statusKey: "research_innovation",
          title: t("9. Research & Innovation Outcomes"),
          questions: 6,
          form: ResearchAndInnovationHSU,
          total: researchInnovationFormCount,
          setCount: setResearchInnovationFormCount,
        },
        {
          key: "sustainabilityOutcomes",
          statusKey: "sustainability_outcomes",
          title: t("10. Sustainability Outcomes including Green Initiatives"),
          questions: 4,
          form: SustainabilityOutcomesHSU,
          total: sustainabilityFormCount,
          setCount: setSustainabilityFormCount,
        },
      ],
    },
    // {
    //   header: t("D. Extended Attribute"),
    //   sections: [
    //     {
    //       key: "uniquenessImpact",
    //       statusKey: "uniqueness",
    //       title: t("11. Uniqueness‑Impact/Situatedness"),
    //       questions: 1,
    //       form: UniquenessImpactHSU,
    //       total: uniquenessFormCount,
    //       setCount: setUniquenessFormCount,
    //     },
    //   ],
    // },
  ];

  const totalSections = sectionGroups.reduce(
    (sum, group) => sum + group.sections.length,
    0
  );

  useEffect(() => {
    // Find which sectionKey corresponds to HSUniversityCurrentStep
    let count = 0;
    outer: for (const group of sectionGroups) {
      for (const section of group.sections) {
        if (count === HSUniversityCurrentStep) {
          const node = sectionRefs.current[section.key];
          if (node) {
            node.scrollIntoView({ behavior: "smooth", block: "start" });
          }
          break outer;
        }
        count++;
      }
    }
  }, [HSUniversityCurrentStep]);

  const [checkQAFStatus, setCheckQAFStatus] = useState({
    curriculum: false,
    faculty_resources: false,
    infrastructure: false,
    financial_resources: false,
    learning_teaching: false,
    extended_curricular: false,
    governance_administration: false,
    student_outcomes: false,
    research_innovation: false,
    sustainability_outcomes: false,
    // uniqueness: false,
  });

  const handleFormLoadComplete = (statusKey) => {
    setCheckQAFStatus((prev) => ({ ...prev, [statusKey]: true }));
  };

  const submitCurriculumForm1 = async (payload) => {
    try {
      const res = await submitCurriculum(payload, InstId);
      if (res) {
        setCurriculumFormCount(8);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({ ...prev, curriculum: true }));
      }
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
      const res = await submitFacultyResources(payload, InstId);
      if (res) {
        setFacultyFormCount(3);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({ ...prev, faculty_resources: true }));
      }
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
      const res = await submitInfrastructure(payload, InstId);
      if (res) {
        setInfrastructureFormCount(6);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({ ...prev, infrastructure: true }));
      }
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

  const submitFinancialResourcesForm4 = async (payload) => {
    try {
      const res = await submitFinancialResourcesManagement(payload, InstId);
      if (res) {
        setFinancialFormCount(4);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({ ...prev, financial_resources: true }));
      }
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

  const submitLearningTeachingForm5 = async (payload) => {
    try {
      const res = await submitLearningTeaching(payload, InstId);
      if (res) {
        setLearningTeachingFormCount(7);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({ ...prev, learning_teaching: true }));
      }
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

  const submitExtendedCurricularForm6 = async (payload) => {
    try {
      const res = await submitExtendedCurricularEngagements(payload, InstId);
      if (res) {
        setExtendedFormCount(6);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({ ...prev, extended_curricular: true }));
      }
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
      const res = await submitGovernanceAdministration(payload, InstId);
      if (res) {
        setGovernanceFormCount(11);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({
          ...prev,
          governance_administration: true,
        }));
      }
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
      const res = await submitStudentOutcomes(payload, InstId);
      if (res) {
        setStudentOutcomesFormCount(3);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({ ...prev, student_outcomes: true }));
      }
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
      const res = await submitResearchInnovationOutcomes(payload, InstId);
      if (res) {
        setResearchInnovationFormCount(6);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({ ...prev, research_innovation: true }));
      }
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
      const res = await submitSustainabilityOutcomes(payload, InstId);
      if (res) {
        setSustainabilityFormCount(4);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({
          ...prev,
          sustainability_outcomes: true,
        }));
        router.push(routes?.HOME);
      }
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

  // const submitUniquenessImpactForm11 = async (payload) => {
  //   try {
  //     const res = await submitUniquenessImpact(payload, InstId);
  //     if (res) {
  //       setUniquenessFormCount(1);
  //       dispatch(setHSUniversityStep(null));
  //       notify({
  //         message: res?.message || "Submitted Successfully",
  //         variant: "success",
  //         anchorOrigin: {
  //           vertical: "top",
  //           horizontal: "right",
  //         },
  //       });
  //       // router.push(routes?.ISAR_HS_UNIVERSITY_STUDENT_DETAILS);
  //       setCheckQAFStatus((prev) => ({ ...prev, uniqueness: true }));
  //       setIsSubmitted(true);
  //     }
  //   } catch (error) {
  //     notify({
  //       message: `${
  //         error?.response?.data?.message ||
  //         error?.message ||
  //         "An unexpected server error occurred."
  //       }`,
  //       variant: "error",
  //       anchorOrigin: {
  //         vertical: "bottom",
  //         horizontal: "center",
  //       },
  //     });
  //   }
  // };

  const handleNext = (stepValues, { setSubmitting }) => {
    if (HSUniversityCurrentStep == 0) {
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
        // practicalAndIndustryFocus: {
        //   id: "1.4",
        //   skillBasedCoursesCount: stepValues?.form1Curriculum42,
        //   programsWithProjectsCount: stepValues?.form1Curriculum44,
        //   totalProgramsCount: stepValues?.form1Curriculum45,
        //   supportingDocuments: stepValues?.form1Curriculum4Doc,
        // },
        skillOrientation: {
          id: "1.4",
          frameworkDocuments: [
            {
              optionId: stepValues?.form1Curriculum4?.map((item) =>
                item?.optionId.toString()
              ),
              documents: stepValues?.form1Curriculum4?.map(
                (item) => item?.documents
              ),
            },
          ],
        },
        indianKnowledgeSystem: {
          id: "1.5",
          promotionMethodDocuments: [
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
        onlineAndBlendedLearning: {
          id: "1.6",
          onlineCoursesCount: stepValues?.form1Curriculum61,
          supportingDocuments: stepValues?.form1Curriculum6Doc,
        },
        inclusionCrossCutting: {
          id: "1.7",
          inclusionCrossCuttingDocuments: [
            {
              optionId: stepValues?.form1Curriculum7?.map((item) =>
                item?.optionId.toString()
              ),
              documents: stepValues?.form1Curriculum7?.map(
                (item) => item?.documents
              ),
            },
          ],
        },
        curricularEnrichment: {
          id: "1.8",
          curricularEnrichmentDocuments: [
            {
              optionId: stepValues?.form1Curriculum8?.map((item) =>
                item?.optionId.toString()
              ),
              documents: stepValues?.form1Curriculum8?.map(
                (item) => item?.documents
              ),
            },
          ],
        },
      };
      submitCurriculumForm1(form1PayLoad);
    } else if (HSUniversityCurrentStep == 1) {
      // Faculty Resources Form
      const form2PayLoad = {
        facultyQualityDoctoralDto: {
          id: "2.2.1.1",
          teachersWithDoctoralOrEquivalentCount: Number(
            stepValues?.form2Faculty3
          ),
          supportingDocuments: stepValues?.form2Faculty4Doc,
        },
        facultyQualityExperienceDto: {
          id: "2.2.2.1",
          totalFacultyTeachingExperienceYears: Number(
            stepValues?.form2Faculty6
          ),
          supportingDocuments: stepValues?.form2Faculty7Doc,
        },
        experienceSocieties: {
          id: "2.2.3.1",
          numberSociety: stepValues?.form2Faculty7,
        },
        facultyDevelopmentDto: {
          id: "2.3.1.1",
          teachersInDevelopmentProgramsCount: Number(
            stepValues?.form2Faculty10
          ),
          supportingDocuments: stepValues?.form2Faculty10Doc,
        },
        facultyDevelopmentTrainingDto: {
          id: "2.3.2.1",
          facultySponsoredForTrainingCount: Number(stepValues?.form2Faculty12),
          supportingDocuments: stepValues?.form2Faculty13Doc,
        },
      };
      submitFacultyResourcesForm2(form2PayLoad);
    } else if (HSUniversityCurrentStep == 2) {
      // Infrastructure Form
      // --- Transformation Logic for Clinical Materials Data ---

      // 1. Hospital Data Transformation
      const hospitalData = stepValues?.form3InfrastructuresCM3 ?? {};
      const patientStatisticsPayload = [];
      const radiologicalInvestigationsPayload = [];

      Object.entries(hospitalData).forEach(([label, data]) => {
        if (!data || typeof data.year1 === "undefined") return;
        if (typeof data.year1 === "object" && data.year1 !== null) {
          radiologicalInvestigationsPayload.push({
            item: label,
            year1: data.year1,
            year2: data.year2,
            year3: data.year3,
          });
        } else {
          patientStatisticsPayload.push({
            item: label,
            year1: data.year1,
            year2: data.year2,
            year3: data.year3,
          });
        }
      });

      // 2. Laboratory Data Transformation (NEW)
      const labData = stepValues?.form3InfrastructuresCM4 ?? {};
      const laboratoryInvestigationsPayload = [];

      Object.entries(labData).forEach(([label, data]) => {
        if (!data || typeof data.year1 === "undefined") return;
        // This table's data always has the nested year structure
        laboratoryInvestigationsPayload.push({
          item: label,
          year1: data.year1,
          year2: data.year2,
          year3: data.year3,
        });
      });

      // --- Final Payload Assembly ---
      const form3PayLoad = {
        physicalInfrastructure: {
          id: "3.1",
          facilities: [
            ...(stepValues?.form3Infrastructure1 ?? []).map((item, index) => {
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
                    text: null,
                    capacity: item?.number,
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
            ...(stepValues?.form3InfrastructureAuxilliary ?? []).map(
              (item, index) => {
                if ([3, 4, 5, 6, 7, 8].includes(index)) {
                  return {
                    facilityId: index + 11,
                    facilityType: "AUXILIARY",
                    details: {
                      text: null,
                      capacity: item?.number,
                      facilitiesDescription: item?.details,
                    },
                    booleanValue: { isAvailable: false, details: "" },
                    supportingDocuments: [item?.supportingDocuments],
                  };
                } else {
                  return {
                    facilityId: index + 11,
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
          expenditureOnBooks: stepValues?.form3Infrastructure22[0],
          totalExpenditureExcludingSalary: stepValues?.form3Infrastructure21[0],
          supportingDocuments: stepValues?.form3Infrastructure2Doc,
          clinicalMaterials: {
            id: "3.2.2",
            patientStatistics: patientStatisticsPayload,
            radiologicalInvestigations: radiologicalInvestigationsPayload,
          },
          laboratoryInvestigations: {
            id: "3.2.3",
            data: laboratoryInvestigationsPayload,
          },
        },
        researchResources: {
          id: "3.3",
          selectedResourceIds: stepValues?.form3Infrastructure3?.map(
            (item) => item?.optionId
          ),
          otherResourceDetails: stepValues?.form3Infrastructure3Other,
          supportingDocuments: stepValues?.form3Infrastructure3?.map(
            (item) => item?.documents
          ),
        },
        itInfrastructure: {
          id: "3.4",
          totalBandwidthMbps: stepValues?.form3Infrastructure4,
          studentComputerRatio: stepValues?.form3Infrastructure41,
          desktopsLaptopsForStudentsCount: stepValues?.form3Infrastructure42,
          telemedicine: stepValues?.form3Infrastructure43,
          supportingDocuments: stepValues?.form3Infrastructure4Doc,
        },
        divyangjanFriendlyFacilities: {
          id: "3.5",
          selectedFacilityIds: stepValues?.form3Infrastructure5?.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form3Infrastructure5?.map(
            (item) => item?.documents
          ),
        },
        innovationResources: {
          id: "3.6",
          availableResources: stepValues?.form3Infrastructures6?.map(
            (item) => item?.optionId
          ),
          otherResourcesdetails: stepValues?.form3Infrastructures6Other,
          supportingDocuments: stepValues?.form3Infrastructures6?.map(
            (item) => item?.documents
          ),
        },
      };
      submitInfrastructureForm3(form3PayLoad);
    } else if (HSUniversityCurrentStep == 3) {
      // Financial Resource & Management Form
      const form4PayLoad = {
        capitalData: {
          capitalIncome: {
            id: "4.1.1",
            data: stepValues?.form4Financial12[0],
            supportingDocuments: stepValues?.form4Financial12Doc,
          },
          capitalExpenditure: {
            id: "4.1.2",
            data: stepValues?.form4Financial14[0],
            supportingDocuments: stepValues?.form4Financial14Doc,
          },
        },
        revenueData: {
          revenueIncome: {
            id: "4.2.1",
            data: stepValues?.form4Financial22[0],
            supportingDocuments: stepValues?.form4Financial21Doc,
          },
          revenueExpenditure: {
            id: "4.2.2",
            data: stepValues?.form4Financial24[0],
            supportingDocuments: stepValues?.form4Financial22Doc,
          },
        },
        financialSustainabilityControls: {
          id: "4.3",
          selectedSustainabilityIds: stepValues?.form4Financial3.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form4Financial3.map(
            (item) => item?.documents
          ),
        },
      };
      submitFinancialResourcesForm4(form4PayLoad);
    } else if (HSUniversityCurrentStep == 4) {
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
          supportingDocuments: stepValues?.form5EffectiveUses?.map(
            (item) => item?.documents
          ),
          selectedLMSIds: stepValues?.form5EffectiveUses?.map(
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
      submitLearningTeachingForm5(form5PayLoad);
    } else if (HSUniversityCurrentStep == 5) {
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
            supportingDocuments: stepValues?.form6Field12,
            // ?.map(
            //   (item) => item?.documents
            // ),
            adopted: stepValues?.form6Field12,
            // ?.map((item) => item?.optionId).length >
            // 0,
          },
          teachinghospital: {
            teachinghospitalOptionIds: stepValues?.form6Field13?.map(
              (item) => item?.optionId
            ),
            supportingDocuments: stepValues?.form6Field13?.map(
              (item) => item?.documents
            ),
          },
        },
      };
      submitExtendedCurricularForm6(form6PayLoad);
    } else if (HSUniversityCurrentStep == 6) {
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
          // autonomousCollegesData: {
          //   autonomousCount: stepValues?.form7Field3,
          //   totalAffiliatedCount: stepValues?.form7Field4,
          //   autonomousPercentage: 0,
          // },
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
        hospitalQualityAssurance: {
          id: "7.4",
          AccreditationsCertifications: {
            id: "7.4.1",
            value: stepValues?.form7Field41,
          },
          infectionPrevention: {
            id: "7.4.2",
            selectedIds: stepValues?.form7Field42.map((item) => item?.optionId),
            supportingDocuments: stepValues?.form7Field42.map(
              (item) => item?.documents
            ),
          },
          hqac: {
            id: "7.4.3",
            selectedIds: stepValues?.form7Field43.map((item) => item?.optionId),
            supportingDocuments: stepValues?.form7Field43.map(
              (item) => item?.documents
            ),
          },
        },
        statutoryCompliance: {
          id: "7.5",
          selectedDisclosureIds: stepValues?.form7Field6.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form7Field6.map(
            (item) => item?.documents
          ),
        },
        employeeWelfare: {
          id: "7.6",
          selectedWelfareIds: stepValues?.form7Field7.map(
            (item) => item?.optionId
          ),
          otherWelfareDetails: stepValues?.form7Field7OtherDetails,
          supportingDocuments: stepValues?.form7Field7.map(
            (item) => item?.documents
          ),
        },
        effortsForEmployability: {
          id: "7.7",
          selectedEmployabilityIds: stepValues?.form7Field8.map(
            (item) => item?.optionId
          ),
          otherEmployabilityDetails: stepValues?.form7Field8OtherDetails,
          supportingDocuments: stepValues?.form7Field8.map(
            (item) => item?.documents
          ),
        },
        grievanceHandling: {
          id: "7.8",
          selectedRedressalCellIds: stepValues?.form7Field9.map(
            (item) => item?.optionId
          ),
          otherCellDetails: stepValues?.form7Field9OtherDetails,
          supportingDocuments: stepValues?.form7Field9.map(
            (item) => item?.documents
          ),
        },
        egovernance: {
          id: "7.9",
          selectedEgovIds: stepValues?.form7Field10.map(
            (item) => item?.optionId
          ),
          otherEgovDetails: stepValues?.form7Field10OtherDetails,
          supportingDocuments: stepValues?.form7Field10.map(
            (item) => item?.documents
          ),
        },
        collaborations: {
          id: "7.10",
          collaborationItems: stepValues?.form7Field11,
        },
        facultyRetention: {
          id: "7.11",
          retentionPercentage: stepValues?.form7Field12,
        },
      };
      submitGovernanceAdministrationForm7(form7Payload);
    } else if (HSUniversityCurrentStep == 7) {
      // Student Outcomes Form
      const form8Payload = {
        studentEnrollment: {
          id: "8.1",
          studentsAdmitted: stepValues?.form8Student12[0],
          sanctionedSeats: stepValues?.form8Student13[0],
          supportingDocuments: stepValues?.form8Student1Doc,
        },
        graduateProgression: {
          id: "8.2",
          progressionData: {
            year1: stepValues?.form8Student21[0],
            year2: stepValues?.form8Student21[1],
            year3: stepValues?.form8Student21[2],
          },
          studentsGraduated: stepValues?.form8Student23[0],
          supportingDocuments: stepValues?.form8Student2Doc,
        },
        awardsAndRecognitions: {
          id: "8.3",
          academicAwardsCount: stepValues?.form8Student3,
          curricularAndSportsAwardsCount: stepValues?.form8Student31,
          supportingDocuments: stepValues?.form8Student3Doc,
        },
        learningExperienceSurvey: {
          id: "8.4",
          supportingDocuments: stepValues?.form8Student4Doc,
        },
      };
      submitStudentOutcomesForm8(form8Payload);
    } else if (HSUniversityCurrentStep == 8) {
      // Research & Innovation Outcomes Form
      const form9Payload = {
        externalResearchGrants: {
          id: "9.1",
          projectsCount: stepValues?.form9External12[0],
          grantsReceived: stepValues?.form9External14[0],
          supportingDocuments: stepValues?.form9External1Doc,
        },
        researchPublications: {
          id: "9.2",
          journalAndProceedingsCount: stepValues?.form9External2,
          bookAndChapterCount: stepValues?.form9External21,
          supportingDocuments: stepValues?.form9External2Doc,
        },
        researchQuality: {
          id: "9.3",
          highIndex: stepValues?.form9External3,
          citationIndex: stepValues?.form9External31,
        },
        // phdsAwarded: {
        //   id: "9.4",
        //   phdsAwardedCount: stepValues?.form9External4,
        //   recognizedGuidesCount: stepValues?.form9External41,
        //   supportingDocuments: stepValues?.form9External4Doc,
        // },
        researchFellowships: {
          id: "9.4",
          jrfSrfCount: stepValues?.form9External4,
          phdScholarsCount: stepValues?.form9External41,
          supportingDocuments: stepValues?.form9External5Doc,
        },
        intellectualProperty: {
          id: "9.5",
          iprGranted: stepValues?.form9External61[0],
          iprPublished: stepValues?.form9External61[1],
          oerContributed: stepValues?.form9External64[0],
          supportingDocuments: stepValues?.form9External6Doc,
        },
        consultancyAndTraining: {
          id: "9.6",
          consultancy: {
            projectsCount: stepValues?.form9External71[0],
            revenueGenerated: stepValues?.form9External73[0],
          },
          training: {
            programsCount: stepValues?.form9External75[0],
            revenueGenerated: stepValues?.form9External77[0],
          },
          supportingDocuments: stepValues?.form9External7Doc,
        },
      };
      submitResearchInnovationOutcomesForm9(form9Payload);
    } else if (HSUniversityCurrentStep == 9) {
      // Sustainability Outcomes Form

      // Get all keys from the status object except the last one ('uniqueness')
      const keysToCheck = Object.keys(checkQAFStatus).slice(0, -1);

      // Check if all previous forms have been successfully submitted
      const allPreviousFormsSubmitted = keysToCheck.every(
        (key) => checkQAFStatus[key] === true
      );

      if (!allPreviousFormsSubmitted) {
        // If not all forms are submitted, show a notification and stop.
        notify({
          message:
            "Please complete and save all previous sections before submitting the final form.",
          variant: "warning",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setSubmitting(false); // Stop the form's submitting state
        return; // Exit the function
      }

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
          selectedProgressionIds: stepValues?.form10Field12?.map(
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
        surveyfeedback: stepValues?.form10FB,
      };
      submitSustainabilityOutcomesForm10(form10Payload);
    }
    // else if (HSUniversityCurrentStep == 10) {
    //   // Uniqueness & Impact Form
    //   const isInstitutional =
    //     stepValues?.form11AttributeType === "institutional";
    //   const prefix = isInstitutional ? "form11IU" : "form11S";
    //   const form11Payload = {
    //     id: "11.1",
    //     reportAttributeType: stepValues?.form11AttributeType || "",
    //     entryA: {
    //       attributeType: stepValues?.form11AttributeType || "",
    //       title: stepValues?.[`${prefix}PartA1`] || "",
    //       briefNote: stepValues?.[`${prefix}PartA2`] || "",
    //       contextOrLimitations: stepValues?.[`${prefix}PartA3`] || "",
    //       conceptualization: stepValues?.[`${prefix}PartA4`] || "",
    //       implementationPeriodFrom: stepValues?.[`${prefix}PartA5`] || "",
    //       implementationPeriodTo: stepValues?.[`${prefix}PartA6`] || "",
    //       supportingDocuments: stepValues?.[`${prefix}PartASD`] || [],
    //     },
    //     entryB: {
    //       stakeholderOrSituatedness: stepValues?.[`${prefix}PartB1`] || "",
    //       areasToImproveOrStakeholders: stepValues?.[`${prefix}PartB2`] || "",
    //       stepsTaken: stepValues?.[`${prefix}PartB3`] || "",
    //       resources: stepValues?.[`${prefix}PartB4`] || "",
    //       communication: stepValues?.[`${prefix}PartB5`] || "",
    //       collaboration: stepValues?.[`${prefix}PartB6`] || "",
    //       challenges: stepValues?.[`${prefix}PartB7`] || "",
    //       supportingDocuments: stepValues?.[`${prefix}PartBSD`] || [],
    //     },
    //     entryC: {
    //       successStoriesOrImprovements: stepValues?.[`${prefix}PartC1`] || "",
    //       plan: stepValues?.[`${prefix}PartC2`] || "",
    //       impactOrInterventions: stepValues?.[`${prefix}PartC3`] || "",
    //       commentOrConcerns: stepValues?.[`${prefix}PartC4`] || "",
    //       details: stepValues?.[`${prefix}PartC5`] || "",
    //       supportingDocuments: stepValues?.[`${prefix}PartCSD`] || [],
    //     },
    //   };
    //   submitUniquenessImpactForm11(form11Payload);
    // }
    setSubmitting(false);
  };

  const handleOpenConfirmDialog = () => {
    setOpenConfirmDialog(true);
  };

  const handleCloseConfirmDialog = () => {
    setOpenConfirmDialog(false);
  };

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginLeft: "20px",
          marginRight: "20px",
        }}
      >
        <Typography variant="h6" gutterBottom>
          {t("Main Questions")}
        </Typography>
        {/* <Button
          variant="contained"
          onClick={() => {
            router.push(routes?.ISAR_HS_UNIVERSITY_EXTENDED_PROFILE);
          }}
        >
          {t("Go Back")}
        </Button> */}
      </Box>
      <Typography
        variant="body1"
        style={{
          color: "red",
          marginLeft: "20px",
          marginRight: "20px",
        }}
      >
        <b>Note:</b>
        The form does not need to be completed in a single session. You may log
        in at a later time to continue your submission as information becomes
        available.
      </Typography>
      <Formik
        initialValues={{
          ...valuesA,
        }}
        validationSchema={stepSchemas[HSUniversityCurrentStep]}
        onSubmit={handleNext}
        enableReinitialize
      >
        {({ isSubmitting, submitForm }) => {
          {
            /* {({ isSubmitting, submitForm, errors, submitCount }) => {
          useEffect(() => {
            // `submitCount` is a number that increments each time submission is attempted.
            // We check `submitCount > 0` to ensure this only runs after the first submit attempt.
            // We then check if the `errors` object is not empty.
            if (submitCount > 0 && Object.keys(errors).length > 0) {
              console.log("--- FORM VALIDATION FAILED ---");
              console.log("Current Step:", HSUniversityCurrentStep);
              console.log("Validation Errors:", errors);
              notify({
                message: "Please fill out all required fields correctly.",
                variant: "error",
              });
            }
          }, [submitCount]); // This effect runs whenever submitCount changes */
          }

          const handleConfirmSubmit = () => {
            handleCloseConfirmDialog();
            submitForm(); // This will trigger the Formik onSubmit
          };
          return (
            <>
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
                          .reduce((sum, grp) => sum + grp.sections.length, 0) +
                        idx;
                      const FormComponent = item?.form;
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
                            expanded={HSUniversityCurrentStep === globalIndex}
                            onChange={() =>
                              dispatch(
                                setHSUniversityStep(
                                  HSUniversityCurrentStep === globalIndex
                                    ? null
                                    : globalIndex
                                )
                              )
                            }
                            TransitionProps={{ unmountOnExit: true }}
                          >
                            <AccordionSummary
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
                                    {t("Answered")}: {item?.total} /{" "}
                                    {item.questions}
                                  </Typography>
                                )}
                              </Box>
                            </AccordionSummary>
                            <AccordionDetails>
                              <Suspense
                                fallback={
                                  <Typography>Loading form…</Typography>
                                }
                              >
                                <FormComponent
                                  setCountValue={item?.setCount}
                                  onFormLoadComplete={() =>
                                    handleFormLoadComplete(item.statusKey)
                                  }
                                />
                              </Suspense>
                              <Box
                                mt={2}
                                display="flex"
                                justifyContent="flex-end"
                              >
                                {globalIndex > 0 && (
                                  <Button
                                    variant="outlined"
                                    onClick={() =>
                                      dispatch(
                                        setHSUniversityStep(globalIndex - 1)
                                      )
                                    }
                                    sx={{ mr: 1 }}
                                  >
                                    {t("Back")}
                                  </Button>
                                )}
                                {globalIndex === totalSections - 1 ? (
                                  // This is the last section
                                  <Button
                                    variant="contained"
                                    color="success"
                                    disabled={isSubmitting}
                                    onClick={handleOpenConfirmDialog}
                                  >
                                    {t("Submit")}
                                  </Button>
                                ) : (
                                  // Not the last section
                                  <Button
                                    variant="contained"
                                    disabled={isSubmitting}
                                    onClick={submitForm}
                                  >
                                    {t("Save & Next")}
                                  </Button>
                                )}
                              </Box>
                            </AccordionDetails>
                          </Accordion>
                        </Paper>
                      );
                    })}
                  </Box>
                ))}
              </Form>

              <Dialog
                open={openConfirmDialog}
                // onClose={handleCloseConfirmDialog}
                aria-labelledby="confirm-submit-dialog-title"
                aria-describedby="confirm-submit-dialog-description"
              >
                <DialogTitle id="confirm-submit-dialog-title">
                  {t("Confirm Submission")}
                </DialogTitle>
                <DialogContent>
                  <DialogContentText id="confirm-submit-dialog-description">
                    {t(
                      "Are you sure you want to submit the survey form? This action cannot be undone."
                    )}
                  </DialogContentText>
                </DialogContent>
                <DialogActions>
                  <Button onClick={handleCloseConfirmDialog} color="primary">
                    {t("Cancel")}
                  </Button>
                  <Button
                    onClick={handleConfirmSubmit}
                    color="success"
                    variant="contained"
                    autoFocus
                  >
                    {t("Confirm & Submit")}
                  </Button>
                </DialogActions>
              </Dialog>
            </>
          );
        }}
      </Formik>
    </Box>
  );
};

export default QAFHSU;
