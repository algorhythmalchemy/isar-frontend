import * as Yup from "yup";

// formik InitailValues
export const initalValuesEPSKU = {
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

  numberOfCoursesWithoutRepeatCount: "",
  noRepeatCourseFiles: [
    {
      description: "",
      mediaId: "",
      file: null,
      fileName: "",
      previewUrl: "",
    },
  ],
};

// formik ValidationSchema
export const validationSchemaEPSKU = Yup.object().shape({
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
  numberOfCoursesWithoutRepeatCount: Yup.number()
    .typeError("Course count must be a number")
    .required("Number of courses is required")
    .positive("Must be positive")
    .max(99999, "Cannot be more than 5 digits"),
  noRepeatCourseFiles: Yup.array()
    .of(
      Yup.object().shape({
        description: Yup.string().required("File description is required"),
        mediaId: Yup.string().required("File is required"),
      })
    )
    .min(1, "At least one File is required"),
});

// Section 1 Help Texts
export const section1 = [
  "Include the total number of students enrolled across all the programmes (consider 1st, 2nd, 3rd years etc. for UG and 1st and 2nd years for PG) Short Term Training etc., this is for all programmes and all disciplines",
  "Exclude students of Doctoral programmes Include students of Short-term training-Diploma, Certificate programmes",
  "Online and ODL students to be excluded",
];
export const section1SD = [
  "List of students enrolled in each of the programmes year-wise, duly certified by the Registrar",
];

// Section 2 Help Texts
export const section2 = [
  "Part-time / Ad-hoc / Visiting faculty not to be included/considered",
  "Teachers who have taught for less than two semesters/ten months to be excluded for all assessment years",
  "Librarian, Director, Physical Education etc., to be considered only if they are teaching B.Lib. Sc., M.Lib. Sc., B.P.Ed., M.P.Ed.,  programmes",
  "Appointment letters of selected teachers may be sought during verification",
  "Appointment letters provided in regional languages may be accompanied with the English true translation",
];
export const section2SD = [
  "List of all full-time teachers on rolls (including Trainers/Instructors) department-wise during the last three years, authenticated by the competent authority.",
];

// Section 3 Help Texts
export const section3 = [
  "Part-time / Ad-hoc / Visiting faculty not to be included/ considered",
  "“Without repeat count” means one full-time teacher to be counted only once during the  last three years",
  "Teachers who have taught for less than two semesters/ten months to be excluded for all assessment years",
  "Librarian, Director, Physical Education, etc. to be considered only if they are teaching B.Lib. Sc., M.Lib. Sc., B.P.Ed., M.P.Ed.",
  "Appointment letters of selected teachers with joining report  may be sought during clarification",
  "Appointment letters provided in regional languages may be accompanied by English true translation",
];
export const section3SD = [
  "List of all full-time Teachers/Trainers/Instructors department-wise during the last three years (without repeat count) as certified by the Registrar",
];

// Section 4 Help Texts
export const section4 = [
  "Refer to the Glossary in the manual to understand the terminologies: Programme and Course",
  "Approved BoS/Academic Council / Senate meeting's minutes, highlighting POs, COs and PEOs / PSOs of programmes and courses offered",
];
export const section4SD = [
  "List of courses with course code under each programmes as certified by the competent authority",
  "“Without repeat count” means one course to be counted only once during the last three years",
];
