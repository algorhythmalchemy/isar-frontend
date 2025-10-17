import { formatToMonthInput } from "@/utils/helper";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";

dayjs.extend(customParseFormat);

export const setBasicDetails = (formik, details = {}) => {
  formik.setFieldValue("aisheId", details.mhrdAisheId || "");
  formik.setFieldValue("instiRegisteredMobile", details.mobileNo || "");
  formik.setFieldValue(
    "instiRegisteredEmail",
    details.institutionEmailId || ""
  );
  formik.setFieldValue("collegeName", details.nameOfInstitute || "");
  formik.setFieldValue("universityName", details.nameOfInstitute || "");
};

export const setBasicEligibility = (formik, eligibility = {}) => {
  formik.setFieldValue("step0", eligibility);

  const { establishmentInfo = {}, graduationRecord = {} } = eligibility;
  formik.setFieldValue("doeotuDate", establishmentInfo.establishmentDate);
  // formik.setFieldValue(
  //   "doeotuDate",
  //   dayjs(establishmentInfo.establishmentDate)
  // );

  formik.setFieldValue(
    "startYear1",
    graduationRecord.latestGraduationYear || ""
  );
  formik.setFieldValue(
    "startYear2",
    graduationRecord.secondLatestGraduationYear || ""
  );
  formik.setFieldValue(
    "bostugrad",
    graduationRecord.recordsAvailable ? "yes" : "no"
  );
  formik.setFieldValue(
    "doeotuFileId",
    establishmentInfo.establishmentDocument?.fileId || ""
  );
};

export const handleGeneralInfo = async (
  formik,
  data = {},
  getDistrictOptions
) => {
  const {
    institutionDetails = {},
    communicationDetails = {},
    qualityAssuranceDetails = {},
    minorityStatus = {},
    classificationForClg = {},
    studentEnrollment = {},
    previousAccreditation = {},
  } = data;
  formik.setFieldValue("step1", data);
  formik.setFieldValue(
    "aisheCertificateFileId",
    institutionDetails.aisheCertificateDocument?.fileId || ""
  );
  formik.setFieldValue("addressLine1", institutionDetails.addressLine1 || "");
  formik.setFieldValue("addressLine2", institutionDetails.addressLine2 || "");
  formik.setFieldValue("state", institutionDetails.state?.stateId || "");

  if (institutionDetails.state)
    getDistrictOptions(institutionDetails.state?.stateId);

  formik.setFieldValue(
    "district",
    institutionDetails.district?.districtId || ""
  );
  formik.setFieldValue("city", institutionDetails.townOrCity || "");
  formik.setFieldValue("pincode", institutionDetails.pincode || "");
  formik.setFieldValue("location", institutionDetails.locationType || "");
  formik.setFieldValue("website", institutionDetails.websiteUrl || "");

  formik.setFieldValue(
    "instiHeadName",
    communicationDetails.headOfInstitution || ""
  );
  formik.setFieldValue(
    "instiDesignation",
    communicationDetails.headDesignation || ""
  );
  formik.setFieldValue(
    "instiAlternateMobile",
    communicationDetails.alternateMobileNumber || ""
  );
  formik.setFieldValue(
    "instiAlternateEmail",
    communicationDetails.alternateEmailId || ""
  );

  formik.setFieldValue(
    "iqacName",
    qualityAssuranceDetails.iqacDirectorName || ""
  );
  formik.setFieldValue(
    "iqacDesignation",
    qualityAssuranceDetails.directorDesignation || ""
  );
  formik.setFieldValue(
    "iqacMobile",
    qualityAssuranceDetails.primaryMobileNumber || ""
  );
  formik.setFieldValue(
    "iqacAlternateMobile",
    qualityAssuranceDetails.alternateMobileNumber || ""
  );
  formik.setFieldValue(
    "iqacEmail",
    qualityAssuranceDetails.officialEmailId || ""
  );
  formik.setFieldValue(
    "iqacAlternateEmail",
    qualityAssuranceDetails.alternateEmailId || ""
  );

  formik.setFieldValue(
    "minorityStatus",
    minorityStatus.minorityInstitution ? "yes" : "no"
  );
  formik.setFieldValue(
    "minorityStatusYesFileId",
    minorityStatus.minorityCertificateDocument?.fileId || ""
  );

  formik.setFieldValue(
    "genderSpecific",
    classificationForClg.genderClassification?.genderId || ""
  );
  formik.setFieldValue(
    "natureByManagement",
    classificationForClg.natureByManagement?.ownership || ""
  );
  formik.setFieldValue(
    "natureOfFunding",
    classificationForClg.natureByManagement?.privateCategory
      ?.managementTypeId || ""
  );

  formik.setFieldValue("maleStudents", studentEnrollment.male || 0);
  formik.setFieldValue("femaleStudents", studentEnrollment.female || 0);
  formik.setFieldValue(
    "transgenderStudents",
    studentEnrollment.transgender || 0
  );
  formik.setFieldValue("totalStudents", studentEnrollment.total || 0);

  formik.setFieldValue(
    "previouslyAccredited",
    previousAccreditation.accreditedBefore ? "yes" : "no"
  );

  if (previousAccreditation.accreditationRecords?.length > 0) {
    const records = previousAccreditation.accreditationRecords.map(
      (record) => ({
        cycle: record?.cycle || "",
        grade: record?.grade?.gradeId || "",
        cgpa: record?.cgpa || "",
        declarationDate: record?.declarationDate
          ? dayjs(record.declarationDate, "DD-MM-YYYY").format("YYYY-MM-DD")
          : null,
      })
    );
    formik.setFieldValue("previouslyAccreditedYes", records);
  }
};

