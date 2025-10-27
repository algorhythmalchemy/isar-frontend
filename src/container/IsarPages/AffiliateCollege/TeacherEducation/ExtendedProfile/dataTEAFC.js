import * as Yup from "yup";

// formik InitailValues
export const initalValuesEPTEAFC = {
  lastThreeYearStudentsCountYear1: "",
  lastThreeYearStudentsCountYear2: "",
  lastThreeYearStudentsCountYear3: "",
  selectedStudentFileName: "",
  studentFileDesc: "",
  studentMediaId: "",
  studentPreviewUrl: "",

  lastThreeYearTeachersCountYear1: "",
  lastThreeYearTeachersCountYear2: "",
  lastThreeYearTeachersCountYear3: "",
  selectedTeacherFileName: "",
  teacherFileDesc: "",
  teacherMediaId: "",
  teacherPreviewUrl: "",

  lastThreeYearTeachersWithoutRepeatCount: "",
  selectedNoRepeatTeacherFileName: "",
  noRepeatTeacherFileDesc: "",
  noRepeatTeacherMediaId: "",
  noRepeatTeacherPreviewUrl: "",

  lastThreeYearGraduatedCountYear1: "",
  lastThreeYearGraduatedCountYear2: "",
  lastThreeYearGraduatedCountYear3: "",
  selectedGraduatedFileName: "",
  graduatedFileDesc: "",
  graduatedMediaId: "",
  graduatedPreviewUrl: "",
};

// formik ValidationSchema
export const validationSchemaEPTEAFC = Yup.object().shape({
  // Section 1: Max 5 digits
  // Section 1: Max 5 digits
  lastThreeYearStudentsCountYear1: Yup.number()
    .typeError("Year 1 must be a number")
    .required("Year 1 is required")
    .positive("Must be positive")
    .max(99999, "Cannot be more than 5 digits"),
  lastThreeYearStudentsCountYear2: Yup.number()
    .typeError("Year 2 must be a number")
    .required("Year 2 is required")
    .positive("Must be positive")
    .max(99999, "Cannot be more than 5 digits"),
  lastThreeYearStudentsCountYear3: Yup.number()
    .typeError("Year 3 must be a number")
    .required("Year 3 is required")
    .positive("Must be positive")
    .max(99999, "Cannot be more than 5 digits"),
  studentFileDesc: Yup.string().required("File description is required"),
  studentMediaId: Yup.string().required("File is required"),

  // Section 2: Max 4 digits
  lastThreeYearTeachersCountYear1: Yup.number()
    .typeError("Year 1 must be a number")
    .required("Year 1 is required")
    .positive("Must be positive")
    .max(9999, "Cannot be more than 4 digits"),
  lastThreeYearTeachersCountYear2: Yup.number()
    .typeError("Year 2 must be a number")
    .required("Year 2 is required")
    .positive("Must be positive")
    .max(9999, "Cannot be more than 4 digits"),
  lastThreeYearTeachersCountYear3: Yup.number()
    .typeError("Year 3 must be a number")
    .required("Year 3 is required")
    .positive("Must be positive")
    .max(9999, "Cannot be more than 4 digits"),
  teacherFileDesc: Yup.string().required("File description is required"),
  teacherMediaId: Yup.string().required("File is required"),

  // Section 3: Max 4 digits
  lastThreeYearTeachersWithoutRepeatCount: Yup.number()
    .typeError("Teacher count must be a number")
    .required("Number of full-time teachers is required")
    .positive("Must be positive")
    .max(9999, "Cannot be more than 4 digits"),
  noRepeatTeacherFileDesc: Yup.string().required(
    "File description is required"
  ),
  noRepeatTeacherMediaId: Yup.string().required("File is required"),

  // Section 4: Max 5 digits - Multiple files support
  lastThreeYearGraduatedCountYear1: Yup.number()
    .typeError("Year 1 must be a number")
    .required("Year 1 is required")
    .positive("Must be positive")
    .max(99999, "Cannot be more than 5 digits"),
  lastThreeYearGraduatedCountYear2: Yup.number()
    .typeError("Year 2 must be a number")
    .required("Year 2 is required")
    .positive("Must be positive")
    .max(99999, "Cannot be more than 5 digits"),
  lastThreeYearGraduatedCountYear3: Yup.number()
    .typeError("Year 3 must be a number")
    .required("Year 3 is required")
    .positive("Must be positive")
    .max(99999, "Cannot be more than 5 digits"),

  graduatedFileDesc: Yup.string().required("File description is required"),
  graduatedMediaId: Yup.string().required("File is required"),
});

// Section 1 Help Texts
export const section1 = [
  "Include the total number of students on roll across all the programmes (consider 1st, 2nd, 3rd years etc. for UG and 1st and 2nd years for PG). This is for all programmes and all disciplines",
  "Exclude the students of UG Diploma, Certificate and Doctoral programmes",
  "Online and ODL programme students to be excluded",
];
export const section1SD = [
  "List of students on roll in each of the programmes year-wise, duly certified by the Registrar",
];

// Section 2 Help Texts
export const section2 = [
  "Random 5% sample (system-generated) appointment letters will be asked for validation",
  "Part-time / Ad-hoc / Visiting faculty not to be included / considered",
  "Teachers who have taught less than two semesters/ten months to be excluded from all assessment years",
  "Librarian, Director of Physical Education, etc. not to be considered ",
];
export const section2SD = [
  "List of all full-time teachers on rolls department-wise during the last three years, authenticated by the Registrar.",
];

// Section 3 Help Texts
export const section3 = [
  "Random 5% sample (system-generated) appointment letters will be asked for validation",
  "Part-time / Ad-hoc / Visiting faculty not to be included / considered",
  "“Without repeat count” means one full-time teacher to be counted only once during last three years",
  "Teachers who have taught less than two semesters/ten months to be excluded from all assessment years",
  "Librarian, Director of Physical Education, etc. not to be considered ",
];
export const section3SD = [
  "List of all full-time teachers department-wise during the last three years (left the institution) as certified by the Registrar.",
];

// Section 4 Help Texts
export const section4 = [
  "“Without repeat count” means one course to be counted only once during last three years.",
  "Electives are not to be considered",
  "Refer to the Glossary in the Manual to understand the terminologies: Programme, Course, etc.",
];
export const section4SD = [
  "List of courses with course code under each programme (without repeat count) as certified by the competent authority.",
  "Consolidated mark list of any one student for each of the programmes offered indicating the list of courses.",
];
