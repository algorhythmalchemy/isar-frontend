// In GeneralDetailsValidationSchema.js

import * as Yup from "yup";
import dayjs from "dayjs";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";

dayjs.extend(isSameOrAfter);

const emailRegex =
  /^[_A-Za-z0-9-\\+]+(\.[_A-Za-z0-9-]+)*@[A-Za-z0-9-]+(\.[A-Za-z0-9]+)*(\.[A-Za-z]{2,})$/;
const websiteRegex =
  /^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[^\s]*)?$/;
const digitsOnlyRegex = /^[0-9]+$/;
// This is the new, corrected schema structure
export const getValidationSchema = (t) =>
  Yup.object({
    // General Information Step 2
    universityName: Yup.string()
      .required(t("University name is required"))
      .min(5, t(t("Minimum 5 characters required")))
      .max(250, t(t("Maximum 250 characters allowed")))
      .matches(
        /^[A-Za-z .\-()/,'&]+$/,
        t(
          "Only alphabets and the following characters are allowed: . - ( ) / , ' &"
        )
      ),

    aisheCertificateFileId: Yup.string().required(t("File required")),
    addressLine1: Yup.string()
      .required(t("Address Line 1 is required"))
      .min(10, t("Minimum 10 characters required"))
      .max(500, t("Maximum 500 characters allowed")),

    addressLine2: Yup.string()
      .nullable()
      .notRequired()
      .test(
        "addressLine2-length",
        t("Must be between 10 and 500 characters"),
        function (value) {
          if (!value) return true; // if empty/null, skip length check
          return value.length >= 10 && value.length <= 500;
        }
      ),

    state: Yup.string().required(t("state Required")),
    district: Yup.string().required(t("district Required")),
    city: Yup.string()
      .required(t("City is required"))
      .min(2, t("Minimum 2 characters required"))
      .max(100, t(t("Maximum 100 characters allowed"))),

    pincode: Yup.string()
      .required(t("Pincode is required"))
      .min(6, t("Pincode must be 6 digits"))
      .max(6, t("Pincode must be 6 digits"))
      .matches(
        /^[1-9][0-9]{5}$/,
        t("Pincode must be exactly 6 digits and cannot start with 0")
      ),
    location: Yup.string().required(t("Location Type should be selected")),
    website: Yup.string()
      .required(t("Website is required"))
      .min(5, t("Minimum 5 characters required"))
      .max(100, t(t("Maximum 100 characters allowed")))
      .matches(websiteRegex, t("Invalid website URL format")),

    // Communication Section
    instiHeadName: Yup.string()
      .required("Name is required")
      .min(5, t("Minimum 5 characters required"))
      .max(100, t(t("Maximum 100 characters allowed")))
      .matches(
        /^[A-Za-z.& ]+$/,
        t("Only alphabets, dot (.), space, and ampersand (&) are allowed")
      ),

    instiDesignation: Yup.string()
      .required(t("Designation is required"))
      .min(2, t("Minimum 2 characters required"))
      .max(100, t(t("Maximum 100 characters allowed")))
      .matches(
        /^[a-zA-Z\s.,&]*$/,
        t(
          "Only alphabets, dot (.), space, ampersand (&), and comma (,) are allowed"
        )
      ),

    instiRegisteredMobile: Yup.string()
      .required(t("Mobile number is required"))
      .matches(/^\d{10}$/, t("Enter a valid 10-digit mobile number")),

    instiAlternateMobile: Yup.string()
      .nullable()
      .matches(
        /^[5-9]\d{9}$/,
        t("Mobile number must be 10 digits and should be a valid mobile number")
      )
      .notRequired(),

    instiRegisteredEmail: Yup.string()
      .required(t("Email is required"))
      .min(10, t("Minimum 10 characters required"))
      .max(100, t("Maximum 100 characters allowed"))
      .matches(emailRegex, t("Must be a valid email")),

    instiAlternateEmail: Yup.string()
      .nullable()
      .notRequired()
      .test("valid-email", t("Must be a valid email"), function (value) {
        if (!value) return true;
        return emailRegex.test(value);
      })
      .min(10, t("Minimum 10 characters required"))
      .max(100, t("Maximum 100 characters allowed")),

    iqacName: Yup.string()
      .required(t("Name is required"))
      .min(5, t("Minimum 5 characters required"))
      .max(100, t(t("Maximum 100 characters allowed")))
      .matches(
        /^[A-Za-z.& ]+$/,
        t("Only alphabets, dot (.), space, and ampersand (&) are allowed")
      ),

    iqacDesignation: Yup.string()
      .required(t("Designation is required"))
      .min(2, t("Minimum 2 characters required"))
      .max(100, t("Maximum 100 characters allowed"))
      .matches(
        /^[a-zA-Z\s.,&]*$/,
        t(
          "Only alphabets, dot (.), space, ampersand (&), and comma (,) are allowed"
        )
      ),

    iqacMobile: Yup.string()
      .required(t("Mobile number is required"))
      .min(10, t("Mobile number must be 10 digits"))
      .max(10, t("Mobile number must be 10 digits"))
      .matches(
        /^[5-9]\d{9}$/,
        t("Mobile number must be 10 digits and should be a valid mobile number")
      ),

    iqacAlternateMobile: Yup.string()
      .nullable()
      .notRequired()
      .matches(
        /^[5-9]\d{9}$/,
        "Mobile number must be 10 digits and should be a valid mobile number"
      )
      .min(10, t("Must be 10 digits"))
      .max(10, t("Must be 10 digits")),

    iqacEmail: Yup.string()
      .required(t("Official email is required"))
      .min(10, t("Minimum 10 characters required"))
      .max(100, t("Maximum 100 characters allowed"))
      .matches(emailRegex, t("Enter a valid email")),

    iqacAlternateEmail: Yup.string()
      .nullable()
      .notRequired()
      .test("valid-alt-email", t("Enter a valid email"), function (value) {
        if (!value) return true;
        return emailRegex.test(value);
      })
      .min(10, t("Minimum 10 characters required"))
      .max(100, t("Maximum 100 characters allowed")),

    natureOfUniversityAct: Yup.string().required(t("select any one value")),
    // specialStatus: Yup.string().required('Required'),
    natureByManagement: Yup.string().required(t("select any one value")),
    genderSpecific: Yup.string().required(t("select any one value")),

    minorityStatus: Yup.string().required(t("select any one value")),
    minorityStatusYesFileId: Yup.string()
      .nullable()
      .test(
        "required-if-minorityStatus-yes",
        t(
          'Required when Minority Status is "yes". Supported documents must be uploaded in PDF format.'
        ),
        function (value) {
          const { minorityStatus } = this.parent;

          if (minorityStatus === "yes") {
            return !!value; // ✅ file ID is required when 'yes'
          }
          return true; // ✅ valid if minorityStatus is not 'yes'
        }
      ),

    typeOfUniversity: Yup.string().required(t("select any one value")),
    specificType: Yup.string().required(t("select any one value")),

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

    previouslyAccredited: Yup.string().required(t("Required")),
    // if yes
    previouslyAccreditedYes: Yup.array().of(
      Yup.object().shape({
        cycle: Yup.string().test(
          "cycle-validation",
          t("Cycle is required and must be 1–5 digits"),
          function (value) {
            const { previouslyAccredited } = this.options.context || {};
            if (previouslyAccredited !== "yes") return true;
            if (!value)
              return this.createError({ message: t("Cycle is required") });
            if (value.length < 1 || value.length > 5) {
              return this.createError({
                message: t("Cycle must be 1 to 5 digits long"),
              });
            }
            if (!digitsOnlyRegex.test(value)) {
              return this.createError({
                message: t("Only digits are allowed"),
              });
            }
            return true;
          }
        ),

        grade: Yup.string().required(t("Grade is required")),
        // grade: Yup.string().test(
        //   'grade-validation',
        //   'Grade is required and must be 1–3 valid characters',
        //   function (value) {
        //     const { previouslyAccredited } = this.options.context || {};
        //     if (previouslyAccredited !== 'yes') return true;
        //     if (!value) return this.createError({ message: 'Grade is required' });
        //     if (value.length < 1 || value.length > 3) {
        //       return this.createError({ message: 'Grade must be 1 to 3 characters long' });
        //     }
        //     if (!gradeRegex.test(value)) {
        //       return this.createError({ message: 'Only alphabets and + are allowed' });
        //     }
        //     return true;
        //   },
        // ),

        // cgpa: Yup.string().test(
        //   'cgpa-validation',
        //   'CGPA is required and must be valid',
        //   function (value) {
        //     const { previouslyAccredited } = this.options.context || {};
        //     if (previouslyAccredited !== 'yes') return true;
        //     if (!value) return this.createError({ message: 'CGPA is required' });
        //     if (value.length < 1 || value.length > 5) {
        //       return this.createError({ message: 'CGPA must be 1 to 5 characters long' });
        //     }
        //     if (!cgpaRegex.test(value)) {
        //       return this.createError({ message: 'Only digits and dot (.) are allowed' });
        //     }
        //     return true;
        //   },
        // ),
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
        //   .nullable()
        //   .test(
        //     'declarationDate-validation',
        //     'Declaration date is required and must be in the past',
        //     function (value) {
        //       const { previouslyAccredited } = this.options.context || {};
        //       if (previouslyAccredited !== 'yes') return true;

        //       if (!value) {
        //         return this.createError({ message: 'Declaration date is required' });
        //       }

        //       const selectedDate = dayjs(value).startOf('day');
        //       const today = dayjs().startOf('day');

        //       if (selectedDate.isAfter(today)) {
        //         return this.createError({
        //           message: 'Declaration date must be less than or equal to today',
        //         });
        //       }

        //       return true;
        //     },
        //   )
        //   .test(
        //     'is-after-establishment',
        //     'Declaration date must be after Date of Establishment',
        //     function (value) {
        //       const { doeotuDate } = this.options.context || {};
        //       if (!doeotuDate || !value) return true;
        //       return new Date(value) > new Date(doeotuDate);
        //     },
        //   ),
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
    ),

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
      // addressLine2: Yup.object({
      //   clarificationResponse: Yup.string().when("isClarificationRequired", {
      //     is: true,
      //     then: (schema) => schema.required(t("Clarification response is required")),
      //   }),
      // }),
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
      // alternateMobileNumber: Yup.object({
      //   clarificationResponse: Yup.string().when("isClarificationRequired", {
      //     is: true,
      //     then: (schema) => schema.required(t("Clarification response is required")),
      //   }),
      // }),
      // alternateEmailId: Yup.object({
      //   clarificationResponse: Yup.string().when("isClarificationRequired", {
      //     is: true,
      //     then: (schema) => schema.required(t("Clarification response is required")),
      //   }),
      // }),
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
      natureByAct: Yup.object({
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

      specialStatus: Yup.object({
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

      type: Yup.object({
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
      discipline: Yup.object({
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

    minorityStatusObj: Yup.object({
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
      female: Yup.object({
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
