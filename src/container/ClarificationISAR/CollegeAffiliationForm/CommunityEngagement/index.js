import { lazy, Suspense, useEffect, useRef, useState } from "react";

import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import CheckIcon from "@mui/icons-material/Check";
import { Formik, Form } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import NaaCLoader from "@/components/NaaCLoader";

import useNotifier from "@/components/NotifierProvider/useNotifier";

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

import { setCollegeAFCStep } from "@/store/isarAFCSlice";

import { API_VARIANT_TYPE } from "@/utils/constant";
import routes from "@/utils/routes";
import { UpdateIsarHeiStatus } from "@/lib/axiosApiServices";
import { stepSchemas } from "./ValidationsCEAFC";
import intialvalue from "./intialvalues";

const ExtendedProfileCEAFC = lazy(() => import("./ExtendedProfileCEAFC"));

// Section A Forms
const CurriculumAFC = lazy(() => import("./CurriculumCEAFC"));
const FacultyResourcesAFC = lazy(() => import("./FacultyResourcesCEAFC"));
const InfrastructureAFC = lazy(() => import("./InfrastructureCEAFC"));
const FinancialResourcesAFC = lazy(() => import("./FinancialResourcesCEAFC"));
// Section B Forms
const LearningAndTeachingAFC = lazy(() => import("./LearningAndTeachingCEAFC"));
const ExtendedCurricularAFC = lazy(() => import("./ExtendedCurricularCEAFC"));
const GovernanceAndAdministrationAFC = lazy(() =>
  import("./GovernanceAndAdministrationCEAFC")
);
// Section C Forms
const StudentOutcomesAFC = lazy(() => import("./StudentOutcomesCEAFC"));
const ResearchAndInnovationAFC = lazy(() =>
  import("./ResearchAndInnovationCEAFC")
);
const SustainabilityOutcomesAFC = lazy(() =>
  import("./SustainabilityOutcomesCEAFC")
);

