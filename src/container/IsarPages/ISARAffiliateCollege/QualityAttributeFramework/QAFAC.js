import React from "react";

import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

import { Formik, Form } from "formik";
import { useSelector, useDispatch } from "react-redux";
import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import * as Yup from "yup";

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
} from "../ISARAffiliateCollegeAPIServices";

import { useAuth } from "@/context/AuthContext";

import { setCollegeAfStep } from "@/store/isarAFCSlice";

// Section A Forms
const CurriculumForm = lazy(() => import("./CurriculamAC"));
const FacultyForm = lazy(() => import("./FacultyResourcesAC"));
const InfrastructureForm = lazy(() => import("./InfrastructureAC"));
const FinancialResourcesForm = lazy(() => import("./FinancialResourcesAC"));
// Section B Forms
const LearningTeachingForm = lazy(() => import("./LearningAndTeachingAC"));
const ExtendedCurricularForm = lazy(() => import("./ExtendedCurricularAC.js"));
const GovernanceAdministrationForm = lazy(() =>
  import("./GovernanceAndAdministrationAC")
);
// Section C Forms
const StudentOutcomesForm = lazy(() => import("./StudentOutcomesAC"));
const ResearchInnovationOutcomesForm = lazy(() =>
  import("./ResearchAndInnovationAC")
);
const SustainabilityOutcomesForm = lazy(() =>
  import("./SustainabilityOutcomesAC")
);
// Section D Form
const UniquenessImpactForm = lazy(() => import("./UniquenessImpactAC"));

