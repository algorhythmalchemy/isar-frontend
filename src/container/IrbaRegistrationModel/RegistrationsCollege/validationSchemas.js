import dayjs from "dayjs";
import * as Yup from "yup";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";

dayjs.extend(isSameOrAfter);

export const minYear = dayjs("1700-01-01");
// This will give you Dec 31st of the previous year
export const maxYear = dayjs().subtract(1, "year").endOf("year");
export const maxDate = dayjs();

// Custom Email Regex
const emailRegex =
  /^[_A-Za-z0-9-\\+]+(\.[_A-Za-z0-9-]+)*@[A-Za-z0-9-]+(\.[A-Za-z0-9]+)*(\.[A-Za-z]{2,})$/;
const websiteRegex =
  /^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[^\s]*)?$/;
export function getExpectedYear(minYear, yearsToAdd) {
  console.log("minYear", minYear);

  return dayjs(minYear).add(yearsToAdd, "year").format("YYYY-MM-DD");
}

export const fallbackSchema = Yup.object({}); // valid no-op schema
const programmeDisciplineSchema = Yup.object().shape({
  degree: Yup.string().required("Degree is required"),
  department: Yup.string().required("Department is required"),
  specialization: Yup.string().required("Specialization is required"),
  "SRA Recognition": Yup.string().required("SRA Recognition is required"),
});

const programmeSchema = Yup.object().shape({
  degree: Yup.string().required("Degree is required"),
  department: Yup.string().required("Department is required"),
  specialization: Yup.string().required("Specialization is required"),
  "SRA Recognition": Yup.string().required("SRA Recognition is required"),
  level: Yup.string().required("Level is required"),
  numberOfProgrammes: Yup.number()
    .typeError("Must be a number")
    .required("Number of programmes is required"),

  disciplines: Yup.array()
    .of(
      Yup.object().shape({
        degree: Yup.string().required("Degree is required"),
        department: Yup.string().required("Department is required"),
        specialization: Yup.string().required("Specialization is required"),
        "SRA Recognition": Yup.string().required("SRA Recognition is required"),
      })
    )
    .min(1, "At least one discipline is required"),
});