const CommunityEngagementAFC = ({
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

  const { collegeAFCCurrentStep } = useSelector((s) => s.isarafcform);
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

  const FinalDataHeiUpdate = async () => {
    const payload = {
      status: "r2-marking-pending",
    };
    setLoading(true);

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
    } finally {
      setLoading(false);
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
          questions: 3,
          form: ExtendedProfileCEAFC,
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
          id: 1,
          key: "curriculum",
          title: "1. Curriculum",
          questions: 3,
          form: CurriculumAFC,
          total: curriculumFormCount,
          setCount: setCurriculumFormCount,
          questionData: data?.["a"]?.["1"]?.questions,
        },
        {
          id: 2,
          key: "faculty",
          title: "2. Faculty Resources",
          questions: 3,
          form: FacultyResourcesAFC,
          total: facultyFormCount,
          setCount: setFacultyFormCount,
          questionData: data?.["a"]?.["2"]?.questions,
        },
        {
          id: 3,
          key: "infrastructure",
          title: "3. Infrastructure",
          questions: 4,
          form: InfrastructureAFC,
          total: infrastructureFormCount,
          setCount: setInfrastructureFormCount,
          questionData: data?.["a"]?.["3"]?.questions,
        },
        {
          id: 4,
          key: "financial",
          title: "4. Financial Resources & Management",
          questions: 1,
          form: FinancialResourcesAFC,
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
          id: 5,
          key: "learningTeaching",
          title: "5. Learning & Teaching",
          questions: 4,
          form: LearningAndTeachingAFC,
          total: learningTeachingFormCount,
          setCount: setLearningTeachingFormCount,
          questionData: data?.["b"]?.["5"]?.questions,
        },
        {
          id: 6,
          key: "extended",
          title: "6. Extended Curricular Engagements",
          questions: 6,
          form: ExtendedCurricularAFC,
          total: extendedFormCount,
          setCount: setExtendedFormCount,
          questionData: data?.["b"]?.["6"]?.questions,
        },
        {
          id: 7,
          key: "governance",
          title: "7. Governance & Administration",
          questions: 7,
          form: GovernanceAndAdministrationAFC,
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
          id: 8,
          key: "studentOutcomes",
          title: "8. Student Outcomes",
          questions: 5,
          form: StudentOutcomesAFC,
          total: studentOutcomesFormCount,
          setCount: setStudentOutcomesFormCount,
          questionData: data?.["c"]?.["8"]?.questions,
        },
        {
          id: 9,
          key: "researchInnovation",
          title: "9. Research & Innovation Outcomes",
          questions: 2,
          form: ResearchAndInnovationAFC,
          total: researchInnovationFormCount,
          setCount: setResearchInnovationFormCount,
          questionData: data?.["c"]?.["9"]?.questions,
        },
        {
          id: 10,
          key: "sustainability",
          title: "10. Sustainability Outcomes including Green Initiatives",
          questions: 4,
          form: SustainabilityOutcomesAFC,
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
        API_VARIANT_TYPE?.CE_COLLEGE
      );
      if (res) {
        setExtendProfileFormCount(3);
        // dispatch(setCollegeAFCStep(null));
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      notify({
        message: err?.message || "Something went wrong",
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
        API_VARIANT_TYPE?.CE_COLLEGE
      );
      if (res) {
        setCurriculumFormCount(3);
        dispatch(collegeAFCCurrentStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
      }
    } catch (error) {
      notify({
        message: `${
          error?.response?.data?.message ||
          error?.message ||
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
        API_VARIANT_TYPE?.CE_COLLEGE
      );
      if (res) {
        setFacultyFormCount(3);
        dispatch(collegeAFCCurrentStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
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
        API_VARIANT_TYPE?.CE_COLLEGE
      );
      if (res) {
        setInfrastructureFormCount(4);
        dispatch(collegeAFCCurrentStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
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
        API_VARIANT_TYPE?.CE_COLLEGE
      );
      if (res) {
        setFinancialFormCount(1);
        dispatch(collegeAFCCurrentStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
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
        API_VARIANT_TYPE?.CE_COLLEGE
      );
      if (res) {
        setLearningTeachingFormCount(4);
        dispatch(collegeAFCCurrentStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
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
        API_VARIANT_TYPE?.CE_COLLEGE
      );
      if (res) {
        setExtendedFormCount(6);
        dispatch(collegeAFCCurrentStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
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
        API_VARIANT_TYPE?.CE_COLLEGE
      );
      if (res) {
        setGovernanceFormCount(7);
        dispatch(collegeAFCCurrentStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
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
        API_VARIANT_TYPE?.CE_COLLEGE
      );
      if (res) {
        setStudentOutcomesFormCount(5);
        dispatch(collegeAFCCurrentStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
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
        API_VARIANT_TYPE?.CE_COLLEGE
      );
      if (res) {
        setResearchInnovationFormCount(2);
        dispatch(collegeAFCCurrentStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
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
        API_VARIANT_TYPE?.CE_COLLEGE
      );
      if (res) {
        setSustainabilityFormCount(4);
        dispatch(collegeAFCCurrentStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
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
    if (collegeAFCCurrentStep == 0) {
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
      };
      submitCurriculumForm0(payload);
    } else if (collegeAFCCurrentStep == 1) {
      // Curriculum Form
      const form1PayLoad = {
        academicEnrichment: {
          id: "1.1",
          nonCreditCoursesCount: stepValues?.form1CurriculumAcademic,
          supportingDocuments: stepValues?.form1CurriculumAcademicDoc,

          communityCourses: {
            id: "1.1.2",
            communityCoursesCount: stepValues?.form1CertificateCourses,
            supportingDocuments: stepValues?.form1CertificateCoursesDoc,
          },

          nonCreditedProjects: {
            id: "1.1.3",
            hasNonCreditCommunityProjects:
              stepValues?.form1CommunityProjects === "true",
            supportingDocuments:
              stepValues?.form1CommunityProjects === "true"
                ? stepValues?.form1CommunityProjectsDoc
                : [],
          },
        },
        indianKnowledgeSystem: {
          id: "1.2",
          selectedOptionIds: stepValues?.form1CurriculumIndian?.map((item) =>
            item?.optionId.toString()
          ),
          supportingDocuments: stepValues?.form1CurriculumIndian?.map(
            (item) => item?.documents
          ),
        },
        feedbackToAffiliatingUniversity: {
          id: "1.3",
          selectedStakeholderIds: stepValues?.form1CurriculumFeedback?.map(
            (item) => item?.optionId.toString()
          ),
          supportingDocuments: stepValues?.form1CurriculumFeedback?.map(
            (item) => item?.documents
          ),
        },
      };
      submitCurriculumForm1(form1PayLoad);
    } else if (collegeAFCCurrentStep == 2) {
      // Faculty Resources Form
      const form2PayLoad = {
        facultyQualityDoctoralDto: {
          id: "2.2.1.1",
          teachersWithDoctoralOrEquivalentCount:
            stepValues?.form2FacultyTeachersWithDoctoralOrEquivalentCount,
          supportingDocuments: stepValues?.form2FacultyQualityDoctoralDoc1,
        },
        facultyQualityExperienceDto: {
          id: "2.2.2.1",
          totalFacultyTeachingExperienceYears:
            stepValues?.form2FacultyTotalFacultyTeachingExperienceYears,
          supportingDocuments: stepValues?.form2FacultyQualityExperienceDoc2,
        },

        facultyQualityCommunityEngagementDto: {
          id: "2.2.3.1",
          noOfCommunityEngagementExperienceTeachers:
            stepValues?.form2FacultyCommunityEngagementCount,
          averageCommunityEngagementExperiencePercentage:
            stepValues?.form2FacultyCommunityEngagementPercentage,
          supportingDocuments: [],
        },
        facultyDevelopmentDto: {
          id: "2.3.1.1",
          teachersInDevelopmentProgramsCount:
            stepValues?.form2FacultyTeachersInDevelopmentProgramsCount,
          supportingDocuments: stepValues?.form2FacultyDevelopmentDoc,
        },
        facultyDevelopmentTrainingDto: {
          id: "2.3.2.1",
          facultySponsoredForTrainingCount:
            stepValues?.form2FacultySponsoredForTrainingCount,
          supportingDocuments: stepValues?.form2FacultyDevelopmentTrainingDoc2,
        },
        // 2.3.3 Faculty Development - Community Engagement (ISR/CE)
        facultyDevelopmentCommunityEngagementDto: {
          id: "2.3.3.1",
          facultyAttendedCommunityEngagementCount:
            stepValues?.form2FacultyFDPISRCCount,
          facultyAttendedCommunityEngagementPercentage:
            stepValues?.form2FacultyFDPISRCEPercentage,

          supportingDocuments: [],
        },
      };
      submitFacultyResourcesForm2(form2PayLoad);
    } else if (collegeAFCCurrentStep == 3) {
      // Infrastructure Form
      const form3PayLoad = {
        physicalInfrastructure: {
          id: "3.1",
          facilities: [
            ...(stepValues?.form3Infrastructure1 ?? []).map((item, index) => {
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
            }),
            ...(stepValues?.form3InfrastructureAuxilliary2 ?? []).map(
              (item, index) => {
                return {
                  facilityId: index + 10,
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
            ),
          ],
        },
        learningResources: {
          id: "3.2",
          expenditureOnBooks: stepValues?.form3Infrastructure5[0],
          totalExpenditureExcludingSalary: stepValues?.form3Infrastructure5[1],
          expenditureYearWise: stepValues?.form3Infrastructure4,
          supportingDocuments: stepValues?.form3Infrastructure6Doc,
        },
        divyangjanFriendlyFacilities: {
          id: "3.3",
          selectedFacilityIds: stepValues?.form3Infrastructure7
            ?.filter((item) => item.optionId != null)
            .map((item) => item.optionId),
          supportingDocuments: stepValues?.form3Infrastructure7
            ?.filter((item) => item.optionId != null)
            .map((item) => item.documents),
        },
        itInfrastructure: {
          id: "3.4",
          totalBandwidthMbps: stepValues?.form3Infrastructure8,
          desktopsLaptopsForStudentsCount: stepValues?.form3Infrastructure10,
          supportingDocuments: stepValues?.form3Infrastructure11Doc,
        },
      };
      submitInfrastructureForm3(form3PayLoad);
    } else if (collegeAFCCurrentStep == 4) {
      // Financial Resource & Management Form
      const form4PayLoad = {
        revenueData: {
          revenueIncome: {
            id: "4.1.1",
            data: stepValues?.form4Financial2[0],
            supportingDocuments: stepValues?.form4Financial32Doc,
          },
          revenueExpenditure: {
            id: "4.1.2",
            data: stepValues?.form4Financial5[0],
            supportingDocuments: stepValues?.form4Financial6Doc,
          },
          fundGeneration: {
            id: "4.1.2.1",
            data: stepValues?.form4Financial7[0],
            supportingDocuments: stepValues?.form4Financial8Doc,
          },
        },
      };
      submitFinancialResourcesForm4(form4PayLoad);
    } else if (collegeAFCCurrentStep == 5) {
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
          effectiveUses: [
            {
              optionId: "string",
              details: "string",
            },
          ],
          supportingDocuments: stepValues?.form5EffectiveUses?.map(
            (item) => item?.documents
          ),
          selectedLMSIds: stepValues?.form5EffectiveUses?.map(
            (item) => item?.optionId
          ),
        },
        learningDiversitySupport: {
          id: "5.4",
          selectedSupportIds: stepValues?.form5LearningDiversitySupport?.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form5LearningDiversitySupport?.map(
            (item) => item?.documents
          ),
        },
        ojtAndInternships: {
          id: "5.3",
          data: stepValues?.form5ResultToDegreeDays[0],
          supportingDocuments: stepValues?.form5Learning7Doc,
          ojtPercentage: 0,
        },
      };
      submitLearningTeachingForm5(form5PayLoad);
    } else if (collegeAFCCurrentStep == 6) {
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
            supportingDocuments:
              stepValues?.form6Field12 === "true"
                ? stepValues?.form6Field12Doc
                : [],
            isAdopted: stepValues?.form6Field12,
          },
        },
      };
      submitExtendedCurricularForm6(form6PayLoad);
    } else if (collegeAFCCurrentStep == 7) {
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
          selectedFacetIds: stepValues?.form7Field3.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form7Field3.map(
            (item) => item?.documents
          ),
        },
        employeeWelfare: {
          id: "7.4",
          selectedWelfareIds: stepValues?.form7Field4.map(
            (item) => item?.optionId
          ),
          otherWelfareDetails: stepValues?.form7Field4OtherDetails,
          supportingDocuments: stepValues?.form7Field4.map(
            (item) => item?.documents
          ),
        },
        effortsForEmployability: {
          id: "7.5",
          selectedEmployabilityIds: stepValues?.form7Field5.map(
            (item) => item?.optionId
          ),
          otherEmployabilityDetails: stepValues?.form7Field5OtherDetails,
          supportingDocuments: stepValues?.form7Field5.map(
            (item) => item?.documents
          ),
        },
        grievanceHandling: {
          id: "7.6",
          selectedRedressalCellIds: stepValues?.form7Field6.map(
            (item) => item?.optionId
          ),
          otherCellDetails: stepValues?.form7Field6OtherDetails,
          supportingDocuments: stepValues?.form7Field6.map(
            (item) => item?.documents
          ),
        },
        egovernance: {
          id: "7.7",
          selectedEgovIds: stepValues?.form7Field7.map(
            (item) => item?.optionId
          ),
          otherEgovDetails: stepValues?.form7Field7OtherDetails,
          supportingDocuments: stepValues?.form7Field7.map(
            (item) => item?.documents
          ),
        },
      };
      submitGovernanceAndAdministrationForm7(form7Payload);
    } else if (collegeAFCCurrentStep == 8) {
      // Student Outcomes Form
      const form8Payload = {
        studentEnrollment: {
          id: "8.1",
          studentsAdmitted: stepValues?.form8Student2[0],
          sanctionedSeats: stepValues?.form8Student3[0],
          supportingDocuments: stepValues?.form8Student4Doc,
        },

        passPercentage: {
          id: "8.2",
          studentsPassed: stepValues?.form8Student6[0],
          studentsGraduated: stepValues?.form8Student7[0],
          supportingDocuments: stepValues?.form8Student8Doc,
        },
        graduateProgression: {
          id: "8.3",
          progressionData: {
            year1: stepValues?.form8Student10[0],
            year2: stepValues?.form8Student10[1],
            year3: stepValues?.form8Student10[2],
          },
          studentsGraduated: stepValues?.form8Student11[0],
          studentsEmployedInCommunityService: stepValues?.form8Student11b[0],
          supportingDocuments: stepValues?.form8Student12Doc,
        },
        awardsAndRecognitions: {
          id: "8.4",
          academicAwardsCount: stepValues?.form8Student13,
          curricularAndSportsAwardsCount: stepValues?.form8Student14,
          communalHarmonyAwardsCount: stepValues?.form8Student14b,
          supportingDocuments: stepValues?.form8Student15Doc,
        },
        // learningExperienceSurvey: {
        //   id: "8.5",
        //   supportingDocuments: stepValues?.form8Student16Doc,
        // },
      };
      submitStudentOutcomesForm8(form8Payload);
    } else if (collegeAFCCurrentStep == 9) {
      // Research & Innovation Outcomes Form
      const form9Payload = {
        externalResearchGrants: {
          id: "9.1",
          projectsCount: stepValues?.form9External1[0],
          multiDisciplinaryResearchProjects: stepValues?.form9External2[0],
          supportingDocuments: stepValues?.form9External2Doc,
        },
        researchPublications: {
          id: "9.2",
          journalAndProceedingsCount: stepValues?.form9External3,
          bookAndChapterCount: stepValues?.form9External4,
          publicationsCount: stepValues?.form9External5,
          supportingDocuments: stepValues?.form9External5Doc,
        },
      };
      submitResearchInnovationOutcomesForm9(form9Payload);
    } else if (collegeAFCCurrentStep == 10) {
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
              stepValues?.form10Field13?.map((item) => item.optionId) || [],
            supportingDocuments:
              stepValues?.form10Field13?.map((item) => item.documents) || [],
          },
          livelihoodOppurtunities: {
            id: "10.1.4",
            selectedLivelihoodOptions:
              stepValues?.form10Field14?.map((item) => item.optionId) || [],
            otherLivelihoodDetails: stepValues?.form10otherSpecify1,
            supportingDocuments:
              stepValues?.form10Field14?.map((item) => item.documents) || [],
          },
          economicBenefits: {
            id: "10.1.5",
            selectedBenefits:
              stepValues?.form10Field15?.map((item) => item.optionId) || [],
            otherEconomicBenefitsDetails: stepValues?.form10otherSpecify2,
            supportingDocuments:
              stepValues?.form10Field15?.map((item) => item.documents) || [],
          },
          supportingDocuments: stepValues?.form10Field10Doc,
        },
        waterAndWasteManagement: {
          id: "10.2",
          otherDetails: stepValues?.form10Field11Other,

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
          selectedMonitoringIds: stepValues?.form10Field16?.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form10Field16?.map(
            (item) => item?.documents
          ),
          replicatedGreenModels: {
            id: "10.4.2",
            noOfReplications: Number(stepValues?.form10Field17) || 0,
            supportingDocuments: stepValues?.form10Field17Doc,
          },
        },
      };
      submitSustainabilityOutcomesForm10(form10Payload);
    }
    setSubmitting(false);
  };

  return (
    <Box>
      <Formik
        initialValues={{
          ...intialvalue,
          ...data["extendedProfile"],
          ...data["a"],
          ...data["b"],
          ...data["c"],
        }}
        validationSchema={stepSchemas[collegeAFCCurrentStep]}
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
                        expanded={collegeAFCCurrentStep == globalIndex}
                        onChange={() =>
                          dispatch(
                            setCollegeAFCStep(
                              collegeAFCCurrentStep == globalIndex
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
                                {"Answered"}: {item?.total} / {item.questions}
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

export default CommunityEngagementAFC;