const stepSchemas = [
  Yup.object().shape({
    form1CurriculumAcademic: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),

    form1CurriculumAcademicDoc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form1CurriculumIndian: Yup.array()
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

    form1CurriculumFeedback: Yup.array()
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
    facultyTeachersWithDoctoralOrEquivalentCount: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),

    facultyQualityDoctoralDoc1: Yup.array()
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

    facultyTotalFacultyTeachingExperienceYears: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),

    facultyQualityExperienceDoc2: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    FacultyTeachersInDevelopmentProgramsCount: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    facultyDevelopmentDoc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    facultySponsoredForTrainingCount: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    facultyDevelopmentTrainingDoc2: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
  }),

  Yup.object().shape({
    form3Infrastructure1: Yup.array()
      .length(9, "You must add exactly 9 items Essential form.")
      .of(
        Yup.object().shape({
          // Define the shape of each object in the array, e.g.:
          number: Yup.string().required("Required"),
          details: Yup.string().required("Required"),
        })
      ),

    form3InfrastructureAuxilliary2: Yup.array()
      .length(5, "You must add exactly 5 items in Auxilliary form.")
      .of(
        Yup.object().shape({
          // Define the shape of each object in the array, e.g.:
          number: Yup.string().required("Required"),
          details: Yup.string().required("Required"),
        })
      ),

    form3Infrastructure5: Yup.array().of(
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

    form3Infrastructure6Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form3Infrastructure7: Yup.array()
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
    form3Infrastructure8: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form3Infrastructure10: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),

    form3Infrastructure11Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
  }),

  Yup.object().shape({
    form4Financial2: Yup.array()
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

    form4Financial32Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form4Financial5: Yup.array()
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

    form4Financial6Doc: Yup.array()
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

    form7Field3: Yup.array()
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

    form7Field4: Yup.array()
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
  }),

  Yup.object().shape({
    form8Student2: Yup.array()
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

    form8Student3: Yup.array()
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

    form8Student6: Yup.array()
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
    form8Student10: Yup.array()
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

    form8Student7: Yup.array()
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

    form8Student11: Yup.array()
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

    form8Student13: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form8Student14: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),

    form8Student4Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form8Student8Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form8Student12Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form8Student15Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form8Student16Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
  }),

  Yup.object().shape({
    form9External1: Yup.array()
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

    form9External2Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form9External3: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form9External4: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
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

const QAFAC = () => {
  const [submittedData, setSubmittedData] = useState(null);
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { CollegeAfCurrentStep, valuesA } = useSelector((s) => s.isarafcform);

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

  const submitCurriculumForm1 = async (payload) => {
    try {
      const response = await submitCurriculum(payload, InstId);
      console.log("Curriculam Response:", response);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const submitFacultyResourcesForm2 = async (payload) => {
    try {
      const response = await submitFacultyResources(payload, InstId);
      console.log("Faculty Resources Response:", response);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const submitInfrastructureForm3 = async (payload) => {
    try {
      const response = await submitInfrastructure(payload, InstId);
      console.log("Infrastructure Response:", response);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const submitFinancialResourcesForm4 = async (payload) => {
    try {
      const response = await submitFinancialResourcesManagement(
        payload,
        InstId
      );
      console.log("Financial Resources Response:", response);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const submitLearningTeachingForm5 = async (payload) => {
    try {
      const response = await submitLearningTeaching(payload, InstId);
      console.log("Learning & Teaching Response:", response);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const submitExtendedCurricularForm6 = async (payload) => {
    try {
      const response = await submitExtendedCurricularEngagements(
        payload,
        InstId
      );
      console.log("Extended Curricular Response:", response);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const submitGovernanceAndAdministrationForm7 = async (payload) => {
    try {
      const response = await submitGovernanceAdministration(payload, InstId);
      console.log("Governance & Administration Response:", response);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const submitStudentOutcomesForm8 = async (payload) => {
    try {
      const response = await submitStudentOutcomes(payload, InstId);
      console.log("Student Outcomes Response:", response);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const submitResearchInnovationOutcomesForm9 = async (payload) => {
    try {
      const response = await submitResearchInnovationOutcomes(payload, InstId);
      console.log("Research & Innovation Outcomes Response:", response);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const submitSustainabilityOutcomesForm10 = async (payload) => {
    try {
      const response = await submitSustainabilityOutcomes(payload, InstId);
      console.log("Sustainability Outcomes Response:", response);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const submitUniquenessImpactForm11 = async (payload) => {
    try {
      const response = await submitUniquenessImpact(payload, InstId);
      console.log("Uniqueness & Impact Response:", response);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const handleNext = (stepValues, { setSubmitting }) => {
    // dispatch(saveStep(stepValues));
    if (false) {
      // console.log("Final payload:", { ...valuesA, ...stepValues });
    } else {
      // console.log("Final payload:", { ...valuesA, ...stepValues });
      if (CollegeAfCurrentStep == 0) {
        // Curriculum Form
        const form1PayLoad = {
          academicEnrichment: {
            id: "1.1",
            nonCreditCoursesCount: stepValues?.form1CurriculumAcademic,
            supportingDocuments: stepValues?.form1CurriculumAcademicDoc,
          },
          indianKnowledgeSystem: {
            id: "1.2",
            selectedOptionIds: stepValues?.form1CurriculumIndian?.map((item) =>
              item?.optionId.toString()
            ),
            supportingDocuments: stepValues?.form1CurriculumIndian?.map(
              (item) => item?.documents
            ),
          },
          feedbackToAffiliatingUniversity: {
            id: "1.3",
            selectedStakeholderIds: stepValues?.form1CurriculumFeedback?.map(
              (item) => item?.optionId.toString()
            ),
            supportingDocuments: stepValues?.form1CurriculumFeedback?.map(
              (item) => item?.documents
            ),
          },
        };
        submitCurriculumForm1(form1PayLoad);
      } else if (CollegeAfCurrentStep == 1) {
        const form2PayLoad = {
          facultyQualityDoctoralDto: {
            id: "2.2.1.1",
            teachersWithDoctoralOrEquivalentCount:
              stepValues?.facultyTeachersWithDoctoralOrEquivalentCount,
            supportingDocuments: stepValues?.facultyQualityDoctoralDoc1,
          },
          facultyQualityExperienceDto: {
            id: "2.2.2.1",
            totalFacultyTeachingExperienceYears:
              stepValues?.facultyTotalFacultyTeachingExperienceYears,
            supportingDocuments: stepValues?.facultyQualityExperienceDoc2,
          },
          facultyDevelopmentDto: {
            id: "2.3.1.1",
            teachersInDevelopmentProgramsCount:
              stepValues?.FacultyTeachersInDevelopmentProgramsCount,
            supportingDocuments: stepValues?.facultyDevelopmentDoc,
          },
          facultyDevelopmentTrainingDto: {
            id: "2.3.2.1",
            facultySponsoredForTrainingCount:
              stepValues?.facultySponsoredForTrainingCount,
            supportingDocuments: stepValues?.facultyDevelopmentTrainingDoc2,
          },
        };

        submitFacultyResourcesForm2(form2PayLoad);
      } else if (CollegeAfCurrentStep == 2) {
        const form3PayLoad = {
          physicalInfrastructure: {
            id: "3.1",
            facilities: [
              ...(stepValues?.form3Infrastructure1 ?? []).map((item, index) => {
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
              }),
              ...(stepValues?.form3InfrastructureAuxilliary2 ?? []).map(
                (item, index) => {
                  return {
                    facilityId: index + 10,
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
              ),
            ],
          },
          learningResources: {
            id: "3.2",
            expenditureOnBooks: stepValues?.form3Infrastructure5[0],
            totalExpenditureExcludingSalary:
              stepValues?.form3Infrastructure5[1],
            supportingDocuments: stepValues?.form3Infrastructure6Doc,
          },
          divyangjanFriendlyFacilities: {
            id: "3.3",
            selectedFacilityIds: stepValues?.form3Infrastructure7
              ?.filter((item) => item.optionId != null)
              .map((item) => item.optionId),
            supportingDocuments: stepValues?.form3Infrastructure7
              ?.filter((item) => item.optionId != null)
              .map((item) => item.documents),
          },
          itInfrastructure: {
            id: "3.4",
            totalBandwidthMbps: stepValues?.form3Infrastructure8,
            desktopsLaptopsForStudentsCount: stepValues?.form3Infrastructure10,
            supportingDocuments: stepValues?.form3Infrastructure11Doc,
          },
        };
        // console.log(form3PayLoad, "form3PayLoad");
        submitInfrastructureForm3(form3PayLoad);
      } else if (CollegeAfCurrentStep == 3) {
        const form4PayLoad = {
          revenueData: {
            revenueIncome: {
              id: "4.1.1",
              data: stepValues?.form4Financial2[0],
              supportingDocuments: stepValues?.form4Financial32Doc,
            },
            revenueExpenditure: {
              id: "4.1.2",
              data: stepValues?.form4Financial5[0],
              supportingDocuments: stepValues?.form4Financial6Doc,
            },
          },
        };

        // Financial Resource & Management Form

        submitFinancialResourcesForm4(form4PayLoad);
      } else if (CollegeAfCurrentStep == 4) {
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
          learningDiversitySupport: {
            id: "5.4",
            selectedSupportIds: stepValues?.form5LearningDiversitySupport?.map(
              (item) => item?.optionId
            ),
            supportingDocuments: stepValues?.form5LearningDiversitySupport?.map(
              (item) => item?.documents
            ),
          },

          ojtAndInternships: {
            id: "5.3",
            data: stepValues?.form5ResultToDegreeDays[0],
            supportingDocuments: stepValues?.form5Learning7Doc,
            ojtPercentage: 0,
          },
        };

        submitLearningTeachingForm5(form5PayLoad);
      } else if (CollegeAfCurrentStep == 5) {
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
        submitExtendedCurricularForm6(form6PayLoad);
      } else if (CollegeAfCurrentStep == 6) {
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
            supportingDocuments: stepValues?.form7Field2.map(
              (item) => item?.documents
            ),
          },
          qualityAssuranceSystem: {
            id: "7.3",
            selectedFacetIds: stepValues?.form7Field3.map(
              (item) => item?.optionId
            ),
            supportingDocuments: stepValues?.form7Field3.map(
              (item) => item?.documents
            ),
          },
          employeeWelfare: {
            id: "7.4",
            selectedWelfareIds: stepValues?.form7Field4.map(
              (item) => item?.optionId
            ),
            otherWelfareDetails: stepValues?.form7Field4OtherDetails,
            supportingDocuments: stepValues?.form7Field4.map(
              (item) => item?.documents
            ),
          },
          effortsForEmployability: {
            id: "7.5",
            selectedEmployabilityIds: stepValues?.form7Field5.map(
              (item) => item?.optionId
            ),
            otherEmployabilityDetails: stepValues?.form7Field5OtherDetails,
            supportingDocuments: stepValues?.form7Field5.map(
              (item) => item?.documents
            ),
          },
          grievanceHandling: {
            id: "7.6",
            selectedRedressalCellIds: stepValues?.form7Field6.map(
              (item) => item?.optionId
            ),
            otherCellDetails: stepValues?.form7Field6OtherDetails,
            supportingDocuments: stepValues?.form7Field6.map(
              (item) => item?.documents
            ),
          },
          egovernance: {
            id: "7.7",
            selectedEgovIds: stepValues?.form7Field7.map(
              (item) => item?.optionId
            ),
            otherEgovDetails: stepValues?.form7Field7OtherDetails,
            supportingDocuments: stepValues?.form7Field7.map(
              (item) => item?.documents
            ),
          },
        };
        submitGovernanceAndAdministrationForm7(form7Payload);
      } else if (CollegeAfCurrentStep == 7) {
        // Student Outcomes Form

        const form8Payload = {
          studentEnrollment: {
            id: "8.1",
            studentsAdmitted: stepValues?.form8Student2[0],
            sanctionedSeats: stepValues?.form8Student3[0],
            supportingDocuments: stepValues?.form8Student4Doc,
          },

          passPercentage: {
            id: "8.2",
            studentsPassed: stepValues?.form8Student6[0],
            studentsGraduated: stepValues?.form8Student7[0],
            supportingDocuments: stepValues?.form8Student8Doc,
          },
          graduateProgression: {
            id: "8.3",
            progressionData: {
              year1: stepValues?.form8Student10[0],
              year2: stepValues?.form8Student10[1],
              year3: stepValues?.form8Student10[2],
            },
            studentsGraduated: stepValues?.form8Student11[0],
            supportingDocuments: stepValues?.form2Student2Doc,
          },
          awardsAndRecognitions: {
            id: "8.4",
            academicAwardsCount: stepValues?.form8Student13,
            curricularAndSportsAwardsCount: stepValues?.form8Student14,
            supportingDocuments: stepValues?.form8Student15Doc,
          },
          learningExperienceSurvey: {
            id: "8.5",
            supportingDocuments: stepValues?.form8Student16Doc,
          },
        };
        submitStudentOutcomesForm8(form8Payload);
      } else if (CollegeAfCurrentStep == 8) {
        // Research & Innovation Outcomes Form
        const form9Payload = {
          externalResearchGrants: {
            id: "9.1",
            projectsCount: stepValues?.form9External1[0],
            supportingDocuments: stepValues?.form9External2Doc,
          },
          researchPublications: {
            id: "9.2",
            journalAndProceedingsCount: stepValues?.form9External3,
            bookAndChapterCount: stepValues?.form9External4,
            supportingDocuments: stepValues?.form9External5Doc,
          },
        };
        submitResearchInnovationOutcomesForm9(form9Payload);
      } else if (CollegeAfCurrentStep == 9) {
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
      } else if (CollegeAfCurrentStep == 10) {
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
      setSubmittedData(stepValues);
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
    <Box>
      <Typography variant="h6" gutterBottom>
        {t("Attributes of Quality (AoQ)")}
      </Typography>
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
            {/* {submittedData && (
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
            )} */}
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default QAFAC;