export const handleAcademicInfo = async (
  formik,
  data = {},
  getUniversityOptions,
  getAcdamicDegree,
  getsraRecognizationFirstDropdown
) => {
  const sraPrograms = data.sraCompliance?.recognizedPrograms || [];
  const affUniv = data.affiliatingUniversities || [];
  formik.setFieldValue("step2", data);

  const collegeType = data.collegeAffiliationDetails?.collegeType?.trim() || "";
  const validTypes = [
    "Affiliated College",
    "Autonomous College",
    "Stand-alone Institution",
  ];
  formik.setFieldValue(
    "typeOfCollege",
    validTypes.includes(collegeType) ? collegeType : ""
  );
  formik.setFieldValue(
    "typeOfCollegeFileId",
    data.collegeAffiliationDetails?.universityAffiliationDocumentId?.fileId ||
      ""
  );

  formik.setFieldValue(
    "isSRA",
    data.sraCompliance?.isOffersRecognizedPrograms ? "yes" : "no"
  );

  if (sraPrograms.length > 0) {
    const sraRecords = sraPrograms.map((prog) => ({
      sraRecognition: prog?.selectedSra?.sraId || "",
      isSRAFileId: prog?.recognitionDocument?.fileId || "",
    }));
    formik.setFieldValue("sraRecognitions", sraRecords);
  }

  if (affUniv.length > 0) {
    const affiliations = affUniv.map((rec, idx) => {
      getUniversityOptions(rec?.state?.stateId, idx);
      return {
        state: rec?.state?.stateId || "",
        university: rec?.universityName?.universityId || "",
        fileFileId: rec?.affiliationLetterDocument?.fileId || null,
      };
    });
    formik.setFieldValue("affiliations", affiliations);
  }

  formik.setFieldValue(
    "specTypeOfCollege",
    data.collegeAffiliationDetails?.collegeDiscipline?.disciplineId || ""
  );
  const ugc = data.ugcRecognitionDetails || {};
  formik.setFieldValue("section2f", ugc.section2f?.recognitionStatus || "");
  formik.setFieldValue(
    "section2fFileFileId",
    ugc.section2f?.recognitionDocument?.fileId || ""
  );
  formik.setFieldValue(
    "section2fDate",
    dayjs(ugc.section2f?.dateOfRecognition, "DD-MM-YYYY").format("YYYY-MM-DD")
  );

  formik.setFieldValue("section12B", ugc.section12b?.recognitionStatus || "");
  formik.setFieldValue(
    "section12BFileFileId",
    ugc.section12b?.recognitionDocument?.fileId || ""
  );
  formik.setFieldValue(
    "section12BDate",
    dayjs(ugc.section12b?.dateOfRecognition, "DD-MM-YYYY").format("YYYY-MM-DD")
  );

  const totalLevels = data.academicProgramDetails?.totalProgramsByLevel || [];
  const programmePromises = totalLevels.map(async (record) => {
    const levelId = record.level?.levelId;
    const disciplineData = (
      data.academicProgramDetails?.programDisciplinesByLevel?.[levelId] || []
    ).map((ele) => ({
      degree: ele?.degreeName?.programId || "",
      department: ele?.departmentName || "",
      specialization: ele?.specializationName || "",
      sRARecognition: ele?.sraRecognitionStatus?.sraId || "NA",
      universityAffiliated: ele?.universityAffiliated?.universityId || "",
      statusOfAffilation: ele?.affiliationStatus?.affiliationStatusId || "",
    }));

    let degreeOptions = [];
    try {
      const degreeRes = await getAcdamicDegree(levelId);
      degreeOptions =
        degreeRes?.data?.map((deg) => ({
          label: deg.programName,
          value: deg.programId,
        })) || [];
    } catch (err) {}

    let SRARecognitionOptions = [];
    try {
      const sraRes = await getsraRecognizationFirstDropdown();
      const allSRA =
        sraRes?.data?.map((sra) => ({
          label: sra.sraName,
          value: sra.sraId,
        })) || [];
      SRARecognitionOptions = allSRA.filter((opt) =>
        sraPrograms.some((prog) => prog?.selectedSra?.sraId === opt.value)
      );
    } catch (err) {}

    return {
      level: levelId,
      numberOfProgrammes: record.numberOfPrograms,
      disciplines: disciplineData,
      degreeOptions,
      SRARecognitionOptions,
    };
  });

  const programmes = await Promise.all(programmePromises);
  formik.setFieldValue("programmes", programmes);
};

