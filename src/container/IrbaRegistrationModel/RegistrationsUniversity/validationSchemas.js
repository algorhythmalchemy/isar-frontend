import dayjs from "dayjs";
import * as Yup from "yup";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";

dayjs.extend(isSameOrAfter);

export const minYear = dayjs("1700-01-01");

// This will give you Dec 31st of the previous year
// export const maxYear = dayjs().subtract(1, 'year').endOf('year');
export const maxYear = dayjs().subtract(1, "year").format("YYYY-MM");
export const maxDate = dayjs();

// Custom Email Regex
const emailRegex =
  /^[_A-Za-z0-9-\+]+(\.[_A-Za-z0-9-]+)*@[A-Za-z0-9-]+(\.[A-Za-z0-9]+)*(\.[A-Za-z]{2,})$/;

const websiteRegex =
  /^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[^\s]*)?$/;

const cgpaRegex = /^[0-9.]+$/;
const gradeRegex = /^[A-Za-z+]+$/;
const digitsOnlyRegex = /^[0-9]+$/;

const nonIndiaStateRegex = /^[A-Za-z.\-(),\/ ]+$/;

export function getExpectedYear(minYear, yearsToAdd) {
  console.log("minYear", minYear);

  return dayjs(minYear).add(yearsToAdd, "year").format("YYYY-MM-DD");
}

export const fallbackSchema = Yup.object({}); // valid no-op schema

