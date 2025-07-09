const initialValues = {
  step0: null,
  step1: null,
  step2: null,
  step3: "123",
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
  universityName: "",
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
  // 2.6
  instiHeadName: "",
  instiDesignation: "",
  instiRegisteredMobile: "", // disabled field
  instiAlternateMobile: "",
  instiRegisteredEmail: "", // disabled field
  instiAlternateEmail: "",

  iqacName: "",
  iqacDesignation: "",
  iqacMobile: "",
  iqacAlternateMobile: "",
  iqacEmail: "",
  iqacAlternateEmail: "",
  website: "",
  natureOfUniversityAct: "",
  specialStatus: "",
  natureByManagement: "",
  genderSpecific: "",

  minorityStatus: "",
  minorityStatusYes: null,
  minorityStatusFileSize: 2,
  minorityStatusYesFileId: null,
  minorityStatusYesFileUrl: null,

  typeOfUniversity: "",
  specificType: "",

  maleStudents: "",
  femaleStudents: "",
  transgenderStudents: "",
  totalStudents: "", // calculated

  previouslyAccredited: true,
  previouslyAccreditedYes: [],

  // step 3 Acadamic Information

  isSRA: "",
  sraRecognitions: [
    {
      sraRecognition: "",
      isSRAFile: "",
      isSRAFileId: null,
      isSRAFileUrl: null,
      isUploadPending: false,
    },
  ],
  isSRAFileSize: 2,
  isSRAFileType: ".pdf",

  hasRegionalCentre: "",

  campuses: [
    {
      nameofcampus: "",
      uploadUGC: null,
      uploadUGCFileId: null,
      uploadUGCFileUrl: null,
      country: "",
      state: "",
      address: "",
      isUploadPending: false,
    },
  ],

  uploadUGCFileSize: 2,

  section2f: "",
  section2fFile: "",
  section2fFileSize: 2,
  section2fFileId: null,
  section2fFileUrl: null,
  section2fDate: null,

  section12B: "",
  section12BFile: "",
  section12BFileSize: 2,
  section12BFileId: null,
  section12BFileUrl: null,
  section12BDate: null,

  section3: "",
  section3File: "",
  section3FileSize: 2,
  section3FileId: null,
  section3FileUrl: null,
  section3Date: null,

  isUniversityministry: "",
  isUniversitystatecentral: "",

  nameofministry: null,
  isministryFile: "",
  isministryFileSize: 2,
  isministryFileId: null,
  isministryFileUrl: null,

  programmeslevel: null,
  programmes: [
    {
      level: "",
      numberOfProgrammes: "",
      disciplines: [],
    },
  ],
  department: "",
  specialization: "",
  srarecongnization: "",

  degree: "",
  //Step 4
  affidavitUgcOthr: null,
  affidavitUgcOthrFileSize: 2,
  affidavitUgcOthrFileType: ".pdf",
  affidavitUgcOthrFileId: null,
  affidavitUgcOthrFileUrl: null,
  gstNumber: "",
};

export default initialValues;