// university
export const setBasicDetailsUni = (formik, details = {}) => {
  formik.setFieldValue("aisheId", details.mhrdAisheId || "");
  formik.setFieldValue("instiRegisteredMobile", details.mobileNo || "");
  formik.setFieldValue(
    "instiRegisteredEmail",
    details.institutionEmailId || ""
  );
  formik.setFieldValue("universityName", details.nameOfInstitute || "");
};
export const handleGeneralInfoUni = async (
  formik,
  data = {},
  getDistrictOptions
) => {
  const {
    institutionDetails = {},
    communicationDetails = {},
    qualityAssuranceDetails = {},
    minorityStatus = {},
    classification = {},
    studentEnrollment = {},
    previousAccreditation = {},
  } = data;

  formik.setFieldValue(
    "aisheCertificateFileId",
    institutionDetails.aisheCertificateDocument?.fileId || ""
  );
  formik.setFieldValue("addressLine1", institutionDetails.addressLine1 || "");
  formik.setFieldValue("addressLine2", institutionDetails.addressLine2 || "");
  formik.setFieldValue("state", institutionDetails?.state?.stateId || "");

  if (institutionDetails.state)
    getDistrictOptions(institutionDetails.state?.stateId);

  formik.setFieldValue(
    "district",
    institutionDetails.district?.districtId || ""
  );
  formik.setFieldValue("city", institutionDetails.townOrCity || "");
  formik.setFieldValue("pincode", institutionDetails.pincode || "");
  formik.setFieldValue("location", institutionDetails.locationType || "");
  formik.setFieldValue("website", institutionDetails.websiteUrl || "");

  formik.setFieldValue(
    "instiHeadName",
    communicationDetails.headOfInstitution || ""
  );
  formik.setFieldValue(
    "instiDesignation",
    communicationDetails.headDesignation || ""
  );
  formik.setFieldValue(
    "instiAlternateMobile",
    communicationDetails.alternateMobileNumber || ""
  );
  formik.setFieldValue(
    "instiAlternateEmail",
    communicationDetails.alternateEmailId || ""
  );

  formik.setFieldValue(
    "iqacName",
    qualityAssuranceDetails.iqacDirectorName || ""
  );
  formik.setFieldValue(
    "iqacDesignation",
    qualityAssuranceDetails.directorDesignation || ""
  );
  formik.setFieldValue(
    "iqacMobile",
    qualityAssuranceDetails.primaryMobileNumber || ""
  );
  formik.setFieldValue(
    "iqacAlternateMobile",
    qualityAssuranceDetails.alternateMobileNumber || ""
  );
  formik.setFieldValue(
    "iqacEmail",
    qualityAssuranceDetails.officialEmailId || ""
  );
  formik.setFieldValue(
    "iqacAlternateEmail",
    qualityAssuranceDetails.alternateEmailId || ""
  );

  formik.setFieldValue(
    "minorityStatus",
    minorityStatus.minorityInstitution ? "yes" : "no"
  );
  formik.setFieldValue(
    "minorityStatusYesFileId",
    minorityStatus.minorityCertificateDocument?.fileId || ""
  );

  formik.setFieldValue(
    "genderSpecific",
    classification.genderClassification?.universityByGenderId || ""
  );
  formik.setFieldValue(
    "natureByManagement",
    classification.natureByManagement?.managementId || ""
  );
  formik.setFieldValue(
    "natureOfFunding",
    classification.natureByManagement?.privateCategory || ""
  );

  formik.setFieldValue(
    "natureOfUniversityAct",
    classification.natureByAct?.establishId
  );
  formik.setFieldValue(
    "specialStatus",
    classification.specialStatus?.specialStatusId
  );
  formik.setFieldValue("typeOfUniversity", classification.type);
  formik.setFieldValue("specificType", classification.discipline?.disciplineId);

  formik.setFieldValue("maleStudents", studentEnrollment.male || 0);
  formik.setFieldValue("femaleStudents", studentEnrollment.female || 0);
  formik.setFieldValue(
    "transgenderStudents",
    studentEnrollment.transgender || 0
  );
  formik.setFieldValue("totalStudents", studentEnrollment.total || 0);

  formik.setFieldValue(
    "previouslyAccredited",
    previousAccreditation.accreditedBefore ? "yes" : "no"
  );

  if (previousAccreditation.accreditationRecords?.length > 0) {
    const records = previousAccreditation.accreditationRecords.map(
      (record) => ({
        cycle: record?.cycle || "",
        grade: record?.grade?.gradeId || "",
        cgpa: record?.cgpa || "",
        declarationDate: record?.declarationDate
          ? dayjs(record.declarationDate, "DD-MM-YYYY").format("YYYY-MM-DD")
          : null,
      })
    );
    formik.setFieldValue("previouslyAccreditedYes", records);
  }
};