const campusSchema = Yup.object().shape({
  nameofcampus: Yup.string()
    .required("Campus name is required")
    .min(5, "Minimum 5 characters required")
    .max(200, "Maximum 200 characters allowed")
    .matches(
      /^[A-Za-z.\-()/,'& ]+$/,
      "Only alphabets and the characters . - ( ) / , ' & space are allowed"
    ),

  uploadUGCFileId: Yup.string().required(
    "Upload is required and must be a PDF"
  ),
  country: Yup.string().required("Country is required"),

  state: Yup.string().required("State is required"),
  // .test('state-condition', 'Invalid or missing state', function (value) {
  //   const { country } = this.parent;
  //   const regex = /^[A-Za-z.\-(),\/ ]+$/;

  //   if (country === 'India') {
  //     if (!value || !value.trim()) {
  //       return this.createError({ message: 'At least one state must be selected for India' });
  //     }
  //     return true;
  //   }

  //   if (!value || value.length > 100 || !regex.test(value)) {
  //     return this.createError({
  //       message: 'Only alphabets and . - ( ) / , spaces are allowed (max 100 chars)',
  //     });
  //   }

  //   return true;
  // }
  // ),

  address: Yup.string()
    .required("Address is required")
    .min(10, "Minimum 10 characters required")
    .max(500, "Maximum 500 characters allowed"),
});

const sraFileSchema = Yup.string().required("Upload is required");

const sraRecognitionSchema = Yup.object().shape({
  sraRecognition: Yup.string()
    .required("SRA Recognition is required")
    .min(1, "Must select a valid SRA"),
  isSRAFileId: sraFileSchema,
});

const validationSchemas = [
  // Basic Eligibility Step 1

  Yup.object({
    doeotuFileId: Yup.string().required("File is required"),
    doeotuDate: Yup.date()
      .nullable()
      .required("Date is required")
      .typeError("Invalid date format"),
    bostugrad: Yup.string().required("This field is required"),

    startYear1: Yup.string()
      .nullable()
      .test("startYear1-required", "Year1 is required", function (value) {
        return (
          this.parent.bostugrad !== "yes" || (!!value && /^\d{4}$/.test(value))
        );
      })
      .test("startYear1-range", function (value) {
        const { bostugrad } = this.parent;
        if (bostugrad !== "yes" || !value) return true;

        const year = parseInt(value, 10);
        const min = dayjs(minYear).year();
        const max = dayjs(maxYear).year() - 1;

        if (year < min || year > max) {
          return this.createError({
            // message: `Year must be between ${min} and ${max}`,
            message: `You are not eligible`,
          });
        }
        return true;
      })
      .test("startYear1-after-doeotuDate", function (value) {
        const { bostugrad, doeotuDate } = this.parent;
        if (bostugrad !== "yes" || !value || !doeotuDate) return true;

        const selectedYear = parseInt(value, 10);
        const minStartYear = dayjs(doeotuDate).add(2, "year").year();

        if (selectedYear < minStartYear) {
          return this.createError({
            message: `Must be at least ${minStartYear} (2 years after University establishment)`,
          });
        }
        return true;
      })
      .test("startYear1-after-startYear2", function (value) {
        const { bostugrad, startYear2 } = this.parent;
        if (bostugrad !== "yes" || !value || !startYear2) return true;

        if (parseInt(value, 10) <= parseInt(startYear2, 10)) {
          return this.createError({
            message: `Year1 should be greater than Year2`,
          });
        }
        return true;
      }),

    startYear2: Yup.string()
      .nullable()
      .test("startYear2-required", "Year2 is required", function (value) {
        return (
          this.parent.bostugrad !== "yes" || (!!value && /^\d{4}$/.test(value))
        );
      })
      .test("startYear2-range", function (value) {
        const { bostugrad } = this.parent;
        if (bostugrad !== "yes" || !value) return true;

        const year = parseInt(value, 10);
        const min = dayjs(minYear).year();
        const max = dayjs(maxDate).year() - 1;

        if (year < min || year > max) {
          return this.createError({
            message: `You are not eligible`,
            // message: `Year must be between ${min} and ${max}`,
          });
        }
        return true;
      })
      .test("startYear2-after-doeotuDate", function (value) {
        const { bostugrad, doeotuDate } = this.parent;
        if (bostugrad !== "yes" || !value || !doeotuDate) return true;

        const selectedYear = parseInt(value, 10);
        const minStartYear = dayjs(doeotuDate).add(2, "year").year();

        if (selectedYear < minStartYear) {
          return this.createError({
            message: `Must be at least ${minStartYear} (2 years after University establishment)`,
          });
        }
        return true;
      }),

    // startYear1: Yup.date()
    //   .nullable()
    //   .test('startYear1-required', 'Year1 is required', function (value) {
    //     return this.parent.bostugrad !== 'yes' || (value && dayjs(value)?.isValid());
    //   })
    //   .test('startYear1-range', 'Must be from 1700 to today', function (value) {
    //     return this.parent.bostugrad !== 'yes' || !value
    //       ? true
    //       : dayjs(value).isBetween(minYear.subtract(1, 'day'), maxYear.add(1, 'day'), null, '[]');
    //   }),
    // startYear2: Yup.date()
    //   .nullable()
    //   .test('startYear2-required', 'Year2 is required', function (value) {
    //     return this.parent.bostugrad !== 'yes' || (value && dayjs(value).isValid());
    //   })
    //   .test('startYear2-range', 'Must be from 1700 to today', function (value) {
    //     return this.parent.bostugrad !== 'yes' || !value
    //       ? true
    //       : dayjs(value).isBetween(minYear.subtract(1, 'day'), maxYear.add(1, 'day'), null, '[]');
    //   }),
  }),
  // General Information Step 2

  Yup.object({
    universityName: Yup.string()
      .required("University name is required")
      .min(5, "Minimum 5 characters required")
      .max(250, "Maximum 250 characters allowed")
      .matches(
        /^[A-Za-z .\-()/,'&]+$/,
        "Only alphabets and the following characters are allowed: . - ( ) / , ' &"
      ),

    aisheCertificateFileId: Yup.mixed().required(
      "AISHE Certificate in PDF File is Required"
    ),
    addressLine1: Yup.string()
      .required("Address Line 1 is required")
      .min(10, "Minimum 10 characters required")
      .max(500, "Maximum 500 characters allowed"),

    addressLine2: Yup.string()
      .nullable()
      .notRequired()
      .test(
        "addressLine2-length",
        "Must be between 10 and 500 characters",
        function (value) {
          if (!value) return true; // if empty/null, skip length check
          return value.length >= 10 && value.length <= 500;
        }
      ),

    state: Yup.string().required("state Required"),
    district: Yup.string().required("district Required"),
    city: Yup.string()
      .required("City is required")
      .min(2, "Minimum 2 characters required")
      .max(100, "Maximum 100 characters allowed"),

    pincode: Yup.string()
      .required("Pincode is required")
      .min(6, "Pincode must be 6 digits")
      .max(6, "Pincode must be 6 digits")
      .matches(/^[0-9]{6}$/, "Pincode must contain only digits"),
    location: Yup.string().required("Location Type should be selected"),
    website: Yup.string()
      .required("Website is required")
      .min(5, "Minimum 5 characters required")
      .max(100, "Maximum 100 characters allowed")
      .matches(websiteRegex, "Invalid website URL format"),

    // Communication Section
    instiHeadName: Yup.string()
      .required("Name is required")
      .min(5, "Minimum 5 characters required")
      .max(100, "Maximum 100 characters allowed")
      .matches(
        /^[A-Za-z.& ]+$/,
        "Only alphabets, dot (.), space, and ampersand (&) are allowed"
      ),

    instiDesignation: Yup.string()
      .required("Designation is required")
      .min(2, "Minimum 2 characters required")
      .max(100, "Maximum 100 characters allowed")
      .matches(
        /^[a-zA-Z\s.,&]*$/,
        "Only alphabets, dot (.), space, ampersand (&), and comma (,) are allowed"
      ),

    instiRegisteredMobile: Yup.string()
      .required("Mobile number is required")
      .matches(/^\d{10}$/, "Enter a valid 10-digit mobile number"),

    instiAlternateMobile: Yup.string()
      .nullable()
      .matches(/^\d{10}$/, "Alternate mobile must be 10 digits")
      .notRequired(),

    instiRegisteredEmail: Yup.string()
      .required("Email is required")
      .min(10, "Minimum 10 characters required")
      .max(100, "Maximum 100 characters allowed")
      .matches(emailRegex, "Must be a valid email"),

    instiAlternateEmail: Yup.string()
      .nullable()
      .notRequired()
      .test("valid-email", "Must be a valid email", function (value) {
        if (!value) return true;
        return emailRegex.test(value);
      })
      .min(10, "Minimum 10 characters required")
      .max(100, "Maximum 100 characters allowed"),

    iqacName: Yup.string()
      .required("Name is required")
      .min(5, "Minimum 5 characters required")
      .max(100, "Maximum 100 characters allowed")
      .matches(
        /^[A-Za-z.& ]+$/,
        "Only alphabets, dot (.), space, and ampersand (&) are allowed"
      ),

    iqacDesignation: Yup.string()
      .required("Designation is required")
      .min(2, "Minimum 2 characters required")
      .max(100, "Maximum 100 characters allowed")
      .matches(
        /^[a-zA-Z\s.,&]*$/,
        "Only alphabets, dot (.), space, ampersand (&), and comma (,) are allowed"
      ),

    iqacMobile: Yup.string()
      .required("Mobile number is required")
      .min(10, "Mobile number must be 10 digits")
      .max(10, "Mobile number must be 10 digits")
      .matches(/^[0-9]{10}$/, "Enter a valid 10-digit mobile number"),

    iqacAlternateMobile: Yup.string()
      .nullable()
      .notRequired()
      .test(
        "valid-alt-mobile",
        "Alternate mobile must be 10 digits",
        function (value) {
          if (!value) return true;
          return /^[0-9]{10}$/.test(value);
        }
      )
      .min(10, "Must be 10 digits")
      .max(10, "Must be 10 digits"),

    iqacEmail: Yup.string()
      .required("Official email is required")
      .min(10, "Minimum 10 characters required")
      .max(100, "Maximum 100 characters allowed")
      .matches(emailRegex, "Enter a valid email"),

    iqacAlternateEmail: Yup.string()
      .nullable()
      .notRequired()
      .test("valid-alt-email", "Enter a valid email", function (value) {
        if (!value) return true;
        return emailRegex.test(value);
      })
      .min(10, "Minimum 10 characters required")
      .max(100, "Maximum 100 characters allowed"),

    natureOfUniversityAct: Yup.string().required("select any one value"),
    // specialStatus: Yup.string().required('Required'),
    natureByManagement: Yup.string().required("select any one value"),
    genderSpecific: Yup.string().required("select any one value"),

    minorityStatus: Yup.string().required("select any one value"),
    minorityStatusYesFileId: Yup.string()
      .nullable()
      .test(
        "required-if-minorityStatus-yes",
        'Required when Minority Status is "yes". Supported documents must be uploaded in PDF format.',
        function (value) {
          const { minorityStatus } = this.parent;

          if (minorityStatus === "yes") {
            return !!value; // ✅ file ID is required when 'yes'
          }
          return true; // ✅ valid if minorityStatus is not 'yes'
        }
      ),

    typeOfUniversity: Yup.string().required("select any one value"),
    specificType: Yup.string().required("select any one value"),

    maleStudents: Yup.number()
      .typeError("Only digits are allowed")
      .required("Male student count is required")
      .min(0, "Minimum value is 0")
      .max(5000, "Maximum value is 5000"),

    femaleStudents: Yup.number()
      .typeError("Only digits are allowed")
      .required("Female student count is required")
      .min(0, "Minimum value is 0")
      .max(5000, "Maximum value is 5000"),

    transgenderStudents: Yup.number()
      .typeError("Only digits are allowed")
      .required("Transgender student count is required")
      .min(0, "Minimum value is 0")
      .max(5000, "Maximum value is 5000"),

    previouslyAccredited: Yup.string().required("Required"),
    // if yes
    previouslyAccreditedYes: Yup.array().of(
      Yup.object().shape({
        cycle: Yup.string().test(
          "cycle-validation",
          "Cycle is required and must be 1–5 digits",
          function (value) {
            const { previouslyAccredited } = this.options.context || {};
            if (previouslyAccredited !== "yes") return true;
            if (!value)
              return this.createError({ message: "Cycle is required" });
            if (value.length < 1 || value.length > 5) {
              return this.createError({
                message: "Cycle must be 1 to 5 digits long",
              });
            }
            if (!digitsOnlyRegex.test(value)) {
              return this.createError({ message: "Only digits are allowed" });
            }
            return true;
          }
        ),

        grade: Yup.string().required("Grade is required"),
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
          .typeError("CGPA must be a number")
          .required("CGPA is required")
          .min(1, "Minimum CGPA is 1.0")
          .max(4, "Maximum CGPA is 4.0")
          .test("max-1-decimal", "Only one decimal place allowed", (value) => {
            if (value == null) return true; // allow Yup to handle required
            return /^\d+(\.\d)?$/.test(value.toString());
          }),
        declarationDate: Yup.date()
          .nullable()
          .test(
            "declarationDate-validation",
            "Declaration date is required and must be in the past",
            function (value) {
              const { previouslyAccredited } = this.options.context || {};
              if (previouslyAccredited !== "yes") return true;

              if (!value) {
                return this.createError({
                  message: "Declaration date is required",
                });
              }

              const selectedDate = dayjs(value).startOf("day");
              const today = dayjs().startOf("day");

              if (selectedDate.isAfter(today)) {
                return this.createError({
                  message:
                    "Declaration date must be less than or equal to today",
                });
              }

              return true;
            }
          ),
      })
    ),
  }),

  //Academic Details
  Yup.object().shape({
    // 3.1 Does the university offer any programmes...
    isSRA: Yup.string().required("Please select an option"),

    sraRecognitions: Yup.array().when("isSRA", {
      is: "yes",
      then: (schema) =>
        schema
          .of(sraRecognitionSchema)
          .min(1, "At least one SRA recognition is required"),
      otherwise: (schema) => schema.notRequired(),
    }),

    // 3.2 Does the university have a duly recognized...
    hasRegionalCentre: Yup.string().required("Please select an option"),

    // FIX: Replaced the complex `.test()` with a clean `.when()` condition.
    // This entire array is now only validated if hasRegionalCentre is 'yes'.

    campuses: Yup.array().when("hasRegionalCentre", {
      is: "yes",
      then: (schema) =>
        schema.of(campusSchema).min(1, "At least one campus is required"),
      otherwise: (schema) => schema.notRequired(),
    }),

    // 3.3 Recognition Details
    // === Section 2(f) ===
    section2f: Yup.string().required(
      "Please select an option for Section 2(f) of the UGC Act"
    ),

    section2fFileId: Yup.string().when("section2f", {
      is: "yes",
      then: (schema) =>
        schema.required('PDF file is required when section 2(f) is "yes"'),
      otherwise: (schema) => schema.nullable(),
    }),
    section2fDate: Yup.string().when("section2f", {
      is: "yes",
      then: (schema) =>
        schema.required('Date is required when section 2(f) is "yes"'),
      otherwise: (schema) => schema.nullable(),
    }),

    // === Section 12B ===
    section12B: Yup.string().required(
      "Please select an option for Section 12(B) of the UGC Act"
    ),
    section12BFileId: Yup.string().when("section12B", {
      is: "yes",
      then: (schema) =>
        schema.required('PDF file is required when section 12(B) is "yes"'),
      otherwise: (schema) => schema.nullable(),
    }),
    section12BDate: Yup.string().when("section12B", {
      is: "yes",
      then: (schema) =>
        schema.required('Date is required when section 12(B) is "yes"'),
      otherwise: (schema) => schema.nullable(),
    }),

    // === Section 3 ===
    section3: Yup.string().required(
      "Please select an option for Section 3 of the UGC Act"
    ),
    // FIX: Corrected the condition from 'section2fDuplicate' to 'section3'.
    section3FileId: Yup.string().when("section3", {
      is: "yes",
      then: (schema) =>
        schema.required('PDF file is required when section 3 is "yes"'),
      otherwise: (schema) => schema.nullable(),
    }),
    // FIX: Corrected the condition from 'section2fDuplicate' to 'section3'.
    section3Date: Yup.string().when("section3", {
      is: "yes",
      then: (schema) =>
        schema.required('Date is required when section 3 is "yes"'),
      otherwise: (schema) => schema.nullable(),
    }),

    // 3.4 Is the university direct under the purview...
    isUniversityministry: Yup.string().required(
      "Please select if the university is under a parent Ministry/Authority"
    ),

    isUniversitystatecentral: Yup.string().when("isUniversityministry", {
      is: "yes",
      then: (schema) => schema.required("Please select State or Center"),
      otherwise: (schema) => schema.notRequired(),
    }),

    nameofministry: Yup.string().when("isUniversitystatecentral", {
      is: (val) => val === "state" || val === "central",
      then: (schema) =>
        schema.required("Please select the name of the ministry"),
      otherwise: (schema) => schema.notRequired(),
    }),
    isministryFileId: Yup.string().when("isUniversitystatecentral", {
      is: (val) => val === "state" || val === "central",
      then: (schema) => schema.required("Upload proof of establishment"),
      otherwise: (schema) => schema.nullable(),
    }),

    // 3.5 Programme Details
    // FIX: Removed the orphaned 'programmeslevel' rule.
    programmes: Yup.array()
      .of(
        Yup.object().shape({
          level: Yup.string().required("Level is required"),
          numberOfProgrammes: Yup.string()
            .required("No. of Programmes is required")
            .matches(/^\d+$/, "Only digits are allowed")
            .test(
              "max-programmes",
              "Maximum 10 programmes allowed",
              (value) => !value || parseInt(value, 10) <= 10
            ),

          disciplines: Yup.array()
            .test(
              "disciplines-required",
              "At least one discipline is required",
              function (value) {
                const { shouldValidateProgrammes } = this.options.context || {};
                return shouldValidateProgrammes
                  ? Array.isArray(value) && value.length > 0
                  : true;
              }
            )
            .of(
              Yup.object().shape({
                degree: Yup.string().required("Degree is required"),
                specialization: Yup.string()
                  .required("Specialization is required")
                  .min(2, "Minimum 2 characters required")
                  .max(100, "Maximum 100 characters allowed"),
                department: Yup.string()
                  .required("Department is required")
                  .min(2, "Minimum 2 characters required")
                  .max(100, "Maximum 100 characters allowed"),
                sRARecognition: Yup.string().required(
                  "SRA Recognition is required"
                ),
              })
            ),
        })
      )
      .min(1, "At least one programme is required"),
  }),

  //Declaration and payment
  Yup.object().shape({
    affidavitUgcOthrFileId: Yup.string().required("File is required"),
    gstNumber: Yup.string()
      .trim()
      .matches(
        /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
        "Invalid GST number format"
      )
      .nullable()
      .notRequired()
      .test(
        "gst-optional-valid",
        "Invalid GST number format",
        (value) =>
          !value ||
          value.length === 0 ||
          /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(
            value
          )
      ),
  }),
];

export default validationSchemas;
