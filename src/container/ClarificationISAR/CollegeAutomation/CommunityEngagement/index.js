import React, { lazy, Suspense, useEffect, useRef, useState } from "react";

import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

import CheckIcon from "@mui/icons-material/Check";

import { Form, Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";

import useNotifier from "@/components/NotifierProvider/useNotifier";
import NaaCLoader from "@/components/NaaCLoader";

import {
  submitCurriculum,
  submitExtendedCurricularEngagements,
  submitExtendedProfile,
  submitFacultyResources,
  submitFinancialResourcesManagement,
  submitGovernanceAdministration,
  submitInfrastructure,
  submitLearningTeaching,
  submitResearchInnovationOutcomes,
  submitStudentOutcomes,
  submitSustainabilityOutcomes,
} from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { setCollegeATCStep } from "@/store/isarATCSlice";

import { API_VARIANT_TYPE } from "@/utils/constant";
import { UpdateIsarHeiStatus } from "@/lib/axiosApiServices";
import { stepSchemas } from "./ValidationsCEATC";
import initialValues from "./intialvalues";

const ExtendedProfileCEATC = lazy(() => import("./ExtendedProfileCEATC"));

// Section A Forms
const CurriculumATC = lazy(() => import("./CurriculumCEATC"));
const FacultyResourcesATC = lazy(() => import("./FacultyResourcesCEATC"));
const InfrastructureATC = lazy(() => import("./InfrastructureCEATC"));
const FinancialResourcesATC = lazy(() => import("./FinancialResourcesCEATC"));
// Section B Forms
const LearningTeachingATC = lazy(() => import("./LearningAndTeachingCEATC"));
const ExtendedCurricularATC = lazy(() => import("./ExtendedCurricularCEATC"));
const GovernanceAndAdministrationATC = lazy(() =>
  import("./GovernanceAndAdministrationCEATC")
);
// Section C Forms
const StudentOutcomesATC = lazy(() => import("./StudentOutcomesCEATC"));
const ResearchAndInnovationATC = lazy(() =>
  import("./ResearchAndInnovationCEATC")
);
const SustainabilityOutcomesATC = lazy(() =>
  import("./SustainabilityOutcomesCEATC")
);

const CommunityEngagementATC = ({
  disabled,
  status,
  data,
  SectinKey,
  FieldId,
}) => {
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;
  const { notify } = useNotifier();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { collegATCCurrentStep } = useSelector((s) => s.isaratcform);

  const [extendProfileFormCount, setExtendProfileFormCount] = useState(0);
  const [curriculumFormCount, setCurriculumFormCount] = useState(0);
  const [facultyFormCount, setFacultyFormCount] = useState(0);
  const [infrastructureFormCount, setInfrastructureFormCount] = useState(0);
  const [financialFormCount, setFinancialFormCount] = useState(0);
  const [learningTeachingFormCount, setLearningTeachingFormCount] = useState(0);
  const [extendedFormCount, setExtendedFormCount] = useState(0);
  const [governanceFormCount, setGovernanceFormCount] = useState(0);
  const [studentOutcomesFormCount, setStudentOutcomesFormCount] = useState(0);
  const [researchInnovationFormCount, setResearchInnovationFormCount] =
    useState(0);
  const [sustainabilityFormCount, setSustainabilityFormCount] = useState(0);
  const [uniquenessFormCount, setUniquenessFormCount] = useState(0);

  const FinalDataHeiUpdate = async () => {
    const payload = {
      status: "r2-marking-pending",
    };
    try {
      const res = await UpdateIsarHeiStatus(InstId, payload, "hei");
      notify({
        message: res?.message || "Submitted Successfully",
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } catch (error) {
      notify({
        message: `${
          error?.response?.data?.message ||
          error?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "center",
        },
      });
    }
  };

  const sectionRefs = useRef({});

  // Group sections under headings
  const sectionGroups = [
    {
      header: "Extended Profile",
      sections: [
        {
          id: 0,
          key: "Extended Profile",
          title: "0. Extended Profile",
          questions: 4,
          form: ExtendedProfileCEATC,
          total: extendProfileFormCount,
          setCount: setExtendProfileFormCount,
          questionData: data?.["extendedProfile"]?.["0"]?.questions,
        },
      ],
    },
    {
      header: "A. Input Attribute",
      sections: [
        {
          key: "curriculum",
          title: "1. Curriculum",
          questions: 8,
          form: CurriculumATC,
          total: curriculumFormCount,
          setCount: setCurriculumFormCount,
          questionData: data?.["a"]?.["1"]?.questions,
        },
        {
          key: "faculty",
          title: "2. Faculty Resources",
          questions: 3,
          form: FacultyResourcesATC,
          total: facultyFormCount,
          setCount: setFacultyFormCount,
          questionData: data?.["a"]?.["2"]?.questions,
        },
        {
          key: "infrastructure",
          title: "3. Infrastructure",
          questions: 5,
          form: InfrastructureATC,
          total: infrastructureFormCount,
          setCount: setInfrastructureFormCount,
          questionData: data?.["a"]?.["3"]?.questions,
        },
        {
          key: "financial",
          title: "4. Financial Resources & Management",
          questions: 1,
          form: FinancialResourcesATC,
          total: financialFormCount,
          setCount: setFinancialFormCount,
          questionData: data?.["a"]?.["4"]?.questions,
        },
      ],
    },
    {
      header: "B. Process Attribute",
      sections: [
        {
          key: "learningTeaching",
          title: "5. Learning & Teaching",
          questions: 7,
          form: LearningTeachingATC,
          total: learningTeachingFormCount,
          setCount: setLearningTeachingFormCount,
          questionData: data?.["b"]?.["5"]?.questions,
        },
        {
          key: "extended",
          title: "6. Extended Curricular Engagements",
          questions: 6,
          form: ExtendedCurricularATC,
          total: extendedFormCount,
          setCount: setExtendedFormCount,
          questionData: data?.["b"]?.["6"]?.questions,
        },
        {
          key: "governance",
          title: "7. Governance & Administration",
          questions: 8,
          form: GovernanceAndAdministrationATC,
          total: governanceFormCount,
          setCount: setGovernanceFormCount,
          questionData: data?.["b"]?.["7"]?.questions,
        },
      ],
    },
    {
      header: "C. Outcome Attribute",
      sections: [
        {
          key: "studentOutcomes",
          title: "8. Student Outcomes",
          questions: 4,
          form: StudentOutcomesATC,
          total: studentOutcomesFormCount,
          setCount: setStudentOutcomesFormCount,
          questionData: data?.["c"]?.["8"]?.questions,
        },
        {
          key: "researchInnovation",
          title: "9. Research & Innovation Outcomes",
          questions: 4,
          form: ResearchAndInnovationATC,
          total: researchInnovationFormCount,
          setCount: setResearchInnovationFormCount,
          questionData: data?.["c"]?.["9"]?.questions,
        },
        {
          key: "sustainability",
          title: "10. Sustainability Outcomes",
          questions: 4,
          form: SustainabilityOutcomesATC,
          total: sustainabilityFormCount,
          setCount: setSustainabilityFormCount,
          questionData: data?.["c"]?.["10"]?.questions,
        },
      ],
    },
  ];

  useEffect(() => {
    if (FieldId && sectionRefs.current[FieldId]) {
      sectionRefs.current[FieldId].scrollIntoView({
        behavior: "smooth",
        block: "start", // or "center", "nearest"
      });
    }
  }, [FieldId]);

  const submitCurriculumForm0 = async (payload) => {
    setLoading(true);

    try {
      const res = await submitExtendedProfile(
        payload,
        InstId,
        API_VARIANT_TYPE?.CE_AUTO_COLLEGE
      );
      if (res) {
        setExtendProfileFormCount(4);
        // dispatch(setCollegeAFCStep(null));
      }
    } catch (err) {
      notify({
        message: `${
          err?.response?.data?.message ||
          err?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  const submitCurriculumForm1 = async (payload) => {
    setLoading(true);

    try {
      const res = await submitCurriculum(
        payload,
        InstId,
        API_VARIANT_TYPE?.CE_AUTO_COLLEGE
      );
      if (res) {
        setCurriculumFormCount(8);
      }
    } catch (err) {
      notify({
        message: `${
          err?.response?.data?.message ||
          err?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  const submitFacultyResourcesForm2 = async (payload) => {
    setLoading(true);

    try {
      const res = await submitFacultyResources(
        payload,
        InstId,
        API_VARIANT_TYPE?.CE_AUTO_COLLEGE
      );
      if (res) {
        setFacultyFormCount(3);
      }
    } catch (err) {
      notify({
        message: `${
          err?.response?.data?.message ||
          err?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  const submitInfrastructureForm3 = async (payload) => {
    setLoading(true);

    try {
      const res = await submitInfrastructure(
        payload,
        InstId,
        API_VARIANT_TYPE?.CE_AUTO_COLLEGE
      );
      if (res) {
        setInfrastructureFormCount(5);
      }
    } catch (err) {
      notify({
        message: `${
          err?.response?.data?.message ||
          err?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  const submitFinancialResourcesForm4 = async (payload) => {
    setLoading(true);

    try {
      const res = await submitFinancialResourcesManagement(
        payload,
        InstId,
        API_VARIANT_TYPE?.CE_AUTO_COLLEGE
      );
      if (res) {
        setFinancialFormCount(1);
      }
    } catch (err) {
      notify({
        message: `${
          err?.response?.data?.message ||
          err?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  const submitLearningTeachingForm5 = async (payload) => {
    setLoading(true);

    try {
      const res = await submitLearningTeaching(
        payload,
        InstId,
        API_VARIANT_TYPE?.CE_AUTO_COLLEGE
      );
      if (res) {
        setLearningTeachingFormCount(7);
      }
    } catch (err) {
      notify({
        message: `${
          err?.response?.data?.message ||
          err?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  const submitExtendedCurricularForm6 = async (payload) => {
    setLoading(true);

    try {
      const res = await submitExtendedCurricularEngagements(
        payload,
        InstId,
        API_VARIANT_TYPE?.CE_AUTO_COLLEGE
      );
      if (res) {
        setExtendedFormCount(6);
      }
    } catch (err) {
      notify({
        message: `${
          err?.response?.data?.message ||
          err?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  const submitGovernanceAndAdministrationForm7 = async (payload) => {
    setLoading(true);

    try {
      const res = await submitGovernanceAdministration(
        payload,
        InstId,
        API_VARIANT_TYPE?.CE_AUTO_COLLEGE
      );
      if (res) {
        setGovernanceFormCount(8);
      }
    } catch (err) {
      notify({
        message: `${
          err?.response?.data?.message ||
          err?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  const submitStudentOutcomesForm8 = async (payload) => {
    setLoading(true);

    try {
      const res = await submitStudentOutcomes(
        payload,
        InstId,
        API_VARIANT_TYPE?.CE_AUTO_COLLEGE
      );
      if (res) {
        setStudentOutcomesFormCount(4);
      }
    } catch (err) {
      notify({
        message: `${
          err?.response?.data?.message ||
          err?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  const submitResearchInnovationOutcomesForm9 = async (payload) => {
    setLoading(true);

    try {
      const res = await submitResearchInnovationOutcomes(
        payload,
        InstId,
        API_VARIANT_TYPE?.CE_AUTO_COLLEGE
      );
      if (res) {
        setResearchInnovationFormCount(4);
      }
    } catch (err) {
      notify({
        message: `${
          err?.response?.data?.message ||
          err?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  const submitSustainabilityOutcomesForm10 = async (payload) => {
    setLoading(true);

    try {
      const res = await submitSustainabilityOutcomes(
        payload,
        InstId,
        API_VARIANT_TYPE?.CE_AUTO_COLLEGE
      );
      if (res) {
        setSustainabilityFormCount(4);
      }
    } catch (err) {
      notify({
        message: `${
          err?.response?.data?.message ||
          err?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  const handleNext = (stepValues, { setSubmitting }) => {
    if (collegATCCurrentStep == 0) {
      const payload = {
        lastThreeYearStudentsCountYear1: Number(
          stepValues?.form0Field1[0]?.year1
        ),
        lastThreeYearStudentsCountYear2: Number(
          stepValues?.form0Field1[0]?.year2
        ),
        lastThreeYearStudentsCountYear3: Number(
          stepValues?.form0Field1[0]?.year3
        ),
        sd_lastThreeYearStudentsCount: stepValues?.form0Field1Doc,

        lastThreeYearTeachersCountYear1: Number(
          stepValues?.form0Field2[0]?.year1
        ),
        lastThreeYearTeachersCountYear2: Number(
          stepValues?.form0Field2[0]?.year2
        ),
        lastThreeYearTeachersCountYear3: Number(
          stepValues?.form0Field2[0]?.year3
        ),
        sd_lastThreeYearTeachersCount: stepValues?.form0Field2Doc,

        lastThreeYearTeachersWithoutRepeatCount: stepValues?.form0Field3,
        sd_lastThreeYearTeachersWithoutRepeatCount: stepValues?.form0Field3Doc,

        numberOfCoursesWithoutRepeatCount: Number(stepValues?.form0Field4),
        sd_numberOfCoursesWithoutRepeatCount: stepValues?.form0Field4Doc,
      };
      submitCurriculumForm0(payload);
    } else if (collegATCCurrentStep == 1) {
      // Curriculum Form
      const form1PayLoad = {
        outcomeBasedCurriculum: {
          id: "1.1",
          isObeAligned: stepValues?.form1Curriculum1,
          supportingDocuments:
            stepValues?.form1Curriculum1 == "true"
              ? stepValues?.form1Curriculum1Doc
              : [],
          courseComponents: {
            id: "1.1.2",
            hasCourseComponents: stepValues?.form1Curriculum1_2,
            supportingDocuments:
              stepValues?.form1Curriculum1_2 == "true"
                ? stepValues?.form1Curriculum1_2Doc
                : [],
          },
          fieldProject: {
            id: "1.1.3",
            hasProvisionForFieldProject: stepValues?.form1Curriculum1_3,
            supportingDocuments:
              stepValues?.form1Curriculum1_3 == "true"
                ? stepValues?.form1Curriculum1_3Doc
                : [],
          },
        },
        stakeholderParticipation: {
          id: "1.2",
          stakeholderDocuments: stepValues?.form1Curriculum2?.map(
            (item) => item?.documents
          ),
        },
        curriculumFlexibility: {
          id: "1.3",
          flexibilityOptions: [
            {
              optionId: stepValues?.form1Curriculum3?.map((item) =>
                item?.optionId.toString()
              ),
              documents: stepValues?.form1Curriculum3?.map(
                (item) => item?.documents
              ),
            },
          ],
        },
        practicalAndIndustryFocus: {
          id: "1.4",
          skillBasedCoursesCount: stepValues?.form1Curriculum42,
          programsWithProjectsCount: stepValues?.form1Curriculum44,
          totalProgramsCount: stepValues?.form1Curriculum45,
          communityEngagementProgramsCount: stepValues?.form1Curriculum47,
          supportingDocuments: stepValues?.form1Curriculum4Doc,
        },
        skillOrientation: {
          id: "1.5",
          frameworkDocuments: [
            {
              optionId: stepValues?.form1Curriculum5?.map((item) =>
                item?.optionId.toString()
              ),
              documents: stepValues?.form1Curriculum5?.map(
                (item) => item?.documents
              ),
            },
          ],
        },
        indianKnowledgeSystem: {
          id: "1.6",
          promotionMethodDocuments: [
            {
              optionId: stepValues?.form1Curriculum6?.map((item) =>
                item?.optionId.toString()
              ),
              documents: stepValues?.form1Curriculum6?.map(
                (item) => item?.documents
              ),
            },
          ],
        },
        onlineAndBlendedLearning: {
          id: "1.7",
          onlineCoursesCount: stepValues?.form1Curriculum71,
          supportingDocuments: stepValues?.form1Curriculum7Doc,
        },
        curriculumRevision: {
          id: "1.8",
          revisedCoursesCount: stepValues?.form1Curriculum81,
          revisedWithCommunityCoursesCount: stepValues?.form1Curriculum82_1,
          supportingDocuments: stepValues?.form1Curriculum84,
        },
      };
      submitCurriculumForm1(form1PayLoad);
    } else if (collegATCCurrentStep == 2) {
      // Faculty Resources Form
      const form2PayLoad = {
        facultyQualityDoctoralDto: {
          id: "2.2.1.1",
          teachersWithDoctoralOrEquivalentCount: Number(
            stepValues?.form2Faculty3
          ),
          supportingDocuments: stepValues?.form2Faculty4Doc,
        },
        facultyQualityExperienceDto: {
          id: "2.2.2.1",
          totalFacultyTeachingExperienceYears: Number(
            stepValues?.form2Faculty6
          ),
          supportingDocuments: stepValues?.form2Faculty7Doc,
        },
        facultyQualityCommunityEngagementDto: {
          id: "2.2.3.1",
          noOfCommunityEngagementExperienceTeachers: Number(
            stepValues?.form2Faculty15
          ),
          supportingDocuments: stepValues?.form2Faculty7Doc,
        },
        facultyDevelopmentDto: {
          id: "2.3.1.1",
          teachersInDevelopmentProgramsCount: Number(stepValues?.form2Faculty9),
          supportingDocuments: stepValues?.form2Faculty10Doc,
        },
        facultyDevelopmentTrainingDto: {
          id: "2.3.2.1",
          facultySponsoredForTrainingCount: Number(stepValues?.form2Faculty12),
          supportingDocuments: stepValues?.form2Faculty13Doc,
        },

        facultyDevelopmentCommunityEngagementDto: {
          id: "2.3.3.1",
          facultyAttendedCommunityEngagementCount: Number(
            stepValues?.form2Faculty17
          ),
        },
      };
      submitFacultyResourcesForm2(form2PayLoad);
    } else if (collegATCCurrentStep == 3) {
      // Infrastructure Form
      const form3PayLoad = {
        physicalInfrastructure: {
          id: "3.1",
          facilities: [
            ...(stepValues?.form3Infrastructure1 ?? []).map((item, index) => {
              if (index === 3 || index === 4) {
                return {
                  facilityId: index + 1,
                  facilityType: "ESSENTIAL",
                  details: {
                    text: null,
                    capacity: item?.number,
                    facilitiesDescription: item?.details,
                  },
                  booleanValue: {
                    isAvailable: false,
                    details: "",
                  },
                  supportingDocuments: [item?.supportingDocuments],
                };
              } else if (index === 10) {
                return {
                  facilityId: index + 1,
                  facilityType: "ESSENTIAL",
                  details: {
                    text: "",
                    capacity: "",
                    facilitiesDescription: "",
                  },
                  booleanValue: {
                    isAvailable: Boolean(item?.number),
                    details: item?.details,
                  },
                  supportingDocuments: [item?.supportingDocuments],
                };
              } else {
                return {
                  facilityId: index + 1,
                  facilityType: "ESSENTIAL",
                  details: {
                    text: item?.number,
                    capacity: null,
                    facilitiesDescription: item?.details,
                  },
                  booleanValue: { isAvailable: false, details: "" },
                  supportingDocuments: [item?.supportingDocuments],
                };
              }
            }),
            ...(stepValues?.form3InfrastructureAuxilliary ?? []).map(
              (item, index) => {
                if (
                  index === 3 ||
                  index === 4 ||
                  index == 5 ||
                  index == 6 ||
                  index == 7 ||
                  index == 8
                ) {
                  return {
                    facilityId: index + 11,
                    facilityType: "AUXILIARY",
                    details: {
                      text: null,
                      capacity: item?.number,
                      facilitiesDescription: item?.details,
                    },
                    booleanValue: {
                      isAvailable: false,
                      details: "",
                    },
                    supportingDocuments: [item?.supportingDocuments],
                  };
                } else {
                  return {
                    facilityId: index + 11,
                    facilityType: "AUXILIARY",
                    details: {
                      text: item?.number,
                      capacity: null,
                      facilitiesDescription: item?.details,
                    },
                    booleanValue: { isAvailable: false, details: "" },
                    supportingDocuments: [item?.supportingDocuments],
                  };
                }
              }
            ),
          ],
        },
        learningResources: {
          id: "3.2",
          expenditureOnBooks: stepValues?.form3Infrastructure21[0],
          totalExpenditureExcludingSalary: stepValues?.form3Infrastructure22[0],
          supportingDocuments: stepValues?.form3Infrastructure2Doc,
        },
        researchResources: {
          id: "3.3",
          selectedResourceIds: stepValues?.form3Infrastructure3?.map(
            (item) => item?.optionId
          ),
          otherResourceDetails: stepValues?.form3Infrastructure3Other,
          supportingDocuments: stepValues?.form3Infrastructure3?.map(
            (item) => item?.documents
          ),
        },
        itInfrastructure: {
          id: "3.4",
          totalBandwidthMbps: stepValues?.form3Infrastructure4,
          desktopsLaptopsForStudentsCount: stepValues?.form3Infrastructure42,
          supportingDocuments: stepValues?.form3Infrastructure4Doc,
        },
        divyangjanFriendlyFacilities: {
          id: "3.5",
          selectedFacilityIds: stepValues?.form3Infrastructure5?.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form3Infrastructure5?.map(
            (item) => item?.documents
          ),
        },
      };
      submitInfrastructureForm3(form3PayLoad);
    } else if (collegATCCurrentStep == 4) {
      // Financial Resource & Management Form
      const form4PayLoad = {
        revenueData: {
          revenueIncome: {
            id: "4.1.1",
            data: stepValues?.form4Financial22[0],
            supportingDocuments: stepValues?.form4Financial21Doc,
          },
          revenueExpenditure: {
            id: "4.1.2",
            data: stepValues?.form4Financial24[0],
            supportingDocuments: stepValues?.form4Financial22Doc,
          },
          fundGeneration: {
            id: "4.1.2",
            data: stepValues?.form4FinancialCsr[0],
            supportingDocuments: stepValues?.form4FinancialCsrDoc,
          },
        },
      };
      submitFinancialResourcesForm4(form4PayLoad);
    } else if (collegATCCurrentStep == 5) {
      // Learning & Teaching Form
      const form5PayLoad = {
        pedagogicalApproaches: {
          id: "5.1",
          selectedStrategyIds: stepValues?.form5Strategy.map(
            (item) => item.optionId
          ),
          otherStrategyDetails: stepValues?.form5OtherStrategyDetails,
          supportingDocuments: stepValues?.form5Strategy.map(
            (item) => item.documents
          ),
        },
        learningManagementSystem: {
          id: "5.2",
          supportingDocuments: stepValues?.form5EffectiveUses?.map(
            (item) => item?.documents
          ),
          selectedLMSIds: stepValues?.form5EffectiveUses?.map(
            (item) => item?.optionId
          ),
        },
        industryAcademiaLinkage: {
          id: "5.3",
          selectedCollaborationIds:
            stepValues?.form5IndustryAcademiaLinkage?.map(
              (item) => item?.optionId
            ),
          supportingDocuments: stepValues?.form5IndustryAcademiaLinkage?.map(
            (item) => item?.documents
          ),
        },
        assessmentComponents: {
          id: "5.4",
          selectedComponentIds: stepValues?.form5AssessmentComponents?.map(
            (item) => item?.optionId
          ),
          otherComponentDetails: stepValues?.form5AssessmentOtherDetails,
          supportingDocuments: stepValues?.form5AssessmentComponents?.map(
            (item) => item?.documents
          ),
        },
        learningDiversitySupport: {
          id: "5.5",
          selectedSupportIds: stepValues?.form5LearningDiversitySupport?.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form5LearningDiversitySupport?.map(
            (item) => item?.documents
          ),
        },
        academicGrievanceRedressal: {
          id: "5.6",
          selectedRedressalIds:
            stepValues?.form5AcademicGrievanceRedressal?.map(
              (item) => item?.optionId
            ),
          supportingDocuments: stepValues?.form5AcademicGrievanceRedressal?.map(
            (item) => item?.documents
          ),
        },
        academicCalendarAdherence: {
          id: "5.7",
          teachingDays: stepValues?.form5TeachingDays[0],
          examToResultDays: stepValues?.form5ExamToResultDays[0],
          supportingDocuments: stepValues?.form5Learning7Doc,
        },
      };
      submitLearningTeachingForm5(form5PayLoad);
    } else if (collegATCCurrentStep == 6) {
      // Extended Curricular Engagements Form
      const form6PayLoad = {
        domainRelatedEngagements: {
          id: "6.1",
          selectedActivityIds: stepValues?.form6Field1?.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form6Field1?.map(
            (item) => item?.documents
          ),
        },
        culturalEngagements: {
          id: "6.2",
          selectedActivityIds: stepValues?.form6Field2?.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form6Field2?.map(
            (item) => item?.documents
          ),
        },
        mentalWellbeing: {
          id: "6.3",
          selectedActivityIds: stepValues?.form6Field3?.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form6Field3?.map(
            (item) => item?.documents
          ),
        },
        valueEducation: {
          id: "6.4",
          coursesCount: stepValues?.form6Field4,
          lecturesSeminarsCount: stepValues?.form6Field5,
          supportingDocuments: stepValues?.form6Field6Doc,
        },
        sportsParticipation: {
          id: "6.5",
          percentageOfStudentParticipated: 0,
          participationData: {
            interCollegiate: stepValues?.form6Field8[0],
            state: stepValues?.form6Field8[1],
            regional: stepValues?.form6Field8[2],
            national: stepValues?.form6Field8[3],
          },
          supportingDocuments: stepValues?.form6Field9Doc,
        },
        communityAndHealth: {
          id: "6.6",
          communityFocus: {
            selectedOptionIds: stepValues?.form6Field10?.map(
              (item) => item?.optionId
            ),
            otherCommunityDetails: stepValues?.form6OtherCommunityDetails,
            supportingDocuments: stepValues?.form6Field10?.map(
              (item) => item?.documents
            ),
          },
          healthRelated: {
            healthRelatedOptionIds: stepValues?.form6Field11?.map(
              (item) => item?.optionId
            ),
            supportingDocuments: stepValues?.form6Field11?.map(
              (item) => item?.documents
            ),
          },
          villageAdopted: {
            // supportingDocuments: stepValues?.form6Field12?.map(
            //   (item) => item?.documents
            // ),
            // adopted:
            //   stepValues?.form6Field12?.map((item) => item?.optionId).length >
            //   0,
            supportingDocuments:
              stepValues?.form6Field12 === "true"
                ? stepValues?.form6Field12Doc
                : [],
            isAdopted: stepValues?.form6Field12,
          },
        },
      };
      submitExtendedCurricularForm6(form6PayLoad);
    } else if (collegATCCurrentStep == 7) {
      // Governance and Administration Form
      const form7Payload = {
        institutionalDevelopmentPlan: {
          id: "7.1",
          selectedPlanFeatureIds: stepValues?.form7Field1.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form7Field1.map(
            (item) => item?.documents
          ),
        },
        effectiveLeadership: {
          id: "7.2",
          leadershipPractices: {
            selectedPracticeIds: stepValues?.form7Field2.map(
              (item) => item?.optionId
            ),
          },
          supportingDocuments: stepValues?.form7Field2.map(
            (item) => item?.documents
          ),
        },
        qualityAssuranceSystem: {
          id: "7.3",
          selectedFacetIds: stepValues?.form7Field5.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form7Field5.map(
            (item) => item?.documents
          ),
        },
        employeeWelfare: {
          id: "7.4",
          selectedWelfareIds: stepValues?.form7Field7.map(
            (item) => item?.optionId
          ),
          otherWelfareDetails: stepValues?.form7Field7OtherDetails,
          supportingDocuments: stepValues?.form7Field7.map(
            (item) => item?.documents
          ),
        },
        effortsForEmployability: {
          id: "7.5",
          selectedEmployabilityIds: stepValues?.form7Field8.map(
            (item) => item?.optionId
          ),
          otherEmployabilityDetails: stepValues?.form7Field8OtherDetails,
          supportingDocuments: stepValues?.form7Field8.map(
            (item) => item?.documents
          ),
        },
        grievanceHandling: {
          id: "7.6",
          selectedRedressalCellIds: stepValues?.form7Field9.map(
            (item) => item?.optionId
          ),
          otherCellDetails: stepValues?.form7Field9OtherDetails,
          supportingDocuments: stepValues?.form7Field9.map(
            (item) => item?.documents
          ),
        },
        collaborations: {
          id: "7.8",
          collaborationItems: stepValues?.form7Field11,
        },
        egovernance: {
          id: "7.7",
          selectedEgovIds: stepValues?.form7Field10.map(
            (item) => item?.optionId
          ),
          otherEgovDetails: stepValues?.form7Field10OtherDetails,
          supportingDocuments: stepValues?.form7Field10.map(
            (item) => item?.documents
          ),
        },
      };
      submitGovernanceAndAdministrationForm7(form7Payload);
    } else if (collegATCCurrentStep == 8) {
      // Student Outcomes Form
      const form8Payload = {
        studentEnrollment: {
          id: "8.1",
          studentsAdmitted: stepValues?.form8Student12[0],
          sanctionedSeats: stepValues?.form8Student13[0],
          supportingDocuments: stepValues?.form8Student1Doc,
        },
        graduateProgression: {
          id: "8.2",
          progressionData: {
            year1: stepValues?.form8Student21[0],
            year2: stepValues?.form8Student21[1],
            year3: stepValues?.form8Student21[2],
          },
          studentsGraduated: stepValues?.form8Student23[0],
          supportingDocuments: stepValues?.form8Student2Doc,

          studentsEmployedInCommunityService: stepValues?.form8Student25[0],
          communityServiceSupportingDocuments:
            stepValues?.form8Student2DocCommunity,
        },
        awardsAndRecognitions: {
          id: "8.3",
          academicAwardsCount: stepValues?.form8Student3,
          curricularAndSportsAwardsCount: stepValues?.form8Student31,
          communalHarmonyAwardsCount: stepValues?.form8Student32,
          supportingDocuments: stepValues?.form8Student3Doc,
        },
        // learningExperienceSurvey: {
        //   id: "8.4",
        //   supportingDocuments: stepValues?.form8Student4Doc,
        // },
      };
      submitStudentOutcomesForm8(form8Payload);
    } else if (collegATCCurrentStep == 9) {
      // Research & Innovation Outcomes Form
      const form9Payload = {
        externalResearchGrants: {
          id: "9.1",
          projectsCount: stepValues?.form9External12[0],
          grantsReceived: stepValues?.form9External14[0],
          communityProjectsCount: stepValues?.form9External15[0],
          supportingDocuments: stepValues?.form9External1Doc,
        },
        researchPublications: {
          id: "9.2",
          journalAndProceedingsCount: stepValues?.form9External2,
          bookAndChapterCount: stepValues?.form9External21,
          publicationsCount: stepValues?.form9External22,
          supportingDocuments: stepValues?.form9External2Doc,
        },
        researchQuality: {
          id: "9.3",
          highIndex: stepValues?.form9External3,
          citationIndex: stepValues?.form9External31,
        },
        consultancyAndTraining: {
          id: "9.4",
          consultancy: {
            projectsCount: stepValues?.form9External71[0],
            revenueGenerated: stepValues?.form9External73[0],
          },
          training: {
            programsCount: stepValues?.form9External75[0],
            revenueGenerated: stepValues?.form9External77[0],
          },
          supportingDocuments: stepValues?.form9External7Doc,
        },
      };
      submitResearchInnovationOutcomesForm9(form9Payload);
    } else if (collegATCCurrentStep == 10) {
      // Sustainability Outcomes Form
      const form10Payload = {
        communityActivities: {
          id: "10.1",
          nssNccActivities: {
            activitiesConducted: stepValues?.form10Field3[0],
            studentsParticipated: stepValues?.form10Field5[0],
          },
          collaborationActivities: {
            totalCommunityActivities: stepValues?.form10Field7[0],
            collaborationActivitiesConducted: stepValues?.form10Field9[0],
          },
          communityEnvironmentalQuality: {
            id: "10.1.3",
            selectedCommunityEnvironmentalQualityOptions:
              stepValues?.form10Field14?.map((item) => item?.optionId),
            supportingDocuments: stepValues?.form10Field14?.map(
              (item) => item?.documents
            ),
          },
          livelihoodOppurtunities: {
            id: "10.1.4",
            otherLivelihoodDetails: stepValues.form10OtherSpecify15,
            selectedLivelihoodOptions: stepValues?.form10Field15?.map(
              (item) => item?.optionId
            ),
            supportingDocuments: stepValues?.form10Field15?.map(
              (item) => item?.documents
            ),
          },
          economicBenefits: {
            id: "10.1.5",
            otherEconomicBenefitsDetails: stepValues?.form10OtherSpecify16,
            selectedBenefits: stepValues?.form10Field16?.map(
              (item) => item?.optionId
            ),
            supportingDocuments: stepValues?.form10Field16?.map(
              (item) => item?.documents
            ),
          },

          localPolicyInfluence: {
            id: "10.1.6",
            hasInfluenced: stepValues?.form10Field17,
            supportingDocuments:
              stepValues?.form10Field17 === "true"
                ? stepValues.form10Field17Doc
                : null,
          },
          supportingDocuments: stepValues?.form10Field10Doc,
        },
        waterAndWasteManagement: {
          id: "10.2",
          selectedMeasureIds: stepValues?.form10Field11?.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form10Field11?.map(
            (item) => item?.documents
          ),
        },
        netZeroProgression: {
          id: "10.3",
          selectedProgressionIds: stepValues?.form10Field12?.map(
            (item) => item?.optionId
          ),
          otherMeasureDetails: stepValues?.form10OtherMeasureDetails,
          supportingDocuments: stepValues?.form10Field12?.map(
            (item) => item?.documents
          ),
        },
        greenAudits: {
          id: "10.4",
          selectedMonitoringIds: stepValues?.form10Field13?.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form10Field13?.map(
            (item) => item?.documents
          ),
          // replicatedGreenModels: stepValues?.form10Field18,
          replicatedGreenModels: {
            id: "10.4.2",
            noOfReplications: stepValues?.form10Field18,
            supportingDocuments: stepValues.form10Field18Doc,
          },
        },
      };
      submitSustainabilityOutcomesForm10(form10Payload);
    }
    setSubmitting(false);
  };

  return (
    <Box>
      {loading && <NaaCLoader />}

      <Formik
        initialValues={{
          ...initialValues,
          ...data["extendedProfile"],
          ...data["a"],
          ...data["b"],
          ...data["c"],
        }}
        validationSchema={stepSchemas[collegATCCurrentStep]}
        onSubmit={handleNext}
        enableReinitialize
      >
        {({ isSubmitting, submitForm }) => (
          <Form>
            {sectionGroups.map((group, gi) => (
              <Box key={gi} mb={4} mt={2}>
                {/* Group header */}
                <Typography
                  variant="h6"
                  sx={{
                    px: 2,
                    py: 1,
                    backgroundColor: "#f5f5f5",
                    borderRadius: "8px",
                  }}
                >
                  {group.header}
                </Typography>

                {/* Sections under this group */}
                {group.sections.map((item, idx) => {
                  const globalIndex =
                    sectionGroups
                      .slice(0, gi)
                      .reduce((sum, grp) => sum + grp.sections.length, 0) + idx;
                  const FormComponent = item?.form;
                  return (
                    <Paper
                      key={item.key}
                      elevation={1}
                      sx={{
                        borderRadius: "20px",
                        my: 2,
                        overflow: "hidden",
                        width: "95%",
                        mx: "auto",
                      }}
                    >
                      <Accordion
                        expanded={collegATCCurrentStep == globalIndex}
                        onChange={() =>
                          dispatch(
                            setCollegeATCStep(
                              collegATCCurrentStep == globalIndex
                                ? null
                                : globalIndex
                            )
                          )
                        }
                        TransitionProps={{ unmountOnExit: true }}
                      >
                        <AccordionSummary
                          sx={{
                            backgroundColor: "rgba(22, 47, 106, 0.1)",
                            color: "#162F6A",
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              width: "100%",
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                              }}
                            >
                              {item.questions == item?.total && (
                                <Box
                                  sx={{
                                    width: 24,
                                    height: 24,
                                    bgcolor: "#4caf50", // green[500]
                                    borderRadius: 1, // small rounded corners
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                  }}
                                >
                                  <CheckIcon
                                    sx={{ fontSize: 16, color: "#fff" }}
                                  />
                                </Box>
                              )}
                              <Typography
                                sx={{
                                  ml: 2,
                                }}
                              >
                                {item.title}
                              </Typography>
                            </Box>
                            {item.questions == item?.total && (
                              <Typography>
                                Answered: {item?.total} / {item.questions}
                              </Typography>
                            )}
                          </Box>
                        </AccordionSummary>
                        <AccordionDetails>
                          <Suspense
                            fallback={<Typography>Loading form…</Typography>}
                          >
                            <FormComponent
                              setCountValue={item?.setCount}
                              QuestionData={item?.questionData}
                              disabled={disabled}
                              SubmitForm={submitForm}
                              Ref={(el) => (sectionRefs.current[FieldId] = el)}
                              FieldId={FieldId}
                            />
                          </Suspense>
                        </AccordionDetails>
                      </Accordion>
                    </Paper>
                  );
                })}
              </Box>
            ))}
          </Form>
        )}
      </Formik>

      {!disabled && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Button
            variant="contained"
            onClick={() => {
              FinalDataHeiUpdate();
            }}
          >
            Submit To Coordinator
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default CommunityEngagementATC;
