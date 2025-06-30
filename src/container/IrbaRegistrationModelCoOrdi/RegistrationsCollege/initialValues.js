const initialValues = {
  step0: null,
  step1: null,
  step2: null,
  step3: null,
  //Step 1 basic info
  doeotu: "",
  doeotuFileSize: 2, // size in the MB
  doeotuFileId: null,
  doeotuFileUrl: null,
  doeotuDate: null,
  bostugrad: "",
  startYear1: "",
  startYear2: "",

  // step 2 Genral Information
  collegeName: "",
  aisheId: "", // disabled field
  aisheCertificate: null,
  aisheCertificateFileSize: 2,
  aisheCertificateFileType: ".pdf",
  aisheCertificateFileId: null,
  aisheCertificateFileUrl: null,
  addressLine1: "",
  addressLine2: "",
  state: "",
  district: "",
  city: "",
  pincode: "",
  location: "",
  website: "",
  // 2.6
  instiHeadName: "",
  instiDesignation: "",
  instiRegisteredMobile: "", // disabled field
  instiAlternateMobile: "",
  instiRegisteredEmail: "", // disabled field
  instiAlternateEmail: "",

  // 2.7
  iqacName: "",
  iqacDesignation: "",
  iqacMobile: "",
  iqacAlternateMobile: "",
  iqacEmail: "",
  iqacAlternateEmail: "",

  natureByManagement: "",
  genderSpecific: "",
  natureOfFunding: "",
  minorityStatus: "",
  minorityStatusYes: null,
  minorityStatusFileSize: 2,
  minorityStatusYesFileId: null,
  minorityStatusYesFileUrl: null,
  minorityStatusFileType: ".pdf",

  typeOfUniversity: "",
  specificType: "",

  maleStudents: "",
  femaleStudents: "",
  transgenderStudents: "",
  totalStudents: "", // calculated

  previouslyAccredited: true,
  previouslyAccreditedYes: [],

  // step 3 Acadamic Information

  typeOfCollege: true,
  typeOfCollegeFile: null,
  typeOfCollegeFileSize: 2,
  typeOfCollegeFileId: null,
  typeOfCollegeFileUrl: null,
  typeOfCollegeFileType: ".pdf",

  isSRA: true,
  sraRecognitions: [
    {
      sraRecognition: "",
      isSRAFile: "",
      isSRAFileId: null,
      isSRAFileUrl: null,
    },
  ],
  isSRAFileSize: 2,
  isSRAFileType: ".pdf",
  affiliations: "",
  affiliationsFileId: null,
  affiliations: [
    {
      state: "",
      university: "",
      universityOption: [],
      file: null,
      fileId: null,
    },
  ],

  specTypeOfCollege: "",

  uploadUGCFileSize: 2,
  uploadUGCFileId: null,
  uploadUGCFileUrl: null,
  uploadUGCFileType: ".pdf",

  section2f: "",
  section2fFile: "",
  section2fFileSize: 2,
  section2fFileFileId: null,
  section2fFileUrl: null,
  section2fDate: null,
  section2fFileType: ".pdf",

  section12B: "",
  section12BFile: "",
  section12BFileSize: 2,
  section12BFileFileId: null,
  section12BFileUrl: null,
  section12BDate: null,
  section12BFileType: ".pdf",

  programmelevel: null,
  programmes: [
    {
      level: "",
      numberOfProgrammes: "",
      disciplines: [],
    },
  ],
  degree: "",
  specialization: "",
  department: "",
  universityAffiliated: "",
  sRARecognition: "",
  statusOfAffilation: "",
  //Step 4
  affidavitUgcOthr: "",
  affidavitUgcOthrFileSize: 2,
  affidavitUgcOthrFileType: ".pdf",
  affidavitUgcOthrFileId: null,
  affidavitUgcOthrFileUrl: null,
  gstNumber: "",
};

export default initialValues;
