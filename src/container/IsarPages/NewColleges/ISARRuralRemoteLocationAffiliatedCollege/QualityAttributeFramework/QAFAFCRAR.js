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

import { Formik, Form } from "formik";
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
} from "../ISARAffiliateAPIServices";

import { useAuth } from "@/context/AuthContext";

import { setCollegeAFCStep } from "@/store/isarAFCSlice";

import routes from "@/utils/routes";
import TECIntialValues from "./TECIntialValues";
import { submitAllDataForm } from "@/lib/axiosApiServices";
// Section A Forms
const CurriculamAFC = lazy(() => import("./CurriculamAFC"));
const FacultyResourcesAFC = lazy(() => import("./FacultyResourcesAFC"));
const InfrastructureAFC = lazy(() => import("./InfrastructureAFC"));
const FinancialResourcesAFC = lazy(() => import("./FinancialResourcesAFC"));
// Section B Forms
const LearningAndTeachingAFC = lazy(() => import("./LearningAndTeachingAFC"));
const ExtendedCurricularAFC = lazy(() => import("./ExtendedCurricularAFC"));
const GovernanceAndAdministrationAFC = lazy(() =>
  import("./GovernanceAndAdministrationAFC")
);
// Section C Forms
const StudentOutcomesAFC = lazy(() => import("./StudentOutcomesAFC"));
const ResearchAndInnovationAFC = lazy(() =>
  import("./ResearchAndInnovationAFC")
);
const SustainabilityOutcomesAFC = lazy(() =>
  import("./SustainabilityOutcomesAFC")
);
// Section D Form
const UniquenessImpactAFC = lazy(() => import("./UniquenessImpactAFC"));

