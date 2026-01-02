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
import useNotifier from "@/components/NotifierProvider/useNotifier";
import {
  submitCurriculum,
  submitExtendedCurricularEngagements,
  submitFacultyResources,
  submitFinancialResourcesManagement,
  submitGovernanceAdministration,
  submitInfrastructure,
  submitLearningTeaching,
  submitResearchInnovationOutcomes,
  submitStudentOutcomes,
  submitSustainabilityOutcomes,
  submitUniquenessImpact,
} from "@/container/IsarPages/ISARAPIServices";
import NaaCLoader from "@/components/NaaCLoader";
import { stepSchemas } from "./ValidationsHSAFC";
import { useAuth } from "@/context/AuthContext";
import { setCollegeAFCStep } from "@/store/isarAFCSlice";
import { API_VARIANT_TYPE } from "@/utils/constant";
import routes from "@/utils/routes";
import { intialValuesHsc } from "./intialValuesHsc";
// Section A Forms
const CurriculumHSAFC = lazy(() => import("./CurriculumHSAFC"));
const FacultyResourcesHSAFC = lazy(() => import("./FacultyResourcesHSAFC"));
const InfrastructureHSAFC = lazy(() => import("./InfrastructureHSAFC"));
const FinancialResourcesHSAFC = lazy(() => import("./FinancialResourcesHSAFC"));
// Section B Forms
const LearningAndTeachingHSAFC = lazy(() =>
  import("./LearningAndTeachingHSAFC")
);
const ExtendedCurricularHSAFC = lazy(() => import("./ExtendedCurricularHSAFC"));
const GovernanceAndAdministrationHSAFC = lazy(() =>
  import("./GovernanceAndAdministrationHSAFC")
);
// Section C Forms
const StudentOutcomesHSAFC = lazy(() => import("./StudentOutcomesHSAFC"));
const ResearchAndInnovationHSAFC = lazy(() =>
  import("./ResearchAndInnovationHSAFC")
);
const SustainabilityOutcomesHSAFC = lazy(() =>
  import("./SustainabilityOutcomesHSAFC")
);
// Section D Form
const UniquenessImpactHSAFC = lazy(() => import("./UniquenessImpactHSAFC"));