export const handleAcademicInfoUni = async (
  formik,
  data = {},
  getUniversityOptions,
  getAcdamicDegree,
  getsraRecognizationFirstDropdown
) => {
  const sraPrograms = data.sraCompliance?.recognizedPrograms || [];
  const affUniv = data.affiliatingUniversities || [];
  const campuses = data?.recognizedRegionalUnits || [];
  const recogReg = data?.recognizedRegionalUnits || {};
  const parentMini = data?.parentMinistryJurisdiction || {};

  formik.setFieldValue(
    "typeOfCollege",
    data.collegeAffiliationDetails?.collegeType || ""
  );
  formik.setFieldValue(
    "typeOfCollegeFileId",
    data.collegeAffiliationDetails?.universityAffiliationDocumentId?.fileId ||
      ""
  );

  formik.setFieldValue(
    "isSRA",
    data.sraCompliance?.isOffersRecognizedPrograms ? "yes" : "no"
  );

  if (sraPrograms.length > 0) {
    const sraRecords = sraPrograms.map((prog) => ({
      sraRecognition: prog?.selectedSra?.sraId || "",
      isSRAFileId: prog?.recognitionDocument?.fileId || "",
    }));
    formik.setFieldValue("sraRecognitions", sraRecords);
  }
  // 3.2
  formik.setFieldValue(
    "hasRegionalCentre",
    recogReg?.isRecognized ? "yes" : "no"
  );
  if (
    recogReg?.isRecognized &&
    recogReg?.recognizedRegionalUnitsList.length > 0
  ) {
    const campusData = campuses?.recognizedRegionalUnitsList.map((rec, idx) => {
      return {
        nameofcampus: rec?.campusName,
        uploadUGCFileId: rec?.approvalDocument?.fileId,
        country: rec?.country === "India" ? "yes" : "no",
        state: rec?.state?.stateId || rec?.state,
        address: rec?.address,
      };
    });
    formik.setFieldValue("campuses", campusData);
  }

  if (affUniv.length > 0) {
    const affiliations = affUniv.map((rec, idx) => {
      getUniversityOptions(rec?.state, idx);
      return {
        state: rec?.state || "",
        university: rec?.universityName || "",
        fileId: rec?.affiliationLetterDocument?.fileId || null,
      };
    });
    formik.setFieldValue("affiliations", affiliations);
  }
  if (campuses.length > 0) {
    //cod ehere
  }
  // 3.4
  formik.setFieldValue(
    "isUniversityministry",
    parentMini?.isUnderJurisdiction ? "yes" : "no"
  );
  formik.setFieldValue(
    "isUniversitystatecentral",
    parentMini?.jurisdictionType
  );
  formik.setFieldValue(
    "isministryFileId",
    parentMini?.jurisdictionDocument?.fileId
  );
  formik.setFieldValue(
    "nameofministry",
    parentMini?.nameOfTheMinistry?.stateMinistryId ||
      parentMini?.nameOfTheMinistry?.centralMinistryId
  );

  formik.setFieldValue(
    "specTypeOfCollege",
    data.collegeAffiliationDetails?.discipline || ""
  );
  const ugc = data.ugcRecognitionDetails || {};
  formik.setFieldValue("section2f", ugc.section2f?.recognitionStatus || "");
  formik.setFieldValue(
    "section2fFileId",
    ugc.section2f?.recognitionDocument?.fileId || ""
  );

  formik.setFieldValue(
    "section2fDate",
    dayjs(ugc.section2f?.dateOfRecognition, "DD-MM-YYYY").format("YYYY-MM-DD")
  );

  formik.setFieldValue("section12B", ugc.section12b?.recognitionStatus || "");
  formik.setFieldValue(
    "section12BFileId",
    ugc.section12b?.recognitionDocument?.fileId || ""
  );
  formik.setFieldValue(
    "section12BDate",
    dayjs(ugc.section12b?.dateOfRecognition, "DD-MM-YYYY").format("YYYY-MM-DD")
  );

  formik.setFieldValue("section3", ugc.section3?.recognitionStatus || "");
  formik.setFieldValue(
    "section3FileId",
    ugc.section3?.recognitionDocument?.fileId || ""
  );
  formik.setFieldValue(
    "section3Date",
    dayjs(ugc.section3?.dateOfRecognition, "DD-MM-YYYY").format("YYYY-MM-DD")
  );

  const totalLevels = data.academicProgramDetails?.totalProgramsByLevel || [];
  const programmePromises = totalLevels.map(async (record) => {
    const levelId = record.level?.levelId;
    const disciplineData = (
      data.academicProgramDetails?.programDisciplinesByLevel?.[levelId] || []
    ).map((ele) => ({
      degree: ele?.degreeName?.programId || "",
      department: ele?.departmentName || "",
      specialization: ele?.specializationName || "",
      sRARecognition: ele?.sraRecognitionStatus?.sraId || "NA",
      universityAffiliated: ele?.universityAffiliated?.universityId || "",
      statusOfAffilation: ele?.affiliationStatus?.affiliationStatusId || "",
    }));

    let degreeOptions = [];
    try {
      const degreeRes = await getAcdamicDegree(levelId);
      // console.log("degreeRes",degreeRes)
      degreeOptions =
        degreeRes?.data?.map((deg) => ({
          label: deg.programName,
          value: deg.programId,
        })) || [];
    } catch (err) {}

    let SRARecognitionOptions = [];
    try {
      const sraRes = await getsraRecognizationFirstDropdown();
      const allSRA =
        sraRes?.data?.map((sra) => ({
          label: sra.sraName,
          value: sra.sraId,
        })) || [];
      SRARecognitionOptions = allSRA.filter((opt) =>
        sraPrograms.some((prog) => prog?.selectedSra?.sraId === opt.value)
      );
    } catch (err) {}

    return {
      level: levelId,
      numberOfProgrammes: record.numberOfPrograms,
      disciplines: disciplineData,
      degreeOptions,
      SRARecognitionOptions,
    };
  });

  const programmes = await Promise.all(programmePromises);
  formik.setFieldValue("programmes", programmes);
};