// Define per-step validation schemas-
const stepSchemas = [
  // Form 1 Validations
  Yup.object().shape({
    form1CurriculumAcademic: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    // form1CurriculumAcademicDoc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    form1CurriculumIndian: Yup.array()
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
    form1CurriculumFeedback: Yup.array()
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
    form2FacultyTeachersWithDoctoralOrEquivalentCount: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    // form2FacultyQualityDoctoralDoc1: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form2faculty7Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    form2FacultyTotalFacultyTeachingExperienceYears: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    // form2FacultyQualityExperienceDoc2: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    form2FacultyTeachersInDevelopmentProgramsCount: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    // form2FacultyDevelopmentDoc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    form2FacultySponsoredForTrainingCount: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    // form2FacultyDevelopmentTrainingDoc2: Yup.array()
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
    form3InfrastructureType: Yup.string()
      .oneOf(
        ["Essential", "Auxilliary"],
        "Please select either Essential or Auxiliary facilities."
      )
      .required("Please select the type of physical infrastructure."),

    // form3Infrastructure1: Yup.array().when("form3InfrastructureType", {
    //   is: "Essential",
    //   then: (schema) =>
    //     schema
    //       .min(5, "You must provide details for all 5 Essential facilities.")
    //       .max(5, "You must provide details for all 5 Essential facilities.")
    //       .of(
    //         Yup.object().shape({
    //           number: Yup.string().required("Number is required"),
    //           details: Yup.string().required("Details are required"),
    //         })
    //       )
    //       .required("Essential facilities details are required"),
    //   otherwise: (schema) => schema.notRequired().nullable(), // Nullable makes it undefined/null but valid
    // }),

    form3InfrastructureAuxilliary2: Yup.array().when(
      "form3InfrastructureType",
      {
        is: "Auxilliary",
        then: (schema) =>
          schema
            .min(8, "You must provide details for all 8 Auxiliary facilities.")
            .max(8, "You must provide details for all 8 Auxiliary facilities.")
            .of(
              Yup.object().shape({
                number: Yup.string().required("Number is required"),
                details: Yup.string().required("Details are required"),
              })
            )
            .required("Auxiliary facilities details are required"),
        otherwise: (schema) => schema.notRequired().nullable(),
      }
    ),

    // form3Infrastructure3Auto: Yup.string().notRequired(), // If it's an auto-filled display field
    // form3Infrastructure4: Yup.string().notRequired(), // Not used, consider removing or adding validation

    form3Infrastructure5: Yup.array()
      .min(2, "Financial year data for both categories is required")
      .max(2, "Financial year data for both categories is required")
      .of(
        Yup.object().shape({
          year1: Yup.number()
            .typeError("Year‑1 must be a number")
            .required("Year‑1 is required")
            .min(0, "Year-1 must be a non-negative number"),
          year2: Yup.number()
            .typeError("Year‑2 must be a number")
            .required("Year‑2 is required")
            .min(0, "Year-2 must be a non-negative number"),
          year3: Yup.number()
            .typeError("Year‑3 must be a number")
            .required("Year‑3 is required")
            .min(0, "Year-3 must be a non-negative number"),
        })
      )
      .required("Financial year expenditure details are required"),

    // form3Infrastructure6Doc: Yup.array() // Keep commented as per original requirement
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required(t("Please upload a file")),
    //       previewUrl: Yup.string().required(t("Preview URL is required")),
    //     })
    //   )
    //   .min(1, t("At least one supporting document is required")),

    // form3Infrastructure7: Yup.array()
    //   .min(1, "Please select at least one Divyangjan-friendly facility.")
    //   .of(
    //     Yup.string().required("Selected facility option is required") // Assuming it's an array of strings
    //   )
    //   .required("Divyangjan-friendly facilities selection is required"),

    form3Infrastructure8: Yup.number()
      .typeError("Total Bandwidth must be a number")
      .required("This field is required")
      .min(0, "Bandwidth must be a non-negative number"),

    // Assuming form3Infrastructure9 is the 'number of students per computer' (e.g., 20)
    form3Infrastructure9: Yup.number(),
    // .typeError(t("Student-Computer ratio must be a number"))
    // .required(t("This field is required"))
    // .min(1, t("Student-Computer ratio must be at least 1")),

    // form3Infrastructure9Auto: Yup.string().notRequired(), // If it's an auto-filled display field

    form3Infrastructure10: Yup.number()
      .typeError("Number of desktops/laptops must be a number")
      .required("This field is required")
      .integer("Must be a whole number")
      .min(0, "Number of desktops/laptops must be a non-negative number"),

    // form3Infrastructure11Doc: Yup.array() // Keep commented as per original requirement
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required(t("Please upload a file")),
    //       previewUrl: Yup.string().required(t("Preview URL is required")),
    //     })
    //   )
    //   .min(1, t("At least one supporting
    // document is required")),
  }),
  // Form 4 Validations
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
    // form4Financial32Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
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
    // form4Financial6Doc: Yup.array()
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
    form6Field12: Yup.array().min(1, "Please select at least one option.").of(
      Yup.object().shape({
        // optionId: Yup.number().required(),
        // documents: Yup.object().shape({
        //   fileId: Yup.string().nullable().required("please Upload Document"),
        //   previewUrl: Yup.string().nullable(),
        // }),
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
          year0: Yup.number()
            .typeError("Must be a number")
            .required("Required")
            .min(0, "Cannot be negative"),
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
    form7Field3: Yup.array().min(1, "Please select at least one option.").of(
      Yup.object().shape({
        // optionId: Yup.number().required(),
        // documents: Yup.object().shape({
        //   fileId: Yup.string().nullable().required("please Upload Document"),
        //   previewUrl: Yup.string().nullable(),
        // }),
      })
    ),
    form7Field4: Yup.array().min(1, "Please select at least one option.").of(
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
  }),
  // Form 8 Validations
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
    // form8Student4Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form8Student8Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form8Student12Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form8Student15Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    // form8Student16Doc: Yup.array()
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
    // form9External2Doc: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       fileId: Yup.string().required("Please upload a file"),
    //       previewUrl: Yup.string().required(),
    //     })
    //   )
    //   .min(1, "At least one supporting document is required"),
    form9External3: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form9External4: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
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
  // Yup.lazy((values) => {
  //   const institutionalSchema = Yup.object().shape({
  //     form11IUPartA1: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11IUPartA2: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11IUPartA3: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11IUPartA4: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11IUPartA5: Yup.string().required("This field is required"),
  //     form11IUPartASD: Yup.array().min(1, "Please select at least one"),
  //     form11IUPartB1: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11IUPartB2: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11IUPartB3: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11IUPartB4: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11IUPartB5: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11IUPartB6: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11IUPartB7: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11IUPartBSD: Yup.array().min(1, "Please select at least one"),
  //     form11IUPartC1: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11IUPartC2: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11IUPartC3: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11IUPartC4: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11IUPartC5: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11IUPartCSD: Yup.array().min(1, "Please select at least one"),
  //   });

  //   // schema when Tab 2 is active
  //   const situatednessSchema = Yup.object().shape({
  //     form11SPartA1: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11SPartA2: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11SPartA3: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     // form11SPartA4: Yup.string().required("This field is required"),

  //     // form11SPartA5: Yup.string().required("This field is required"),
  //     form11SPartASD: Yup.array().min(1, "Please select at least one"),
  //     form11SPartB1: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11SPartB2: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11SPartB3: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11SPartB4: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11SPartB5: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11SPartB6: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11SPartBSD: Yup.array().min(1, "Please select at least one"),
  //     form11SPartC1: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11SPartC2: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11SPartC3: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11SPartC4: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11SPartC5: Yup.string()
  //       .required("This field is required")
  //       .min(5, "Minimum 5 characters required")
  //       .max(500, "Maximum 500 characters allowed"),
  //     form11SPartCSD: Yup.array().min(1, "Please select at least one"),
  //   });

  //   // pick the correct one
  //   switch (values?.form11AttributeType) {
  //     case "institutional":
  //       return institutionalSchema;
  //     case "situatedness":
  //       return situatednessSchema;
  //     default:
  //       // fallback if no valid tab yet
  //       return Yup.object().shape({
  //         form11AttributeType: Yup.string()
  //           .oneOf(["institutional", "situatedness"])
  //           .required("Please select Institutional or Situatedness"),
  //       });
  //   }
  // }),
];

const QAFAFCRAR = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;
  const { notify } = useNotifier();
  const router = useRouter();

  const { collegeAFCCurrentStep, valuesA } = useSelector((s) => s.isarafcform);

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
          questions: 3,
          form: CurriculamAFC,
          total: curriculumFormCount,
          setCount: setCurriculumFormCount,
        },
        {
          key: "faculty",
          statusKey: "faculty_resources",
          title: t("2. Faculty Resources"),
          questions: 3,
          form: FacultyResourcesAFC,
          total: facultyFormCount,
          setCount: setFacultyFormCount,
        },
        {
          key: "infrastructure",
          statusKey: "infrastructure",
          title: t("3. Infrastructure"),
          questions: 4,
          form: InfrastructureAFC,
          total: infrastructureFormCount,
          setCount: setInfrastructureFormCount,
        },
        {
          key: "financial",
          statusKey: "financial_resources",
          title: t("4. Financial Resources & Management"),
          questions: 1,
          form: FinancialResourcesAFC,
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
          questions: 4,
          form: LearningAndTeachingAFC,
          total: learningTeachingFormCount,
          setCount: setLearningTeachingFormCount,
        },
        {
          key: "Extended",
          statusKey: "extended_curricular",
          title: t("6. Extended Curricular Engagements"),
          questions: 6,
          form: ExtendedCurricularAFC,
          total: extendedFormCount,
          setCount: setExtendedFormCount,
        },
        {
          key: "Governance",
          statusKey: "governance_administration",
          title: t("7. Governance & Administration"),
          questions: 7,
          form: GovernanceAndAdministrationAFC,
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
          questions: 5,
          form: StudentOutcomesAFC,
          total: studentOutcomesFormCount,
          setCount: setStudentOutcomesFormCount,
        },
        {
          key: "researchInnovation",
          statusKey: "research_innovation",
          title: t("9. Research & Innovation Outcomes"),
          questions: 2,
          form: ResearchAndInnovationAFC,
          total: researchInnovationFormCount,
          setCount: setResearchInnovationFormCount,
        },
        {
          key: "Sustainability",
          statusKey: "sustainability_outcomes",
          title: t("10. Sustainability Outcomes including Green Initiatives"),
          questions: 4,
          form: SustainabilityOutcomesAFC,
          total: sustainabilityFormCount,
          setCount: setSustainabilityFormCount,
        },
      ],
    },
    // {
    //   header: t("D. Extended Attribute"),
    //   sections: [
    //     {
    //       key: "uniqueness",
    //       title: t("11. Uniqueness‑Impact/Situatedness"),
    //       questions: 1,
    //       form: UniquenessImpactAFC,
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
    // Find which sectionKey corresponds to collegeAFCCurrentStep
    let count = 0;
    outer: for (const group of sectionGroups) {
      for (const section of group.sections) {
        if (count === collegeAFCCurrentStep) {
          const node = sectionRefs.current[section.key];
          if (node) {
            node.scrollIntoView({ behavior: "smooth", block: "start" });
          }
          break outer;
        }
        count++;
      }
    }
  }, [collegeAFCCurrentStep]);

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
      const res = await submitAllDataForm(payload, InstId, 1);
      if (res) {
        setCurriculumFormCount(3);
        dispatch(setCollegeAFCStep(null));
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
      const res = await submitAllDataForm(payload, InstId, 2);
      if (res) {
        setFacultyFormCount(3);
        dispatch(setCollegeAFCStep(null));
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
      const res = await submitAllDataForm(payload, InstId, 3);
      if (res) {
        setInfrastructureFormCount(4);
        dispatch(setCollegeAFCStep(null));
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
      const res = await submitAllDataForm(payload, InstId, 4);
      if (res) {
        setFinancialFormCount(1);
        dispatch(setCollegeAFCStep(null));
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
      const res = await submitAllDataForm(payload, InstId, 5);
      if (res) {
        setLearningTeachingFormCount(4);
        dispatch(setCollegeAFCStep(null));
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
      const res = await submitAllDataForm(payload, InstId, 6);
      if (res) {
        setExtendedFormCount(6);
        dispatch(setCollegeAFCStep(null));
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

  const submitGovernanceAndAdministrationForm7 = async (payload) => {
    try {
      const res = await submitAllDataForm(payload, InstId, 7);
      if (res) {
        setGovernanceFormCount(7);
        dispatch(setCollegeAFCStep(null));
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
      const res = await submitAllDataForm(payload, InstId, 8);
      if (res) {
        setStudentOutcomesFormCount(5);
        dispatch(setCollegeAFCStep(null));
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
      const res = await submitAllDataForm(payload, InstId, 9);
      if (res) {
        setResearchInnovationFormCount(2);
        dispatch(setCollegeAFCStep(null));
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
      const res = await submitAllDataForm(payload, InstId, 10);
      if (res) {
        setSustainabilityFormCount(4);
        dispatch(setCollegeAFCStep(null));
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
        router.push("/");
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
  //       dispatch(setCollegeAFCStep(null));
  //       notify({
  //         message: res?.message || "Submitted Successfully",
  //         variant: "success",
  //         anchorOrigin: {
  //           vertical: "top",
  //           horizontal: "right",
  //         },
  //       });
  //       router.push(routes?.ISAR_COLLEGE_STUDENT_DETAILS);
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
    if (collegeAFCCurrentStep == 0) {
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
    } else if (collegeAFCCurrentStep == 1) {
      // Faculty Resources Form
      const form2PayLoad = {
        facultyQualityDoctoralDto: {
          id: "2.2.1.1",
          teachersWithDoctoralOrEquivalentCount:
            stepValues?.form2FacultyTeachersWithDoctoralOrEquivalentCount,
          supportingDocuments: stepValues?.form2FacultyQualityDoctoralDoc1,
        },
        facultyQualityExperienceDto: {
          id: "2.2.2.1",
          totalFacultyTeachingExperienceYears:
            stepValues?.form2FacultyTotalFacultyTeachingExperienceYears,
          supportingDocuments: stepValues?.form2FacultyQualityExperienceDoc2,
        },
        facultyDevelopmentDto: {
          id: "2.3.1",
          teachersInDevelopmentProgramsCount:
            stepValues?.form2FacultyTeachersInDevelopmentProgramsCount,
          supportingDocuments: stepValues?.form2FacultyDevelopmentDoc,
        },
        facultyDevelopmentTrainingDto: {
          id: "2.3.2",
          form2FacultySponsoredForTrainingCount:
            stepValues?.form2FacultySponsoredForTrainingCount,
          supportingDocuments: stepValues?.form2FacultyDevelopmentTrainingDoc2,
        },
      };
      submitFacultyResourcesForm2(form2PayLoad);
    } else if (collegeAFCCurrentStep == 2) {
      // Infrastructure Form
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
          totalExpenditureExcludingSalary: stepValues?.form3Infrastructure5[1],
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
          computerratio: stepValues?.form3Infrastructure8,
          desktopsLaptopsForStudentsCount: stepValues?.form3Infrastructure10,
          supportingDocuments: stepValues?.form3Infrastructure11Doc,
        },
      };
      submitInfrastructureForm3(form3PayLoad);
    } else if (collegeAFCCurrentStep == 3) {
      // Financial Resource & Management Form
      const form4PayLoad = {
        revenueData: {
          revenueIncome: {
            id: "4.1.1.1",
            data: stepValues?.form4Financial2[0],
            supportingDocuments: stepValues?.form4Financial32Doc,
          },
          revenueExpenditure: {
            id: "4.1.1.2",
            data: stepValues?.form4Financial5[0],
            supportingDocuments: stepValues?.form4Financial6Doc,
          },
          percentageFund: {
            id: "4.1.2.1",
            data: stepValues?.form4Financial7[0],
            // supportingDocuments: stepValues?.form4Financial6Doc,
          },
        },
      };
      submitFinancialResourcesForm4(form4PayLoad);
    } else if (collegeAFCCurrentStep == 4) {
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
    } else if (collegeAFCCurrentStep == 5) {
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
            university: stepValues?.form6Field8[0],
            state: stepValues?.form6Field8[1],
            regional: stepValues?.form6Field8[2],
            national: stepValues?.form6Field8[3],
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
    } else if (collegeAFCCurrentStep == 6) {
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
    } else if (collegeAFCCurrentStep == 7) {
      // Student Outcomes Form
      const form8Payload = {
        studentEnrollment: {
          id: "8.1",
          studentsAdmitted: stepValues?.form8Student2[0],
          sanctionedSeats: stepValues?.form8Student3[0],
          percentageFundOfStudent: stepValues?.form8Student17[0],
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
          supportingDocuments: stepValues?.form8Student12Doc,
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
    } else if (collegeAFCCurrentStep == 8) {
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
    } else if (collegeAFCCurrentStep == 9) {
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
        economicBenefit: {
          id: "10.1.3",
          selectedMonitoringIds: stepValues?.form10Field14?.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form10Field14?.map(
            (item) => item?.documents
          ),
        },
        economicBenefitRuralAndRemote: {
          id: "10.1.4",
          selectedMonitoringIds: stepValues?.form10Field15?.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form10Field15?.map(
            (item) => item?.documents
          ),
        },
        HeiPublish: {
          id: "10.4.2",
          newsLetter: stepValues?.form10Field16,
          supportingDocuments: stepValues?.form10Field16Doc,
        },
        feedBack: {
          text: stepValues?.form10FB,
        },
      };
      submitSustainabilityOutcomesForm10(form10Payload);
    }
    // } else if (collegeAFCCurrentStep == 10) {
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
            router.push(routes?.ISAR_RAR_COLLEGE_EXTENDED_PROFILE);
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
          ...TECIntialValues,
        }}
        // validationSchema={stepSchemas[collegeAFCCurrentStep]}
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
              console.log("Current Step:", collegeAFCCurrentStep);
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
                            expanded={collegeAFCCurrentStep === globalIndex}
                            onChange={() =>
                              dispatch(
                                setCollegeAFCStep(
                                  collegeAFCCurrentStep === globalIndex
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
                                        setCollegeAFCStep(globalIndex - 1)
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

export default QAFAFCRAR;
