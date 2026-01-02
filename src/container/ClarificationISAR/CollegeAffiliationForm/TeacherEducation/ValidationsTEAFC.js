import * as Yup from "yup";

export const stepSchemas = [
  // Form 0 Validations
  Yup.object().shape({
    form0Field1: Yup.array()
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
    form0Field1Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form0Field2: Yup.array()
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
    form0Field2Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form0Field3: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form0Field3Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form0Field4: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form0Field4Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
  }),
  // Form 1 Validations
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

    form1ComprehensiveFeedback: Yup.array()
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
                  purpose !== "No LMS Facility" &&
                  purpose !== "No Feedback",
                then: (schema) => schema.required("please Upload Document"),
                otherwise: (schema) => schema.nullable(),
              }),
            previewUrl: Yup.string()
              .nullable()
              .when("purpose", {
                is: (purpose) =>
                  purpose !== "None of the above" &&
                  purpose !== "No LMS Facility" &&
                  purpose !== "No Feedback",
                then: (schema) => schema.required("Preview URL is required"),
                otherwise: (schema) => schema.nullable(),
              }),
          }),
        })
      ),
    form1CurriculumIndian: Yup.array()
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
                  purpose !== "No LMS Facility" &&
                  purpose !== "No Feedback",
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
    form1CurriculumFeedback: Yup.array()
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
  // Form 2 Validations
  Yup.object().shape({
    form2FacultyTeachersWithDoctoralOrEquivalentCount: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form2FacultyQualityDoctoralDoc1: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),

    form2FacultyTotalFacultyTeachingExperienceYears: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form2FacultyQualityExperienceDoc2: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form2FacultyTeachersInDevelopmentProgramsCount: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form2FacultyDevelopmentDoc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
    form2FacultySponsoredForTrainingCount: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form2FacultyDevelopmentTrainingDoc2: Yup.array()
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
    form3Infrastructure4: Yup.string()
      .required("This field is required")
      .matches(/^\d+$/, "Only numeric values are allowed"),
    form3Infrastructure1: Yup.array()
      .length(10, "You must add exactly 10 items Essential form.")
      .of(
        Yup.object().shape({
          // Define the shape of each object in the array, e.g.:
          number: Yup.string().required("Required"),
          details: Yup.string().required("Required"),
        })
      ),
    form3InfrastructureAuxilliary2: Yup.array()
      .length(3, "You must add exactly 3 items in Auxilliary form.")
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

    form5InternalAssessment: Yup.array()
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
    form5FieldEngagement: Yup.array()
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
    form5FieldEngagement1: Yup.array()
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
    form5FieldEngagement2: Yup.array()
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
    form5FieldEngagement3: Yup.array()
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
    form5FieldEngagement4: Yup.array()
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
    form5FieldEngagement5: Yup.array()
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
    form6Field4Mulity: Yup.array()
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
    form6Field9Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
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
    form7Field3: Yup.array()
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
    form7Field4: Yup.array()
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

    form9External5Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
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
  // Form 10 Validations
  Yup.object().shape({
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
    form10Field10Doc: Yup.array()
      .of(
        Yup.object().shape({
          fileId: Yup.string().required("Please upload a file"),
          previewUrl: Yup.string().required(),
        })
      )
      .min(1, "At least one supporting document is required"),
  }),
];
