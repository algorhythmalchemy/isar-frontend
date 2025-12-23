import * as Yup from "yup";

export const stepSchemas = [
  // Form 1 Validations
  Yup.object().shape({
    form1Curriculum1: Yup.boolean().required("Please select Yes or No"),
    form1Curriculum1Doc: Yup.array().when("form1Curriculum1", {
      is: true,
      then: () =>
        Yup.array()
          .of(
            Yup.object().shape({
              purpose: Yup.string().required(
                "Purpose is required when selected"
              ),

              fileId: Yup.string().required("Please upload a file"),
            })
          )
          .min(1, "At least one document is required"),

      otherwise: () =>
        Yup.array().of(
          Yup.object().shape({
            purpose: Yup.string().notRequired(),
            fileId: Yup.string().notRequired(),
          })
        ),
    }),

    form1Curriculum112: Yup.boolean().required("Please select Yes or No"),
    form1Curriculum112Doc: Yup.array().when("form1Curriculum112", {
      is: true,
      then: () =>
        Yup.array()
          .of(
            Yup.object().shape({
              purpose: Yup.string().required(
                "Purpose is required when selected"
              ),

              fileId: Yup.string().required("Please upload a file"),
            })
          )
          .min(1, "At least one document is required"),

      otherwise: () =>
        Yup.array().of(
          Yup.object().shape({
            purpose: Yup.string().notRequired(),
            fileId: Yup.string().notRequired(),
          })
        ),
    }),

    form1Curriculum113: Yup.boolean().required("Please select Yes or No"),
    form1Curriculum113Doc: Yup.array().when("form1Curriculum113", {
      is: true,
      then: () =>
        Yup.array()
          .of(
            Yup.object().shape({
              purpose: Yup.string().required(
                "Purpose is required when selected"
              ),

              fileId: Yup.string().required("Please upload a file"),
            })
          )
          .min(1, "At least one document is required"),

      otherwise: () =>
        Yup.array().of(
          Yup.object().shape({
            purpose: Yup.string().notRequired(),
            fileId: Yup.string().notRequired(),
          })
        ),
    }),
    form1Curriculum2: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form1Curriculum3: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form1Curriculum47: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form1Curriculum83: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form1Curriculum42: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form1Curriculum44: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form1Curriculum45: Yup.string()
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
    form1Curriculum5: Yup.object().shape({
      optionId: Yup.number().required("Please select an option"),
      documents: Yup.object()
        .nullable()
        .when([], {
          // If documents is null → skip all validation
          is: (documents) => documents === null,
          then: (schema) => schema.nullable(),
          otherwise: (schema) =>
            schema.shape({
              purpose: Yup.string().required("Please select a purpose"),
              fileId: Yup.string()
                .nullable()
                .when("purpose", {
                  is: (purpose) =>
                    purpose !== "None of the above" &&
                    purpose !== "No LMS Facility",
                  then: (schema) => schema.required("Please upload a document"),
                  otherwise: (schema) => schema.nullable(),
                }),
              previewUrl: Yup.string().nullable(),
            }),
        }),
    }),
    form1Curriculum6: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form1Curriculum71: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form1Curriculum7Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form1Curriculum81: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form1Curriculum84: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
  }),
  // Form 2 Validations
  Yup.object().shape({
    form2Faculty15: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form2Faculty16Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form2Faculty18: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form2Faculty19Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form2Faculty3: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form2Faculty4Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form2Faculty6: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form2Faculty7Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form2Faculty9: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form2Faculty10Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form2Faculty12: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form2Faculty13Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
  }),
  // Form 3 Validations
  Yup.object().shape({
    form3Infrastructure1: Yup.array()
      .length(12, "You must add exactly 12 items Essential form.")
      .of(
        Yup.object().shape({
          number: Yup.string().required("Required"),
          details: Yup.string().required("Required"),
        })
      ),
    form3InfrastructureAuxilliary: Yup.array()
      .length(9, "You must add exactly 9 items in Auxilliary form.")
      .of(
        Yup.object().shape({
          number: Yup.string().required("Required"),
          details: Yup.string().required("Required"),
        })
      ),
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
    form3Infrastructure22: Yup.array().of(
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
    form3Infrastructure2Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form3Infrastructure3: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form3Infrastructure4: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form3Infrastructure42: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form3Infrastructure4Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form3Infrastructure5: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form3Infrastructures6: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
  }),
  // Form 4 Validations
  Yup.object().shape({
    form4Financial4: Yup.array()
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
    form4Financial4Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form4Financial26: Yup.array()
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
    form4Financial26Doc: Yup.array()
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
    form4Financial5Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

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
    form4Financial12Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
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
    form4Financial14Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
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
    form4Financial21Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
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
    form4Financial22Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form4Financial3: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
  }),
  // Form 5 Validations
  Yup.object().shape({
    form5Strategy: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form5IndustryAcademiaLinkage: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form5AssessmentComponents: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form5LearningDiversitySupport: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form5AcademicGrievanceRedressal: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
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
    form5EffectiveUses: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
  }),
  // Form 6 Validations
  Yup.object().shape({
    form6Field1: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form6Field2: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form6Field3: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form6Field4: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form6Field5: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form6Field6Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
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
    form6Field9Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form6Field10: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form6Field11: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),

    form6Field12: Yup.boolean().required("Please select Yes or No"),
    form6Field12Doc: Yup.array().when("form6Field12", {
      is: true,
      then: () =>
        Yup.array()
          .of(
            Yup.object().shape({
              purpose: Yup.string().required(
                "Purpose is required when selected"
              ),

              fileId: Yup.string().required("Please upload a file"),
            })
          )
          .min(1, "At least one document is required"),

      otherwise: () =>
        Yup.array().of(
          Yup.object().shape({
            purpose: Yup.string().notRequired(),
            fileId: Yup.string().notRequired(),
          })
        ),
    }),
  }),
  // Form 7 Validations
  Yup.object().shape({
    form7Field1: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form7Field2: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form7Field3: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form7Field4: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form7Field5: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form7Field6: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form7Field7: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form7Field8: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form7Field9: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form7Field10: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form7Field11: Yup.array()
      .of(
        Yup.object().shape({
          collaborationId: Yup.string().required(),
          national: Yup.boolean().required(),
          international: Yup.boolean().required(),
          supportingDocuments: Yup.array(),
        })
      )
      .test(
        "check-supporting-docs-based-on-none",
        "Supporting documents required",
        function (arr) {
          if (!arr) return true;

          // 1️ Find the "None of the above" object
          const noneItem = arr.find(
            (x) => x.label?.toLowerCase() === "none of the above"
          );
          // If noneItem doesn't exist → normal validation only
          if (!noneItem) return true;
          // 2️ If none national OR international is TRUE → skip all validation
          if (noneItem.national || noneItem.international) {
            return true;
          }
          // 3️ If none national & international both FALSE → validate others
          const isNoneUnchecked = !noneItem.national && !noneItem.international;
          if (isNoneUnchecked) {
            let errorObj = {};

            for (const item of arr) {
              if (item.label.toLowerCase() === "none of the above") continue; // skip None of the Above

              if (!item?.national && !item?.international) {
                errorObj[
                  item.label
                ] = `${item.label} Requires a National or International Selection`;
              } else {
                if (item?.supportingDocuments?.length === 0) {
                  errorObj[
                    item.label
                  ] = `${item.label} Requires a Supporting Document`;
                } else {
                  if (item?.supportingDocuments[0]?.fileId == undefined) {
                    errorObj[
                      item.label
                    ] = `${item.label}, please click the Upload icon`;
                  }
                }
              }
            }
            // If errors exist, throw Yup validation error
            if (Object.keys(errorObj).length > 0) {
              return this.createError({
                message: JSON.stringify(errorObj), // <-- VALID
                params: { errorObj }, // <-- EASY ACCESS IN FORM
              });
            }
          }

          return true;
        }
      ),
  }),
  // Form 8 Validations
  Yup.object().shape({
    form8Student32: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form8Student25: Yup.array()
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
    form8Student1Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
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
    form8Student2Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form8Student3: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form8Student31: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form8Student3Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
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
    form9External13: Yup.array()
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
    form9External1Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form9External7: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form9External9: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form9External22: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form9External2: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form9External21: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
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
    form9External31: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form9External4: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form9External41: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form9External4Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form9External5: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form9External51: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form9External5Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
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
    form9External6Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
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
    form9External7Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
  }),
  // Form 10 Validations
  Yup.object().shape({
    form10Field17: Yup.boolean().required("Please select Yes or No"),
    form10Field17Doc: Yup.array().when("form10Field17", {
      is: true,
      then: () =>
        Yup.array()
          .of(
            Yup.object().shape({
              purpose: Yup.string().required(
                "Purpose is required when selected"
              ),

              fileId: Yup.string().required("Please upload a file"),
            })
          )
          .min(1, "At least one document is required"),

      otherwise: () =>
        Yup.array().of(
          Yup.object().shape({
            purpose: Yup.string().notRequired(),
            fileId: Yup.string().notRequired(),
          })
        ),
    }),
    form10Field18: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form10Field18Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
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
    form10Field10Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form10Field14: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form10Field15: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form10Field16: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form10Field11: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form10Field12: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form10Field13: Yup.array()
      .min(1, "Please select at least one option.")
      .of(
        Yup.object().shape({
          optionId: Yup.number().required(),
          documents: Yup.object().shape({
            purpose: Yup.string().required(),
            fileId: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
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