const validationSchemas = [
  // Basic Eligibility Step 1

  Yup.object({
    doeotu: Yup.mixed().required("File is required"),
    doeotuDate: Yup.date()
      .nullable()
      .required("Date is required")
      .typeError("Invalid date format"),
    bostugrad: Yup.string().required("This field is required"),

    // startYear1: Yup.date()
    //   .nullable()
    //   .test('startYear1-required', 'Year1 is required', function (value) {
    //     return this.parent.bostugrad !== 'yes' || (value && dayjs(value).isValid());
    //   })
    //   .test('startYear1-range', function (value) {
    //     const { bostugrad } = this.parent;
    //     if (bostugrad !== 'yes' || !value) return true;

    //     const min = dayjs(minYear).startOf('year');
    //     const max = dayjs(maxYear).endOf('year');
    //     const isValid = dayjs(value).isBetween(min, max, null, '[]');

    //     if (!isValid) {
    //       return this.createError({
    //         message: `Must be between ${min.format('MMM YYYY')} and ${max.format('MMM YYYY')}`,
    //       });
    //     }

    //     return true;
    //   })
    //   .test('startYear1-after-doeotuDate', function (value) {
    //     const { bostugrad, doeotuDate } = this.parent;
    //     if (bostugrad !== 'yes' || !value || !doeotuDate) return true;

    //     const minStartYear1 = dayjs(doeotuDate).add(2, 'year').startOf('year');

    //     if (!dayjs(value).isSameOrAfter(minStartYear1)) {
    //       return this.createError({
    //         message: `Must be at least ${minStartYear1.format('MMM YYYY')} after selected Date of establishment of the University`,
    //       });
    //     }

    //     return true;
    //   })
    //   .test('startYear1-after-startYear2', function (value) {
    //     const { bostugrad, startYear2 } = this.parent;
    //     if (bostugrad !== 'yes' || !value || !startYear2) return true;

    //     if (!dayjs(value).isAfter(dayjs(startYear2))) {
    //       return this.createError({
    //         message: `Year1 should be greater than Year2`,
    //       });
    //     }
    //     return true;
    //   }),

    // startYear2: Yup.date()
    //   .nullable()
    //   .test('startYear2-required', 'Year2 is required', function (value) {
    //     return this.parent.bostugrad !== 'yes' || (value && dayjs(value).isValid());
    //   })
    //   .test('startYear2-range', function (value) {
    //     const { bostugrad } = this.parent;
    //     if (bostugrad !== 'yes' || !value) return true;

    //     const min = dayjs(minYear).startOf('year');
    //     const max = dayjs(maxYear).endOf('year');
    //     const isValid = dayjs(value).isBetween(min, max, null, '[]');

    //     if (!isValid) {
    //       return this.createError({
    //         message: `Must be between ${min.format('MMM YYYY')} and ${max.format('MMM YYYY')}`,
    //       });
    //     }

    //     return true;
    //   })
    //   .test('startYear2-after-doeotuDate', function (value) {
    //     const { bostugrad, doeotuDate } = this.parent;
    //     if (bostugrad !== 'yes' || !value || !doeotuDate) return true;

    //     const minStartYear2 = dayjs(doeotuDate).add(2, 'year').startOf('year');

    //     if (!dayjs(value).isSameOrAfter(minStartYear2)) {
    //       return this.createError({
    //         message: `Must be at least ${minStartYear2.format('MMM YYYY')} after selected Date of establishment of the University`,
    //       });
    //     }
    //     return true;
    //   }),

    startYear1: Yup.string()
      .nullable()
      .when("bostugrad", {
        is: "yes",
        then: (schema) =>
          schema
            .required("Academic Year 1 is required.")
            .test(
              "is-after-establishment",
              "Year 1 must be at least 2 years after establishment.",
              function (value) {
                const { doeotuDate } = this.parent;
                if (!value || !doeotuDate) return true; // Let 'required' handle it

                const selectedYear = parseInt(value, 10);
                const minAllowedYear = dayjs(doeotuDate, "MM-YYYY").year() + 2;

                return selectedYear >= minAllowedYear;
              }
            )
            .test(
              "is-greater-than-year2",
              "Academic Year 1 must be greater than Academic Year 2.",
              function (value) {
                const { startYear2 } = this.parent;
                // Only run test if both years are selected
                if (!value || !startYear2) return true;

                return parseInt(value, 10) > parseInt(startYear2, 10);
              }
            ),
        otherwise: (schema) => schema.nullable(),
      }),

    startYear2: Yup.string()
      .nullable()
      .when("bostugrad", {
        is: "yes",
        then: (schema) =>
          schema
            .required("Academic Year 2 is required.")
            .test(
              "is-after-establishment",
              "Year 2 must be at least 2 years after establishment.",
              function (value) {
                const { doeotuDate } = this.parent;
                if (!value || !doeotuDate) return true;

                const selectedYear = parseInt(value, 10);
                const minAllowedYear = dayjs(doeotuDate, "MM-YYYY").year() + 2;

                return selectedYear >= minAllowedYear;
              }
            )
            // This test is now covered by the test in startYear1, but can be kept for clarity if desired.
            // A test to ensure startYear2 is less than startYear1 is redundant if startYear1 is already checking if it's greater.
            .test(
              "is-not-same-as-year1",
              "Academic Year 2 cannot be the same as Academic Year 1.",
              function (value) {
                const { startYear1 } = this.parent;
                if (!value || !startYear1) return true;
                return value !== startYear1;
              }
            ),
        otherwise: (schema) => schema.nullable(),
      }),

    // startYear1: Yup.date()
    //   .nullable()
    //   .test('startYear1-required', 'Year1 is required', function (value) {
    //     return this.parent.bostugrad !== 'yes' || (value && dayjs(value).isValid());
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
    collegeName: Yup.string()
      .matches(
        /^[A-Za-z .\-()\/,'&]+$/,
        "Only alphabets and characters . - ( ) / , ' & are allowed"
      )
      .required("Required"),
    aisheCertificate: Yup.mixed().required("Required"),
    addressLine1: Yup.string()
      .required("Address Line 1 Required")
      .min(10, "Minimum 10 characters required")
      .max(500, "Maximum 500 characters allowed"),

    addressLine2: Yup.string()
      .min(10, "Minimum 10 characters required")
      .max(500, "Maximum 500 characters allowed"),
    state: Yup.string().required("state Required"),
    district: Yup.string().required("district Required"),
    city: Yup.string().required("city Required"),
    pincode: Yup.string()
      .matches(
        /^\d{6}$/,
        "Pincode must be exactly 6 digits and contain only numbers"
      )
      .required("Pincode is required"),
    location: Yup.string()
      .oneOf(
        ["Urban", "Semi-Urban", "Rural", "Tribal/Hilly"],
        "Invalid location selected"
      )
      .required("Location is required"),
    website: Yup.string()
      .matches(websiteRegex, "Enter a valid URL")
      .min(5, "Minimum 10 characters required")
      .max(100, "Maximum 500 characters allowed")
      .required("Website URL is required"),

    // Communication Section
    instiHeadName: Yup.string()
      .matches(
        /^[A-Za-z.&\s]+$/,
        "Only alphabets, dot (.), space, and & are allowed"
      )
      .required(" Name of the Head of the Institution required"),

    instiDesignation: Yup.string()
      .matches(
        /^[A-Za-z.,&\s]*$/,
        "Only alphabets, dot (.), comma (,), space, and & are allowed"
      )
      .required("Designation is required"),

    instiRegisteredMobile: Yup.string()
      .required("Mobile number is required")
      .test("valid-mobile", "Enter a valid mobile number", (value) =>
        /^\d{10}$/.test(value || "")
      ),

    instiAlternateMobile: Yup.string()
      .nullable()
      .test(
        "valid-alt",
        "Alternate mobile must be 10 digits",
        function (value) {
          if (!value) return true; // allow empty
          return /^\d{10}$/.test(value);
        }
      ),

    instiRegisteredEmail: Yup.string()
      .matches(emailRegex, "Enter a valid email address")
      .required("Email is required"),

    instiAlternateEmail: Yup.string()
      .nullable()
      .matches(emailRegex, "Enter a valid email address"),

    iqacName: Yup.string()
      .matches(
        /^[A-Za-z.&\s]+$/,
        "Only alphabets, dot (.), space, and & are allowed"
      )
      .required(" Name of the IQAC Director required"),

    iqacDesignation: Yup.string()
      .matches(
        /^[A-Za-z.,&\s]*$/,
        "Only alphabets, dot (.), comma (,), space, and & are allowed"
      )
      .required("Designation is required"),

    iqacMobile: Yup.string()
      .matches(/^[0-9]{10}$/, "Enter valid 10-digit mobile number")
      .required("Mobile number is required"),

    iqacAlternateMobile: Yup.string()
      .matches(/^[0-9]{10}$/, "Enter valid 10-digit mobile number")
      .notRequired(),

    iqacEmail: Yup.string()
      .matches(emailRegex, "Enter a valid email address")
      .required("Email is required"),

    iqacAlternateEmail: Yup.string()
      .matches(emailRegex, "Enter a valid email")
      .notRequired(),

    // 2.8 Minority Status of the College
    minorityStatus: Yup.string().required("Required"),
    minorityStatusYes: Yup.mixed()
      .nullable() // 👈 This allows null values
      .test(
        "required-if-minorityStatus-yes",
        'Required when Minority Status is "yes". Supported documents must be uploaded in PDF format.',
        function (value) {
          const { minorityStatus } = this.parent;

          if (minorityStatus === "yes") {
            const isEmpty =
              value === null ||
              value === undefined ||
              value === "" ||
              (Array.isArray(value) && value.length === 0);
            return !isEmpty;
          }

          return true; // Valid if minorityStatus is not 'yes'
        }
      ),

    // 2.9 Nature of the College by Management

    natureByManagement: Yup.string()
      .oneOf(["Private", "Government"], "Invalid selection")
      .required("Nature of the College by Management is required"),

    natureOfFunding: Yup.string().when("natureByManagement", {
      is: "Private",
      then: (schema) => schema.required("Nature of the College required"),
      otherwise: (schema) => schema.notRequired(),
    }),
    // 2.10 Specify the College by Gender
    genderSpecific: Yup.string().required(
      "Specify the College by Gender required "
    ),

    //2.11 Number of students on roll by gender
    maleStudents: Yup.number().required("Minimum 0 required").min(0).max(5000),
    femaleStudents: Yup.number()
      .required("Minimum 0 required")
      .min(0)
      .max(5000),
    transgenderStudents: Yup.number()
      .required("Minimum 0 required")
      .min(0)
      .max(5000),

    // 2.12 Are you previously accredited?
    previouslyAccredited: Yup.string().required("Required"),
    // if yes
    previouslyAccreditedYes: Yup.array()
      .of(
        Yup.object().shape({
          cycle: Yup.string()
            .matches(/^\d+$/, "Only digits are allowed")
            .min(1)
            .max(5, "Cycle must be at most 5 characters")
            .required("Cycle is required"),

          grade: Yup.string()
            // .matches(/^[A-Za-z+]+$/, 'Only alphabets and "+" are allowed')
            // .min(1)
            // .max(3, 'Grade must be at most 3 characters')
            .required("Grade is required"),

          cgpa: Yup.string()
            .matches(
              /^\d+(\.\d+)?$/,
              "Only numeric values with optional dot are allowed"
            )
            .required("CGPA is required"),

          declarationDate: Yup.date()
            .required("Declaration date is required")
            .max(new Date(), "Declaration date must be in the past"),
        })
      )
      .max(10, "You can only enter up to 10 accreditation records"),
  }),

  //Academic Details
  Yup.object().shape({
    // //3.1 Does the
    // typeOfCollege: Yup.string().required('Please select an option of Type of College'),
    // typeOfCollegeFile: Yup.string().required('Type of College file required'),

    // // 3.2
    // isSRA: Yup.string().when('$typeOfCollege', {
    //   is: 'standalone',
    //   then: (schema) => schema.required('Please select an option'),
    //   otherwise: (schema) => schema.notRequired(),
    // }),
    // sraRecongnization: Yup.string().when(['$typeOfCollege', '$isSRA'], {
    //   is: (type, isSRA) => type === 'standalone' && isSRA === 'yes',
    //   then: (schema) => schema.required('SRA Recognition is required'),
    //   otherwise: (schema) => schema.notRequired(),
    // }),

    // isSRAFile: Yup.mixed().when(['$typeOfCollege', '$isSRA'], {
    //   is: (type, isSRA) => type === 'standalone' && isSRA === 'yes',
    //   then: (schema) =>
    //     schema.test('isSRAFile-required', 'Please upload the SRA approval file', function (value) {
    //       if (!value) return false;
    //       if (typeof value === 'string') return true;
    //       return value.type === 'application/pdf';
    //     }),
    //   otherwise: (schema) => schema.notRequired(),
    // }),

    // // 3.3 Affiliations (optional if standalone, required otherwise)
    // affiliations: Yup.array().when('$typeOfCollege', {
    //   is: (val) => val !== 'standalone',
    //   then: (schema) =>
    //     schema.of(
    //       Yup.object().shape({
    //         state: Yup.string().required('State is required'),
    //         university: Yup.string().required('University is required'),
    //         file: Yup.string().required('File is required'),
    //       }),
    //     ),
    //   otherwise: (schema) => schema.notRequired(),
    // }),

    // 3.1 Type of College
    typeOfCollege: Yup.string().required(
      "Please select an option of Type of College"
    ),
    typeOfCollegeFile: Yup.string().required("Type of College file required"),

    // 3.2 SRA Recognition
    isSRA: Yup.string().when("typeOfCollege", {
      is: "standalone",
      then: (schema) => schema.required("Please select an option"),
      otherwise: (schema) => schema.notRequired(),
    }),
    sraRecognitions: Yup.array().when(["typeOfCollege", "isSRA"], {
      is: (type, isSRA) => type === "standalone" && isSRA === "yes",
      then: (schema) =>
        schema
          .of(
            Yup.object().shape({
              sraRecognition: Yup.string().required(
                "SRA Recognition is required"
              ),
              isSRAFile: Yup.mixed().test(
                "isSRAFile-required",
                "Please upload the SRA approval file",
                function (value) {
                  if (!value) return false;
                  if (typeof value === "string") return true; // Allow string (file URL/ID)
                  return value.type === "application/pdf"; // Allow PDF file
                }
              ),
            })
          )
          .min(1, "At least one SRA recognition is required"),
      otherwise: (schema) => schema.notRequired(),
    }),

    // 3.3 Affiliations
    affiliations: Yup.array().when("typeOfCollege", {
      is: (val) => val !== "standalone",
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

    //3.5 Recognition Details
    // === Section 2(f) ===
    section2f: Yup.string().required(
      "Please select an option for Section 2(f) of the UGC Act"
    ),
    section2fFile: Yup.mixed()
      .nullable()
      .test(
        "required-file-section2f-if-yes",
        'PDF file is required when section 2(f) is "yes"',
        function (value) {
          return this.parent.section2f === "yes" ? !!value : true;
        }
      ),
    section2fDate: Yup.string()
      .nullable()
      .test(
        "required-if-Date-section2f-yes",
        'Date is required when section 2(f) is "yes"',
        function (value) {
          return this.parent.section2f === "yes" ? !!value?.trim() : true;
        }
      ),
    // === Section 12B ===
    section12B: Yup.string().required("Section 12(B) of the UGC Act Required"),
    section12BFile: Yup.mixed()
      .nullable()
      .test(
        "required-file-section12B-if-yes",
        'PDF file is required when section 12(B) is "yes"',
        function (value) {
          return this.parent.section12B === "yes" ? !!value : true;
        }
      ),
    section12BDate: Yup.string()
      .nullable()
      .test(
        "required-if-Date-section12B-yes",
        'Date is required when section 12(B) is "yes"',
        function (value) {
          return this.parent.section12B === "yes" ? !!value?.trim() : true;
        }
      ),

    //3.5
    // programmes: Yup.array().of(programmeSchema).min(1, 'At least one programme is required'),

    programmes: Yup.array()
      .of(
        Yup.object().shape({
          level: Yup.string(), // Optional
          numberOfProgrammes: Yup.string().when("level", {
            is: (val) => !!val,
            then: (schema) =>
              schema
                .required("No. of Programmes is required")
                .matches(/^\d+$/, "Only digits are allowed")
                .test(
                  "max-programmes",
                  "Maximum 10 programmes allowed",
                  (value) => !value || parseInt(value, 10) <= 10
                ),
            otherwise: (schema) => schema.notRequired(),
          }),

          disciplines: Yup.array().when("numberOfProgrammes", {
            is: (val) => !!val && parseInt(val, 10) >= 1,
            then: () =>
              Yup.array()
                .min(1, "At least one discipline is required")
                .of(
                  Yup.object().shape({
                    degree: Yup.string().required("Degree is required"),

                    specialization: Yup.string()
                      .required("Specialization is required")
                      .min(2, "Minimum 2 characters required")
                      .max(100, "Maximum 100 characters allowed")
                      .matches(
                        /^[A-Za-z.\s]+$/,
                        "Specialization can only contain letters, spaces, and dots."
                      ),

                    department: Yup.string()
                      .required("Department is required")
                      .min(2, "Minimum 2 characters required")
                      .max(100, "Maximum 100 characters allowed")
                      .matches(
                        /^[A-Za-z.\s]+$/,
                        "Department can only contain letters, spaces, and dots."
                      ),

                    universityAffiliated: Yup.string().when("$typeOfCollege", {
                      is: (val) => val !== "Stand-alone Institution",
                      then: (schema) =>
                        schema.required("University affiliated to is required"),
                      otherwise: (schema) => schema.notRequired(),
                    }),

                    sRARecognition: Yup.string().required(
                      "SRA Recognition is required"
                    ),

                    statusOfAffilation: Yup.string().when("$typeOfCollege", {
                      is: (val) => val !== "Stand-alone Institution",
                      then: (schema) =>
                        schema.required("Status of Affiliation is required"),
                      otherwise: (schema) => schema.notRequired(),
                    }),
                  })
                ),
            otherwise: () => Yup.array().notRequired(),
          }),
        })
      )
      .min(1, "At least one programme is required"),
  }),

  //Declaration and payment
  Yup.object().shape({
    affidavitUgcOthr: Yup.mixed().required("File is required"),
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