const QAFHSAFC = () => {
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;
  const { notify } = useNotifier();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const { collegeAFCCurrentStep } = useSelector((s) => s.isarafcform);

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

  const sectionRefs = useRef({});

  // Group sections under headings
  const sectionGroups = [
    {
      header: "A. Input Attribute",
      sections: [
        {
          key: "curriculum",
          title: "1. Curriculum",
          questions: 3,
          form: CurriculumHSAFC,
          total: curriculumFormCount,
          setCount: setCurriculumFormCount,
        },
        {
          key: "faculty",
          title: "2. Faculty Resources",
          questions: 3,
          form: FacultyResourcesHSAFC,
          total: facultyFormCount,
          setCount: setFacultyFormCount,
        },
        {
          key: "infrastructure",
          title: "3. Infrastructure",
          questions: 4,
          form: InfrastructureHSAFC,
          total: infrastructureFormCount,
          setCount: setInfrastructureFormCount,
        },
        {
          key: "financial",
          title: "4. Financial Resources & Management",
          questions: 1,
          form: FinancialResourcesHSAFC,
          total: financialFormCount,
          setCount: setFinancialFormCount,
        },
      ],
    },
    {
      header: "B. Process Attribute",
      sections: [
        {
          key: "learningTeaching",
          title: "5. Learning & Teaching",
          questions: 4,
          form: LearningAndTeachingHSAFC,
          total: learningTeachingFormCount,
          setCount: setLearningTeachingFormCount,
        },
        {
          key: "Extended",
          title: "6. Extended Curricular Engagements",
          questions: 6,
          form: ExtendedCurricularHSAFC,
          total: extendedFormCount,
          setCount: setExtendedFormCount,
        },
        {
          key: "Governance",
          title: "7. Governance & Administration",
          questions: 7,
          form: GovernanceAndAdministrationHSAFC,
          total: governanceFormCount,
          setCount: setGovernanceFormCount,
        },
      ],
    },
    {
      header: "C. Outcome Attribute",
      sections: [
        {
          key: "studentOutcomes",
          title: "8. Student Outcomes",
          questions: 5,
          form: StudentOutcomesHSAFC,
          total: studentOutcomesFormCount,
          setCount: setStudentOutcomesFormCount,
        },
        {
          key: "researchInnovation",
          title: "9. Research & Innovation Outcomes",
          questions: 2,
          form: ResearchAndInnovationHSAFC,
          total: researchInnovationFormCount,
          setCount: setResearchInnovationFormCount,
        },
        {
          key: "Sustainability",
          title: "10. Sustainability Outcomes including Green Initiatives",
          questions: 4,
          form: SustainabilityOutcomesHSAFC,
          total: sustainabilityFormCount,
          setCount: setSustainabilityFormCount,
        },
      ],
    },
    {
      header: "D. Extended Attribute",
      sections: [
        {
          key: "uniqueness",
          title: "11. Uniqueness-Impact/Situatedness",
          questions: 1,
          form: UniquenessImpactHSAFC,
          total: uniquenessFormCount,
          setCount: setUniquenessFormCount,
        },
      ],
    },
  ];

  useEffect(() => {
    // Find which sectionKey corresponds to collegeAFCCurrentStep
    let count = 0;
    outer: for (const group of sectionGroups) {
      for (const section of group.sections) {
        if (count === collegeAFCCurrentStep) {
          const node = sectionRefs.current[section.key];
          if (node) {
            node.scrollIntoView({ behavior: "smooth", block: "start" });
          }
          break outer;
        }
        count++;
      }
    }
  }, [collegeAFCCurrentStep]);

  const submitCurriculumForm1 = async (payload) => {
    setLoading(true);
    try {
      const res = await submitCurriculum(
        payload,
        InstId,
        API_VARIANT_TYPE?.HS_COLLEGE
      );
      if (res) {
        setCurriculumFormCount(3);
        dispatch(setCollegeAFCStep(null));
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

  const submitFacultyResourcesForm2 = async (payload) => {
    setLoading(true);
    try {
      const res = await submitFacultyResources(
        payload,
        InstId,
        API_VARIANT_TYPE?.HS_COLLEGE
      );
      if (res) {
        setFacultyFormCount(3);
        dispatch(setCollegeAFCStep(null));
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
        API_VARIANT_TYPE?.HS_COLLEGE
      );
      if (res) {
        setInfrastructureFormCount(4);
        dispatch(setCollegeAFCStep(null));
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
        API_VARIANT_TYPE?.HS_COLLEGE
      );
      if (res) {
        setFinancialFormCount(1);
        dispatch(setCollegeAFCStep(null));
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
        API_VARIANT_TYPE?.HS_COLLEGE
      );
      if (res) {
        setLearningTeachingFormCount(4);
        dispatch(setCollegeAFCStep(null));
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
        API_VARIANT_TYPE?.HS_COLLEGE
      );
      if (res) {
        setExtendedFormCount(6);
        dispatch(setCollegeAFCStep(null));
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
        API_VARIANT_TYPE?.HS_COLLEGE
      );
      if (res) {
        setGovernanceFormCount(7);
        dispatch(setCollegeAFCStep(null));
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
    }
  };

  const submitStudentOutcomesForm8 = async (payload) => {
    setLoading(true);
    try {
      const res = await submitStudentOutcomes(
        payload,
        InstId,
        API_VARIANT_TYPE?.HS_COLLEGE
      );
      if (res) {
        setStudentOutcomesFormCount(5);
        dispatch(setCollegeAFCStep(null));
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
        API_VARIANT_TYPE?.HS_COLLEGE
      );
      if (res) {
        setResearchInnovationFormCount(2);
        dispatch(setCollegeAFCStep(null));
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
        API_VARIANT_TYPE?.HS_COLLEGE
      );
      if (res) {
        setSustainabilityFormCount(4);
        dispatch(setCollegeAFCStep(null));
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

  const submitUniquenessImpactForm11 = async (payload) => {
    setLoading(true);
    try {
      const res = await submitUniquenessImpact(
        payload,
        InstId,
        API_VARIANT_TYPE?.HS_COLLEGE
      );
      if (res) {
        setUniquenessFormCount(1);
        dispatch(setCollegeAFCStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        router.push(routes?.ISAR_STUDENT_DETAILS);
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
      // Curriculum Form
      const form1PayLoad = {
        academicEnrichment: {
          id: "1.1",
          nonCreditCoursesCount: stepValues?.form1CurriculumAcademic,
          supportingDocuments: stepValues?.form1CurriculumAcademicDoc,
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
    } else if (collegeAFCCurrentStep == 1) {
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
        facultyRepresentationDto: {
          id: "2.2.3.1",
          facultyInRegulatoryBodiesCount:
            stepValues?.form2facultyInRegulatoryBodiesCount,
          supportingDocuments: stepValues?.form2facultyInRegulatoryBodiesDoc,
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
      };
      submitFacultyResourcesForm2(form2PayLoad);
    } else if (collegeAFCCurrentStep == 2) {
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
          expenditureYearWise: stepValues?.form3Infrastructure4,
          expenditureOnBooks: stepValues?.form3Infrastructure5[0],
          totalExpenditureExcludingSalary: stepValues?.form3Infrastructure5[1],
          clinicalMaterials: {
            opdAttendance: stepValues?.form3InfrastructuresCM2[0],
            casualtyAttendance: stepValues?.form3InfrastructuresCM2[1],
            admissions: stepValues?.form3InfrastructuresCM2[2],
            discharges: stepValues?.form3InfrastructuresCM2[3],
            bedOccupancy: stepValues?.form3InfrastructuresCM2[4],
            medicoLegalCases: stepValues?.form3InfrastructuresCM2[5],
            births: stepValues?.form3InfrastructuresCM2[6],
            deaths: stepValues?.form3InfrastructuresCM2[7],
            operativeWork: stepValues?.form3InfrastructuresCM2[8],

            majorSurgicalOperations: stepValues?.form3InfrastructuresCM2[9],
            minorSurgicalOperations: stepValues?.form3InfrastructuresCM2[10],
            normalDeliveries: stepValues?.form3InfrastructuresCM2[11],
            caesarianSections: stepValues?.form3InfrastructuresCM2[12],
            radiologicalInvestigations: {
              xray: stepValues?.form3InfrastructuresCM3[0],
              ultrasonography: stepValues?.form3InfrastructuresCM3[1],
              contrastXrays: stepValues?.form3InfrastructuresCM3[2],
              ctScans: stepValues?.form3InfrastructuresCM3[3],
              mri: stepValues?.form3InfrastructuresCM3[4],
              angiography: stepValues?.form3InfrastructuresCM3[5],
            },
            laboratoryInvestigations: {
              biochemistry: stepValues?.form3InfrastructuresCM4[0],
              microbiology: stepValues?.form3InfrastructuresCM4[1],
              serology: stepValues?.form3InfrastructuresCM4[2],
              virology: stepValues?.form3InfrastructuresCM4[3],
              hematology: stepValues?.form3InfrastructuresCM4[4],
              clinicalPathology: stepValues?.form3InfrastructuresCM4[5],
              histopathology: stepValues?.form3InfrastructuresCM4[6],
              immunohistoChemistry: stepValues?.form3InfrastructuresCM4[7],
              cytopathology: stepValues?.form3InfrastructuresCM4[8],
            },
          },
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

          hasTelemedicineFacility: Boolean(stepValues?.form3WifiAvailable),
        },
      };
      submitInfrastructureForm3(form3PayLoad);
    } else if (collegeAFCCurrentStep == 3) {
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
        },
      };
      submitFinancialResourcesForm4(form4PayLoad);
    } else if (collegeAFCCurrentStep == 4) {
      // Learning & Teaching Form
      const form5PayLoad = {
        pedagogicalApproaches: {
          id: "5.1",
          basicStrategies: {
            id: "5.1.2.2",
            selectedStrategyIds: stepValues?.form5Strategy.map(
              (item) => item.optionId
            ),
            otherStrategyDetails: stepValues?.form5OtherStrategyDetails,
            supportingDocuments: stepValues?.form5Strategy.map(
              (item) => item.documents
            ),
          },
          advancedStrategies: {
            id: "5.1.2.1",
            interDisciplinaryCourseCount:
              stepValues?.form5AdvancedStrategiesCount,

            selectedStrategyIds: stepValues?.form5AdvancedStrategies.map(
              (item) => item.optionId
            ),

            supportingDocuments: stepValues?.form5AdvancedStrategies.map(
              (item) => item.documents
            ),
          },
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
        learningDiversitySupport: {
          id: "5.4",
          selectedSupportIds: stepValues?.form5LearningDiversitySupport?.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form5LearningDiversitySupport?.map(
            (item) => item?.documents
          ),
        },

        holisticAndExperientialLearning: {
          id: "5.3",
          holisticApproach: {
            id: "5.3.1",
            selectedActivityIds: stepValues?.form5HolisticApproach?.map(
              (item) => item?.optionId
            ),
            supportingDocuments: stepValues?.form5HolisticApproach?.map(
              (item) => item?.documents
            ),
          },
          internshipData: {
            id: "5.3.2",
            numberOfStudents: stepValues?.form5InternshipDataYearsCount[0],
            supportingDocuments: stepValues?.form5InternshipSupportingDocument,
          },
        },
      };
      submitLearningTeachingForm5(form5PayLoad);
    } else if (collegeAFCCurrentStep == 5) {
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
    } else if (collegeAFCCurrentStep == 6) {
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
        hospitalQualityAssurance: {
          accreditations: {
            id: "7.4.1",
            accreditationCount: stepValues?.form7Field41,
            supportingDocuments: stepValues?.form7Field41Doc,
          },
          infectionControlPractices: {
            id: "7.4.2",
            selectedPractices: stepValues?.form7Field42.map(
              (item) => item?.optionId
            ),
            supportingDocuments: stepValues?.form7Field42.map(
              (item) => item?.documents
            ),
          },
          hqacMonitoringActivities: {
            id: "7.4.3",
            selectedPractices: stepValues?.form7Field43.map(
              (item) => item?.optionId
            ),
            supportingDocuments: stepValues?.form7Field43.map(
              (item) => item?.documents
            ),
          },
        },
        employeeWelfare: {
          id: "7.5",
          selectedWelfareIds: stepValues?.form7Field5.map(
            (item) => item?.optionId
          ),
          otherWelfareDetails: stepValues?.form7Field5OtherDetails,
          supportingDocuments: stepValues?.form7Field5.map(
            (item) => item?.documents
          ),
        },
        effortsForEmployability: {
          id: "7.6",
          selectedEmployabilityIds: stepValues?.form7Field6.map(
            (item) => item?.optionId
          ),
          otherEmployabilityDetails: stepValues?.form7Field6OtherDetails,
          supportingDocuments: stepValues?.form7Field6.map(
            (item) => item?.documents
          ),
        },
        grievanceHandling: {
          id: "7.7",
          selectedRedressalCellIds: stepValues?.form7Field7.map(
            (item) => item?.optionId
          ),
          otherCellDetails: stepValues?.form7Field7OtherDetails,
          supportingDocuments: stepValues?.form7Field7.map(
            (item) => item?.documents
          ),
        },
        egovernance: {
          id: "7.8",
          selectedEgovIds: stepValues?.form7Field8.map(
            (item) => item?.optionId
          ),
          otherEgovDetails: stepValues?.form7Field8OtherDetails,
          supportingDocuments: stepValues?.form7Field8.map(
            (item) => item?.documents
          ),
        },
      };
      submitGovernanceAndAdministrationForm7(form7Payload);
    } else if (collegeAFCCurrentStep == 7) {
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
          supportingDocuments: stepValues?.form8Student12Doc,
        },
        awardsAndRecognitions: {
          id: "8.4",
          academicAwardsCount: stepValues?.form8Student13,
          curricularAndSportsAwardsCount: stepValues?.form8Student14,
          supportingDocuments: stepValues?.form8Student15Doc,
        },
      };
      submitStudentOutcomesForm8(form8Payload);
    } else if (collegeAFCCurrentStep == 8) {
      // Research & Innovation Outcomes Form
      const form9Payload = {
        externalResearchGrants: {
          id: "9.1",
          projectsCount: stepValues?.form9External1[0],
          supportingDocuments: stepValues?.form9External2Doc,
        },
        researchPublications: {
          id: "9.2",
          journalAndProceedingsCount: stepValues?.form9External3,
          bookAndChapterCount: stepValues?.form9External4,
          supportingDocuments: stepValues?.form9External5Doc,
        },
      };
      submitResearchInnovationOutcomesForm9(form9Payload);
    } else if (collegeAFCCurrentStep == 9) {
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
          selectedMeasureIds: stepValues?.form10Field12?.map(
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
        },
      };
      submitSustainabilityOutcomesForm10(form10Payload);
    } else if (collegeAFCCurrentStep == 10) {
      // Uniqueness & Impact Form
      const isInstitutional =
        stepValues?.form11AttributeType === "institutional";
      const prefix = isInstitutional ? "form11IU" : "form11S";
      const form11Payload = {
        id: "11.1",
        reportAttributeType: stepValues?.form11AttributeType || "",
        entryA: {
          attributeType: stepValues?.form11AttributeType || "",
          title: stepValues?.[`${prefix}PartA1`] || "",
          briefNote: stepValues?.[`${prefix}PartA2`] || "",
          contextOrLimitations: stepValues?.[`${prefix}PartA3`] || "",
          conceptualization: stepValues?.[`${prefix}PartA4`] || "",
          implementationPeriodFrom: stepValues?.[`${prefix}PartA5`] || "",
          implementationPeriodTo: stepValues?.[`${prefix}PartA6`] || "",
          supportingDocuments: stepValues?.[`${prefix}PartASD`] || [],
        },
        entryB: {
          stakeholderOrSituatedness: stepValues?.[`${prefix}PartB1`] || "",
          areasToImproveOrStakeholders: stepValues?.[`${prefix}PartB2`] || "",
          stepsTaken: stepValues?.[`${prefix}PartB3`] || "",
          resources: stepValues?.[`${prefix}PartB4`] || "",
          communication: stepValues?.[`${prefix}PartB5`] || "",
          collaboration: stepValues?.[`${prefix}PartB6`] || "",
          challenges: stepValues?.[`${prefix}PartB7`] || "",
          supportingDocuments: stepValues?.[`${prefix}PartBSD`] || [],
        },
        entryC: {
          successStoriesOrImprovements: stepValues?.[`${prefix}PartC1`] || "",
          plan: stepValues?.[`${prefix}PartC2`] || "",
          impactOrInterventions: stepValues?.[`${prefix}PartC3`] || "",
          commentOrConcerns: stepValues?.[`${prefix}PartC4`] || "",
          details: stepValues?.[`${prefix}PartC5`] || "",
          supportingDocuments: stepValues?.[`${prefix}PartCSD`] || [],
        },
      };
      submitUniquenessImpactForm11(form11Payload);
    }
    setSubmitting(false);
  };

  return (
    <Box>
      {loading && <NaaCLoader />}
      <Typography variant="h6" gutterBottom>
        {"Attributes of Quality (AoQ)"}
      </Typography>
      <Formik
        initialValues={{
          ...intialValuesHsc,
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
                      ref={(el) => (sectionRefs.current[item.key] = el)}
                    >
                      <Accordion
                        expanded={collegeAFCCurrentStep === globalIndex}
                        onChange={() =>
                          dispatch(
                            setCollegeAFCStep(
                              collegeAFCCurrentStep === globalIndex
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
                            fallback={
                              <Typography variant="body1" gutterBottom>
                                {"Loading form"}
                              </Typography>
                            }
                          >
                            <FormComponent setCountValue={item?.setCount} />
                          </Suspense>
                          <Box mt={2} display="flex" justifyContent="flex-end">
                            {globalIndex > 0 && (
                              <Button
                                variant="outlined"
                                onClick={() =>
                                  dispatch(setCollegeAFCStep(globalIndex - 1))
                                }
                                sx={{ mr: 1 }}
                              >
                                {"Back"}
                              </Button>
                            )}
                            <Button
                              variant="contained"
                              disabled={isSubmitting}
                              onClick={submitForm}
                            >
                              {"Save & Next"}
                            </Button>
                          </Box>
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
    </Box>
  );
};

export default QAFHSAFC;
