// In GeneralDetailsValidationSchema.js

import * as Yup from "yup";
import dayjs from "dayjs";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";

dayjs.extend(isSameOrAfter);

const emailRegex =
  /^[_A-Za-z0-9-\\+]+(\.[_A-Za-z0-9-]+)*@[A-Za-z0-9-]+(\.[A-Za-z0-9]+)*(\.[A-Za-z]{2,})$/;
const websiteRegex =
  /^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[^\s]*)?$/;

// This is the new, corrected schema structure
export const getValidationSchema = (t) =>
  Yup.object({
    // General Information Step 2
    // --- 2.1 & 2.2: Top-level fields ---
    collegeName: Yup.string()
      .matches(
        /^[A-Za-z .\-()\/,'&]+$/,
        t("Only alphabets and characters . - ( ) / , ' & are allowed")
      )
      .required(t("Required")),
    aisheCertificateFileId: Yup.string().required(t("File required")),
    addressLine1: Yup.string()
      .required(t("Address Line 1 Required"))
      .min(10, t("Minimum 10 characters required"))
      .max(500, t("Maximum 500 characters allowed")),

    addressLine2: Yup.string()
      .min(10, t("Minimum 10 characters required"))
      .max(500, t("Maximum 500 characters allowed")),
    state: Yup.string().required(t("state Required")),
    district: Yup.string().required(t("district Required")),
    city: Yup.string().required(t("city Required")),
    pincode: Yup.string()
      .required(t("Pincode is required"))
      .min(6, t("Pincode must be 6 digits"))
      .max(6, t("Pincode must be 6 digits"))
      .matches(
        /^[1-9][0-9]{5}$/,
        t("Pincode must be exactly 6 digits and cannot start with 0")
      ),
    location: Yup.string()
      .oneOf(
        ["Urban", "Semi-Urban", "Rural", "Tribal/Hilly"],
        "Invalid location selected"
      )
      .required(t("Location is required")),
    website: Yup.string()
      .matches(websiteRegex, t("Enter a valid URL"))
      .min(5, t("Minimum 10 characters required"))
      .max(100, t("Maximum 500 characters allowed"))
      .required(t("Website URL is required")),

    // Communication Section
    instiHeadName: Yup.string()
      .matches(
        /^[A-Za-z.&\s]+$/,
        t("Only alphabets, dot (.), space, and & are allowed")
      )
      .required(t("Name of the Head of the Institution required")),

    instiDesignation: Yup.string()
      .matches(
        /^[A-Za-z.,&\s]*$/,
        t("Only alphabets, dot (.), comma (,), space, and & are allowed")
      )
      .required(t("Designation is required")),

    instiRegisteredMobile: Yup.string()
      .required(t(t("Mobile number is required")))
      .test("valid-mobile", t("Enter a valid mobile number"), (value) =>
        /^\d{10}$/.test(value || "")
      ),

    instiAlternateMobile: Yup.string()
      .nullable()
      .test(
        "valid-alt",
        t("Alternate mobile must be 10 digits"),
        function (value) {
          if (!value) return true; // allow empty
          return /^\d{10}$/.test(value);
        }
      ),

    instiRegisteredEmail: Yup.string()
      .matches(emailRegex, t(t("Enter a valid email address")))
      .required(t("Email is required")),

    instiAlternateEmail: Yup.string()
      .nullable()
      .matches(emailRegex, t(t("Enter a valid email address"))),

    iqacName: Yup.string()
      .matches(
        /^[A-Za-z.&\s]+$/,
        t("Only alphabets, dot (.), space, and & are allowed")
      )
      .required(t("Name of the IQAC Director required")),

    iqacDesignation: Yup.string()
      .matches(
        /^[A-Za-z.,&\s]*$/,
        t("Only alphabets, dot (.), comma (,), space, and & are allowed")
      )
      .required(t("Designation is required")),

    iqacMobile: Yup.string()
      .matches(/^[0-9]{10}$/, t("Enter valid 10-digit mobile number"))
      .required(t("Mobile number is required")),

    iqacAlternateMobile: Yup.string()
      .matches(/^[0-9]{10}$/, t("Enter valid 10-digit mobile number"))
      .notRequired(),

    iqacEmail: Yup.string()
      .matches(emailRegex, t("Enter a valid email address"))
      .required(t("Email is required")),

    iqacAlternateEmail: Yup.string()
      .matches(emailRegex, t("Enter a valid email"))
      .notRequired(),

    // 2.8 Minority Status of the College
    minorityStatus: Yup.string().required(
      t("Minority status of the college required")
    ),
    minorityStatusYesFileId: Yup.string().when("minorityStatus", {
      is: "yes",
      then: (schema) => schema.required(t("File required")),
      otherwise: (schema) => schema.notRequired(),
    }),
    // 2.9 Nature of the College by Management

    natureByManagement: Yup.string()
      .oneOf(["Private", "Government"], "Invalid selection")
      .required(t("Nature of the College by Management is required")),

    natureOfFunding: Yup.string().when("natureByManagement", {
      is: "Private",
      then: (schema) => schema.required(t("Nature of the College required")),
      otherwise: (schema) => schema.notRequired(),
    }),
    // 2.10 Specify the College by Gender
    genderSpecific: Yup.string().required(
      t("Specify the College by Gender required")
    ),

    // --- 2.11: Student Enrollment ---
    maleStudents: Yup.number()
      .typeError(t("Only digits are allowed"))
      .required(t("Male student count is required"))
      .min(0, t("Minimum value is 0"))
      .max(100000, t("Maximum value is 100000"))
      .test(
        "male-count-for-womens-college",
        t("Male student count must be 0 for a Women's College"),
        function (value) {
          // 'this.parent' refers to the entire form's values object
          const { genderSpecific } = this.parent;
          if (genderSpecific === "Women's College") {
            return value === 0; // Must be 0
          }
          return true; // Otherwise, any value is fine
        }
      ),

    femaleStudents: Yup.number()
      .typeError(t("Only digits are allowed"))
      .required(t("Female student count is required"))
      .min(0, t("Minimum value is 0"))
      .max(100000, t("Maximum value is 100000"))
      .test(
        "female-count-for-mens-college",
        t("Female student count must be 0 for a Men's College"),
        function (value) {
          const { genderSpecific } = this.parent;
          if (genderSpecific === "Men's College") {
            return value === 0; // Must be 0
          }
          return true; // Otherwise, any value is fine
        }
      ),

    transgenderStudents: Yup.number()
      .typeError(t("Only digits are allowed"))
      .required(t("Transgender student count is required"))
      .min(0, t("Minimum value is 0"))
      .max(100000, t("Maximum value is 100000")),

    // --- 2.12: Accreditation ---
    // 2.12 Are you previously accredited?
    previouslyAccredited: Yup.string().required(
      t("Are you previously accredited required")
    ),
    // if yes
    previouslyAccreditedYes: Yup.array()
      .of(
        Yup.object().shape({
          cycle: Yup.string()
            .matches(/^[1-5]$/, t("Cycle must be a digit between 1 and 5"))
            .required(t("Cycle is required")),

          grade: Yup.string()
            // .matches(/^[A-Za-z+]+$/, 'Only alphabets and "+" are allowed')
            // .min(1)
            // .max(3, 'Grade must be at most 3 characters')
            .required(t("Grade is required")),

          cgpa: Yup.number()
            .typeError(t("CGPA must be a number"))
            .required(t("CGPA is required"))
            .min(1, t("Minimum CGPA is 1.0"))
            .max(4, t("Maximum CGPA is 4.0"))
            .test(
              "max-2-decimal",
              t("Only up to two decimal places are allowed"),
              (value) => {
                if (value == null) return true; // allow Yup to handle required
                return /^\d+(\.\d{1,2})?$/.test(value.toString());
              }
            ),

          // declarationDate: Yup.date()
          //   .required('Declaration date is required')
          //   .max(new Date(), 'Declaration date must be in the past'),

          declarationDate: Yup.date()
            .required(t("Declaration date is required"))
            .max(new Date(), t("Declaration date must be in the past"))
            .test(
              "is-after-establishment",
              t("Declaration date must be after Date of Establishment"),
              function (value) {
                const { doeotuDate } = this.options.context;

                if (!doeotuDate || !value) return true;

                const establishmentDate = dayjs(doeotuDate, "MM-YYYY").startOf(
                  "month"
                );
                const declaration = dayjs(value);

                return declaration.isAfter(establishmentDate, "day"); // strictly after
              }
            ),
        })
      )
      .max(10, t("You can only enter up to 10 accreditation records")),

    // --- CLARIFICATION OBJECTS ---
    // This section validates the "Clarification response" TextFields,
    // making them required only when their corresponding `isClarificationRequired` flag is true.
    institutionDetails: Yup.object({
      name: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
      aisheCertificateDocument: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
      addressLine1: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
      addressLine2: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
      townOrCity: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
      district: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
      state: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
      pincode: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
      locationType: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
      websiteUrl: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
    }),

    communicationDetails: Yup.object({
      headOfInstitution: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
      headDesignation: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
      alternateMobileNumber: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
      alternateEmailId: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
    }),

    qualityAssuranceDetails: Yup.object({
      iqacDirectorName: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
      directorDesignation: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
      primaryMobileNumber: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
      alternateMobileNumber: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
      officialEmailId: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
      alternateEmailId: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
    }),

    classification: Yup.object({
      genderClassification: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
      natureByManagement: Yup.object({
        ownership: Yup.object({
          clarificationResponse: Yup.string().when("isClarificationRequired", {
            is: true,
            then: (schema) =>
              schema
                .min(
                  5,
                  t("Clarification response must be at least 5 characters")
                )
                .max(
                  500,
                  t("Clarification response cannot exceed 500 characters")
                )
                .required(t("Clarification response is required")),
          }),
        }),
        privateCategory: Yup.object({
          clarificationResponse: Yup.string().when("isClarificationRequired", {
            is: true,
            then: (schema) =>
              schema
                .min(
                  5,
                  t("Clarification response must be at least 5 characters")
                )
                .max(
                  500,
                  t("Clarification response cannot exceed 500 characters")
                )
                .required(t("Clarification response is required")),
          }),
        }),
      }),
    }),

    minorityStatusObj: Yup.object({
      minorityInstitution: Yup.object({
        // Corresponds to the radio button's clarification
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
      minorityCertificateDocument: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
    }),

    studentEnrollment: Yup.object({
      male: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
      // female: Yup.object({
      //   clarificationResponse: Yup.string().when("isClarificationRequired", {
      //     is: true,
      //     then: (schema) => schema.required(t("Clarification response is required")),
      //   }),
      // }),
      transgender: Yup.object({
        clarificationResponse: Yup.string().when("isClarificationRequired", {
          is: true,
          then: (schema) =>
            schema
              .min(5, t("Clarification response must be at least 5 characters"))
              .max(
                500,
                t("Clarification response cannot exceed 500 characters")
              )
              .required(t("Clarification response is required")),
        }),
      }),
    }),

    accreditationRecords: Yup.array().of(
      Yup.object({
        cycle: Yup.object({
          clarificationResponse: Yup.string().when("isClarificationRequired", {
            is: true,
            then: (schema) =>
              schema
                .min(
                  5,
                  t("Clarification response must be at least 5 characters")
                )
                .max(
                  500,
                  t("Clarification response cannot exceed 500 characters")
                )
                .required(t("Clarification response is required")),
          }),
        }),
        grade: Yup.object({
          clarificationResponse: Yup.string().when("isClarificationRequired", {
            is: true,
            then: (schema) =>
              schema
                .min(
                  5,
                  t("Clarification response must be at least 5 characters")
                )
                .max(
                  500,
                  t("Clarification response cannot exceed 500 characters")
                )
                .required(t("Clarification response is required")),
          }),
        }),
        cgpa: Yup.object({
          clarificationResponse: Yup.string().when("isClarificationRequired", {
            is: true,
            then: (schema) =>
              schema
                .min(
                  5,
                  t("Clarification response must be at least 5 characters")
                )
                .max(
                  500,
                  t("Clarification response cannot exceed 500 characters")
                )
                .required(t("Clarification response is required")),
          }),
        }),
        declarationDate: Yup.object({
          clarificationResponse: Yup.string().when("isClarificationRequired", {
            is: true,
            then: (schema) =>
              schema
                .min(
                  5,
                  t("Clarification response must be at least 5 characters")
                )
                .max(
                  500,
                  t("Clarification response cannot exceed 500 characters")
                )
                .required(t("Clarification response is required")),
          }),
        }),
      })
    ),
  });

export const AcademicValidationSchema = Yup.object({
  // --- Main Field Validations ---

  typeOfCollege: Yup.string().required(
    "Please select an option of Type of College"
  ),
  typeOfCollegeFile: Yup.string().required(
    "Please select the type of college option and upload the file"
  ),

  // 3.2 SRA Recognition (Conditional on Stand-alone + Yes)
  isSRA: Yup.string().when("typeOfCollege", {
    is: "Stand-alone Institution",
    then: (schema) =>
      schema.required("Please select an option for SRA Recognition"),
    otherwise: (schema) => schema.notRequired(),
  }),

  sraRecognitions: Yup.array().when(["typeOfCollege", "isSRA"], {
    is: (type, isSRA) => type === "Stand-alone Institution" || isSRA === "yes",
    then: (schema) =>
      schema
        .of(
          Yup.object().shape({
            sraRecognition: Yup.string().required(
              "SRA Recognition is required"
            ),
            isSRAFileId: Yup.string().required("File is required"),
            // isSRAFile: Yup.mixed().test(
            //   'file-check',
            //   'Please upload the SRA approval file (PDF only)',
            //   function (value) {
            //     if (!value) return false;
            //     if (typeof value === 'string') return true;
            //     return value?.type === 'application/pdf';
            //   },
            // ),
          })
        )
        .min(1, "At least one SRA recognition is required"),
    otherwise: (schema) => schema.notRequired(),
  }),

  // 3.3 Affiliations (Required if NOT Stand-alone)
  affiliations: Yup.array().when("typeOfCollege", {
    is: (val) => val !== "Stand-alone Institution",
    then: (schema) =>
      schema
        .of(
          Yup.object().shape({
            state: Yup.string().required("State is required"),
            university: Yup.string().required("University is required"),
            file: Yup.string().required("File is required"),
          })
        )
        .min(1, "At least one affiliation is required"),
    otherwise: (schema) => schema.notRequired(),
  }),

  //3.4 Specific Type of College(Discipline)
  specTypeOfCollege: Yup.string().required("Please select an option"),

  // 3.5 Recognition Details (UGC)
  section2fFileId: Yup.string().when("section2f", {
    is: "yes",
    then: (s) => s.required("File is required for Section 2(f)"),
  }),

  section2fDate: Yup.string()
    .nullable()
    .when("section2f", {
      is: "yes",
      then: (s) => s.required("Date is required for Section 2(f)"),
    }),

  section12B: Yup.string().required(
    "Please select an option for Section 12(B)"
  ),

  section12BFileId: Yup.string().when("section12B", {
    is: "yes",
    then: (s) => s.required("File is required for Section 12(B)"),
  }),

  section12BDate: Yup.string()
    .nullable()
    .when("section12B", {
      is: "yes",
      then: (s) => s.required("Date is required for Section 12(B)"),
    }),

  // 3.6 Programmes
  programmes: Yup.array()
    .of(
      Yup.object({
        level: Yup.string().required("Program level is required"),
        numberOfProgrammes: Yup.string()
          .required("Number of Programmes is required")
          .matches(/^\d+$/, "Only digits are allowed")
          .test("max-10", "Max 10", (val) => !val || parseInt(val) <= 10),

        // Clarification for level and numberOfProgrammes
        levelClarificationResponse: Yup.string().when(
          "level_isClarificationRequired",
          {
            is: true,
            then: (s) => s.required("Clarification is required"),
          }
        ),
        numberOfProgrammesClarificationResponse: Yup.string().when(
          "numberOfProgrammes_isClarificationRequired",
          {
            is: true,
            then: (s) => s.required("Clarification is required"),
          }
        ),

        // Discipline Validation
        disciplines: Yup.array().when("numberOfProgrammes", {
          is: (val) => !!val && parseInt(val, 10) > 0,
          then: (schema) =>
            schema
              .of(
                Yup.object({
                  // Your existing discipline schema fields...
                  degree: Yup.string().required("Degree is required"),
                  specialization: Yup.string().required(
                    "Specialization is required"
                  ),
                  // ...etc.

                  // Add clarification validation for each discipline field here
                  // e.g., degreeClarificationResponse: Yup.string().when(...)
                })
              )
              .min(1, "At least one discipline is required"),
        }),
      })
    )
    .min(1, "At least one programme level is required"),

  // --- All Conditional Clarification Validations ---
  typeOfCollegeClarificationResponse: Yup.string().when(
    "typeOfCollege_isClarificationRequired",
    {
      is: true,
      then: (s) => s.required("Clarification is required"),
    }
  ),
  typeOfCollegeFileClarificationResponse: Yup.string().when(
    "typeOfCollegeFile_isClarificationRequired",
    {
      is: true,
      then: (s) => s.required("Clarification is required"),
    }
  ),
  specTypeOfCollegeClarificationResponse: Yup.string().when(
    "specTypeOfCollege_isClarificationRequired",
    {
      is: true,
      then: (s) => s.required("Clarification is required"),
    }
  ),
  section2fClarificationResponse: Yup.string().when(
    "section2f_isClarificationRequired",
    {
      is: true,
      then: (s) => s.required("Clarification is required"),
    }
  ),
  section2fFileClarificationResponse: Yup.string().when(
    "section2fFile_isClarificationRequired",
    {
      is: true,
      then: (s) => s.required("Clarification is required"),
    }
  ),
  section2fDateClarificationResponse: Yup.string().when(
    "section2fDate_isClarificationRequired",
    {
      is: true,
      then: (s) => s.required("Clarification is required"),
    }
  ),
  section12BClarificationResponse: Yup.string().when(
    "section12B_isClarificationRequired",
    {
      is: true,
      then: (s) => s.required("Clarification is required"),
    }
  ),
  section12BFileClarificationResponse: Yup.string().when(
    "section12BFile_isClarificationRequired",
    {
      is: true,
      then: (s) => s.required("Clarification is required"),
    }
  ),
  section12BDateClarificationResponse: Yup.string().when(
    "section12BDate_isClarificationRequired",
    {
      is: true,
      then: (s) => s.required("Clarification is required"),
    }
  ),
});
