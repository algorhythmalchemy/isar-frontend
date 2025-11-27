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
import { useTranslation } from "react-i18next";

import NaaCLoader from "@/components/NaaCLoader";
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
import { stepSchemas } from "./ValidationHSU";

import { useAuth } from "@/context/AuthContext";

import { setHSUniversityStep } from "@/store/ISARSlices/University/healthScience";

import { API_VARIANT_TYPE } from "@/utils/constant";
import routes from "@/utils/routes";

// Section A Forms
const CurriculumHSU = lazy(() => import("./CurriculumHSU"));
const FacultyResourcesHSU = lazy(() => import("./FacultyResourcesHSU"));
const InfrastructureHSU = lazy(() => import("./InfrastructureHSU"));
const FinancialResourcesHSU = lazy(() => import("./FinancialResourcesHSU"));
// Section B Forms
const LearningTeachingHSU = lazy(() => import("./LearningAndTeachingHSU"));
const ExtendedCurricularHSU = lazy(() => import("./ExtendedCurricularHSU"));
const GovernanceAndAdministrationHSU = lazy(() =>
  import("./GovernanceAndAdministrationHSU")
);
// Section C Forms
const StudentOutcomesHSU = lazy(() => import("./StudentOutcomesHSU"));
const ResearchAndInnovationHSU = lazy(() =>
  import("./ResearchAndInnovationHSU")
);
const SustainabilityOutcomesHSU = lazy(() =>
  import("./SustainabilityOutcomesHSU")
);
// Section D Form
const UniquenessImpactHSU = lazy(() => import("./UniquenessImpactHSU"));

const QAFHSU = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;
  const { notify } = useNotifier();
  const router = useRouter();

  const { HSUniversityCurrentStep, valuesA } = useSelector(
    (s) => s.hs_university
  );

  const [loading, setLoading] = useState(false);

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
      header: t("A. Input Attribute"),
      sections: [
        {
          key: "curriculum",
          title: t("1. Curriculum"),
          questions: 8,
          form: CurriculumHSU,
          total: curriculumFormCount,
          setCount: setCurriculumFormCount,
          statusKey: "curriculum",
        },
        {
          key: "faculty",
          title: t("2. Faculty Resources"),
          questions: 3,
          form: FacultyResourcesHSU,
          total: facultyFormCount,
          setCount: setFacultyFormCount,
          statusKey: "faculty_resources",
        },
        {
          key: "infrastructure",
          title: t("3. Infrastructure"),
          questions: 6,
          form: InfrastructureHSU,
          total: infrastructureFormCount,
          setCount: setInfrastructureFormCount,
          statusKey: "infrastructure",
        },
        {
          key: "financial",
          title: t("4. Financial Resources & Management"),
          questions: 3,
          form: FinancialResourcesHSU,
          total: financialFormCount,
          setCount: setFinancialFormCount,
          statusKey: "financial_resources",
        },
      ],
    },
    {
      header: t("B. Process Attribute"),
      sections: [
        {
          key: "learningTeaching",
          title: t("5. Learning & Teaching"),
          questions: 7,
          form: LearningTeachingHSU,
          total: learningTeachingFormCount,
          setCount: setLearningTeachingFormCount,
          statusKey: "learning_teaching",
        },
        {
          key: "extended",
          title: t("6. Extended Curricular Engagements"),
          questions: 6,
          form: ExtendedCurricularHSU,
          total: extendedFormCount,
          setCount: setExtendedFormCount,
          statusKey: "extended_curricular",
        },
        {
          key: "governance",
          title: t("7. Governance & Administration"),
          questions: 11,
          form: GovernanceAndAdministrationHSU,
          total: governanceFormCount,
          setCount: setGovernanceFormCount,
          statusKey: "governance_administration",
        },
      ],
    },
    {
      header: t("C. Outcome Attribute"),
      sections: [
        {
          key: "studentOutcomes",
          title: t("8. Student Outcomes"),
          questions: 3,
          form: StudentOutcomesHSU,
          total: studentOutcomesFormCount,
          setCount: setStudentOutcomesFormCount,
          statusKey: "student_outcomes",
        },
        {
          key: "researchInnovation",
          title: t("9. Research & Innovation Outcomes"),
          questions: 6,
          form: ResearchAndInnovationHSU,
          total: researchInnovationFormCount,
          setCount: setResearchInnovationFormCount,
          statusKey: "research_innovation",
        },
        {
          key: "sustainability",
          title: t("10. Sustainability Outcomes including Green Initiatives"),
          questions: 4,
          form: SustainabilityOutcomesHSU,
          total: sustainabilityFormCount,
          setCount: setSustainabilityFormCount,
          statusKey: "sustainability_outcomes",
        },
      ],
    },
    {
      header: t("D. Extended Attribute"),
      sections: [
        {
          key: "uniqueness",
          title: t("11. Uniqueness‑Impact/Situatedness"),
          questions: 1,
          form: UniquenessImpactHSU,
          total: uniquenessFormCount,
          setCount: setUniquenessFormCount,
          statusKey: "uniqueness",
        },
      ],
    },
  ];

  useEffect(() => {
    // Find which sectionKey corresponds to HSUniversityCurrentStep
    let count = 0;
    outer: for (const group of sectionGroups) {
      for (const section of group.sections) {
        if (count === HSUniversityCurrentStep) {
          const node = sectionRefs.current[section.key];
          if (node) {
            node.scrollIntoView({ behavior: "smooth", block: "start" });
          }
          break outer;
        }
        count++;
      }
    }
  }, [HSUniversityCurrentStep]);

  const [checkQAFStatus, setCheckQAFStatus] = useState({
    curriculum: false,
    faculty_resources: false,
    infrastructure: false,
    financial_resources: false,
    learning_teaching: false,
    extended_curricular: false,
    governance_administration: false,
    student_outcomes: false,
    research_innovation: false,
    sustainability_outcomes: false,
    uniqueness: false,
  });

  // console.log("checkQAFStatus--> ", checkQAFStatus);

  const handleFormLoadComplete = (statusKey) => {
    setCheckQAFStatus((prev) => ({ ...prev, [statusKey]: true }));
  };

  const submitCurriculumForm1 = async (payload) => {
    try {
      const res = await submitCurriculum(
        payload,
        InstId,
        API_VARIANT_TYPE?.HS_UNIVERSITY
      );
      if (res) {
        setCurriculumFormCount(8);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({ ...prev, curriculum: true }));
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
        API_VARIANT_TYPE?.HS_UNIVERSITY
      );
      if (res) {
        setFacultyFormCount(3);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({ ...prev, faculty_resources: true }));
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

  const submitInfrastructureForm3 = async (payload) => {
    setLoading(true);
    try {
      const res = await submitInfrastructure(
        payload,
        InstId,
        API_VARIANT_TYPE?.HS_UNIVERSITY
      );
      if (res) {
        setInfrastructureFormCount(6);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({ ...prev, infrastructure: true }));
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

  const submitFinancialResourcesForm4 = async (payload) => {
    setLoading(true);
    try {
      const res = await submitFinancialResourcesManagement(
        payload,
        InstId,
        API_VARIANT_TYPE?.HS_UNIVERSITY
      );
      if (res) {
        setFinancialFormCount(3);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({ ...prev, financial_resources: true }));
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

  const submitLearningTeachingForm5 = async (payload) => {
    setLoading(true);
    try {
      const res = await submitLearningTeaching(
        payload,
        InstId,
        API_VARIANT_TYPE?.HS_UNIVERSITY
      );
      if (res) {
        setLearningTeachingFormCount(7);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({ ...prev, learning_teaching: true }));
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

  const submitExtendedCurricularForm6 = async (payload) => {
    setLoading(true);
    try {
      const res = await submitExtendedCurricularEngagements(
        payload,
        InstId,
        API_VARIANT_TYPE?.HS_UNIVERSITY
      );
      if (res) {
        setExtendedFormCount(6);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({ ...prev, extended_curricular: true }));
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

  const submitGovernanceAndAdministrationForm7 = async (payload) => {
    setLoading(true);
    try {
      const res = await submitGovernanceAdministration(
        payload,
        InstId,
        API_VARIANT_TYPE?.HS_UNIVERSITY
      );
      if (res) {
        setGovernanceFormCount(11);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({
          ...prev,
          governance_administration: true,
        }));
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

  const submitStudentOutcomesForm8 = async (payload) => {
    setLoading(true);
    try {
      const res = await submitStudentOutcomes(
        payload,
        InstId,
        API_VARIANT_TYPE?.HS_UNIVERSITY
      );
      if (res) {
        setStudentOutcomesFormCount(3);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({ ...prev, student_outcomes: true }));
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

  const submitResearchInnovationOutcomesForm9 = async (payload) => {
    setLoading(true);
    try {
      const res = await submitResearchInnovationOutcomes(
        payload,
        InstId,
        API_VARIANT_TYPE?.HS_UNIVERSITY
      );
      if (res) {
        setResearchInnovationFormCount(6);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({ ...prev, research_innovation: true }));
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

  const submitSustainabilityOutcomesForm10 = async (payload) => {
    setLoading(true);
    try {
      const res = await submitSustainabilityOutcomes(
        payload,
        InstId,
        API_VARIANT_TYPE?.HS_UNIVERSITY
      );
      if (res) {
        setSustainabilityFormCount(4);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({
          ...prev,
          sustainability_outcomes: true,
        }));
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

  const submitUniquenessImpactForm11 = async (payload) => {
    setLoading(true);
    try {
      const res = await submitUniquenessImpact(
        payload,
        InstId,
        API_VARIANT_TYPE?.HS_UNIVERSITY
      );
      if (res) {
        setUniquenessFormCount(1);
        dispatch(setHSUniversityStep(null));
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setCheckQAFStatus((prev) => ({ ...prev, uniqueness: true }));
        router.push(routes?.ISAR_HS_UNIVERSITY_STUDENT_DETAILS);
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

  const handleNext = (stepValues, { setSubmitting }) => {
    if (HSUniversityCurrentStep == 0) {
      // Curriculum Form
      const form1PayLoad = {
        outcomeBasedCurriculum: {
          id: "1.1",
          supportingDocuments:
            stepValues?.form1Curriculum1 === "true"
              ? [stepValues?.form1Curriculum1Doc]
              : null,
          isObeAligned: stepValues?.form1Curriculum1,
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
        skillOrientedPracticalAndIndustryFocus: {
          id: "1.4",
          // skillBasedCoursesCount: stepValues?.form1Curriculum42,
          // programsWithProjectsCount: stepValues?.form1Curriculum44,
          // totalProgramsCount: stepValues?.form1Curriculum45,
          // supportingDocuments: stepValues?.form1Curriculum4Doc,
          frameworkDocuments: [
            {
              optionId: stepValues?.form1Curriculum4?.map((item) =>
                item?.optionId.toString()
              ),
              documents: stepValues?.form1Curriculum4?.map(
                (item) => item?.documents
              ),
            },
          ],
        },
        // skillOrientation: {
        //   id: "1.5",
        //   frameworkDocuments: [
        //     {
        //       optionId: [stepValues?.form1Curriculum5?.optionId?.toString()],
        //       documents: [stepValues?.form1Curriculum5?.documents],
        //     },
        //   ],
        // },
        indianKnowledgeSystem: {
          id: "1.5",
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
          id: "1.6",
          onlineCoursesCount: stepValues?.form1Curriculum71,
          supportingDocuments: stepValues?.form1Curriculum7Doc,
        },
        inclusionofCrossCuttingIssues: {
          id: "1.7",
          supportingDocuments: [
            {
              optionId: stepValues?.form1Curriculum17?.map((item) =>
                item?.optionId.toString()
              ),
              documents: stepValues?.form1Curriculum17?.map(
                (item) => item?.documents
              ),
            },
          ],
        },
        curricularEnrichment: {
          id: "1.8",
          // revisedCoursesCount: stepValues?.form1Curriculum81,
          // supportingDocuments: stepValues?.form1Curriculum84,
          supportingDocuments: [
            {
              optionId: stepValues?.form1Curriculum8?.map((item) =>
                item?.optionId.toString()
              ),
              documents: stepValues?.form1Curriculum8?.map(
                (item) => item?.documents
              ),
            },
          ],
        },
      };
      submitCurriculumForm1(form1PayLoad);
    } else if (HSUniversityCurrentStep == 1) {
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
        facultyQualityIndustryExperienceDto: {
          id: "2.2.3.1",
          totalFacultyIndustryExperience: Number(stepValues?.form2Faculty7),
          supportingDocuments: stepValues?.form2Faculty8Doc,
        },
        facultyDevelopmentDto: {
          id: "2.3.1",
          teachersInDevelopmentProgramsCount: Number(stepValues?.form2Faculty9),
          supportingDocuments: stepValues?.form2Faculty10Doc,
        },
        facultyDevelopmentTrainingDto: {
          id: "2.3.2",
          facultySponsoredForTrainingCount: Number(stepValues?.form2Faculty12),
          supportingDocuments: stepValues?.form2Faculty13Doc,
        },
      };
      submitFacultyResourcesForm2(form2PayLoad);
    } else if (HSUniversityCurrentStep == 2) {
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
          expenditureOnBooks: stepValues?.form3Infrastructure22[0],
          totalExpenditureExcludingSalary: stepValues?.form3Infrastructure21[0],
          supportingDocuments: stepValues?.form3Infrastructure2Doc,
          clinicalMaterials: {
            outpatients: stepValues?.form3InfrastructuresCM2,
            opdAttendance: stepValues?.form3InfrastructuresCM3[0],
            casualtyAttendance: stepValues?.form3InfrastructuresCM3[1],
            admissions: stepValues?.form3InfrastructuresCM3[2],
            discharges: stepValues?.form3InfrastructuresCM3[3],
            bedOccupancy: stepValues?.form3InfrastructuresCM3[4],
            medicoLegalCases: stepValues?.form3InfrastructuresCM3[5],
            births: stepValues?.form3InfrastructuresCM3[6],
            deaths: stepValues?.form3InfrastructuresCM3[7],
            majorSurgicalOperations: stepValues?.form3InfrastructuresCM3[8],
            minorSurgicalOperations: stepValues?.form3InfrastructuresCM3[9],
            normalDeliveries: stepValues?.form3InfrastructuresCM3[10],
            caesarianSections: stepValues?.form3InfrastructuresCM3[11],
            radiologicalInvestigations: {
              xray: stepValues?.form3InfrastructuresCM4[0],
              ultrasonography: stepValues?.form3InfrastructuresCM4[1],
              contrastXrays: stepValues?.form3InfrastructuresCM4[2],
              ctScans: stepValues?.form3InfrastructuresCM4[3],
              mri: stepValues?.form3InfrastructuresCM4[4],
              angiography: stepValues?.form3InfrastructuresCM4[5],
            },
            laboratoryInvestigations: {
              biochemistry: stepValues?.form3InfrastructuresCM5[0],
              microbiology: stepValues?.form3InfrastructuresCM5[1],
              serology: stepValues?.form3InfrastructuresCM5[2],
              virology: stepValues?.form3InfrastructuresCM5[3],
              hematology: stepValues?.form3InfrastructuresCM5[4],
              clinicalPathology: stepValues?.form3InfrastructuresCM5[5],
              histopathology: stepValues?.form3InfrastructuresCM5[6],
              immunohistoChemistry: stepValues?.form3InfrastructuresCM5[7],
              cytopathology: stepValues?.form3InfrastructuresCM5[8],
            },
          },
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
          hasTelemedicineFacility: stepValues?.form3Infrastructure43,
          // telemedicineFacility: {
          //   id: "3.4.3",
          //   supportingDocuments:
          //     stepValues?.form3Infrastructure43 === "true"
          //       ? [stepValues?.form3Infrastructure43Doc]
          //       : null,
          //   hasTelemedicineFacility: stepValues?.form3Infrastructure43,
          // },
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
        innovationResources: {
          id: "3.6",
          availableResources: stepValues?.form3Infrastructures6?.map(
            (item) => item?.optionId
          ),
          otherResourcesdetails: stepValues?.form3Infrastructures6Other,
          supportingDocuments: stepValues?.form3Infrastructures6?.map(
            (item) => item?.documents
          ),
        },
      };
      submitInfrastructureForm3(form3PayLoad);
    } else if (HSUniversityCurrentStep == 3) {
      // Financial Resource & Management Form
      const form4PayLoad = {
        capitalData: {
          capitalIncome: {
            id: "4.1.1",
            data: stepValues?.form4Financial12[0],
            supportingDocuments: stepValues?.form4Financial12Doc,
          },
          capitalExpenditure: {
            id: "4.1.2",
            data: stepValues?.form4Financial14[0],
            supportingDocuments: stepValues?.form4Financial14Doc,
          },
        },
        revenueData: {
          revenueIncome: {
            id: "4.2.1",
            data: stepValues?.form4Financial22[0],
            supportingDocuments: stepValues?.form4Financial21Doc,
          },
          revenueExpenditure: {
            id: "4.2.2",
            data: stepValues?.form4Financial24[0],
            supportingDocuments: stepValues?.form4Financial22Doc,
          },
        },
        financialSustainabilityControls: {
          id: "4.3",
          selectedSustainabilityIds: stepValues?.form4Financial3.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form4Financial3.map(
            (item) => item?.documents
          ),
        },
      };
      submitFinancialResourcesForm4(form4PayLoad);
    } else if (HSUniversityCurrentStep == 4) {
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
          // effectiveUses: [
          //   {
          //     optionId: "string",
          //     details: "string",
          //   },
          // ],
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
          resultToDegreeDays: stepValues?.form5ResultToDegreeDays[0],
          supportingDocuments: stepValues?.form5Learning7Doc,
        },
      };
      submitLearningTeachingForm5(form5PayLoad);
    } else if (HSUniversityCurrentStep == 5) {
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
            state: stepValues?.form6Field8[0],
            regional: stepValues?.form6Field8[1],
            national: stepValues?.form6Field8[2],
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
                ? [stepValues?.form6Field12Doc]
                : null,
            isAdopted: stepValues?.form6Field12,
          },
          legalAidCamps: {
            legalAidCampsIds: stepValues?.form6Field13?.map(
              (item) => item?.optionId
            ),
            supportingDocuments: stepValues?.form6Field13?.map(
              (item) => item?.documents
            ),
          },
        },
      };
      submitExtendedCurricularForm6(form6PayLoad);
    } else if (HSUniversityCurrentStep == 6) {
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
          // autonomousCollegesData: {
          //   autonomousCount: stepValues?.form7Field3,
          //   totalAffiliatedCount: stepValues?.form7Field4,
          //   autonomousPercentage: 0,
          // },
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
        hospitalQualityAssurance: {
          id: "7.4",
          accreditations: {
            id: "7.4.1",
            accreditationCount: stepValues?.form7Field41,
            supportingDocuments: stepValues?.form7Field41Doc,
          },
          infectionControlPractices: {
            id: "7.4.2",
            selectedPractices: stepValues?.form7Field42?.map(
              (item) => item?.optionId
            ),
            supportingDocuments: stepValues?.form7Field42?.map(
              (item) => item?.documents
            ),
          },
          hqacMonitoringActivities: {
            id: "7.4.3",
            selectedActivities: stepValues?.form7Field43?.map(
              (item) => item?.optionId
            ),
            supportingDocuments: stepValues?.form7Field43?.map(
              (item) => item?.documents
            ),
          },
        },
        statutoryCompliance: {
          id: "7.5",
          selectedDisclosureIds: stepValues?.form7Field6.map(
            (item) => item?.optionId
          ),
          supportingDocuments: stepValues?.form7Field6.map(
            (item) => item?.documents
          ),
        },
        employeeWelfare: {
          id: "7.6",
          selectedWelfareIds: stepValues?.form7Field7.map(
            (item) => item?.optionId
          ),
          otherWelfareDetails: stepValues?.form7Field7OtherDetails,
          supportingDocuments: stepValues?.form7Field7.map(
            (item) => item?.documents
          ),
        },
        effortsForEmployability: {
          id: "7.7",
          selectedEmployabilityIds: stepValues?.form7Field8.map(
            (item) => item?.optionId
          ),
          otherEmployabilityDetails: stepValues?.form7Field8OtherDetails,
          supportingDocuments: stepValues?.form7Field8.map(
            (item) => item?.documents
          ),
        },
        grievanceHandling: {
          id: "7.8",
          selectedRedressalCellIds: stepValues?.form7Field9.map(
            (item) => item?.optionId
          ),
          otherCellDetails: stepValues?.form7Field9OtherDetails,
          supportingDocuments: stepValues?.form7Field9.map(
            (item) => item?.documents
          ),
        },
        egovernance: {
          id: "7.9",
          selectedEgovIds: stepValues?.form7Field10.map(
            (item) => item?.optionId
          ),
          otherEgovDetails: stepValues?.form7Field10OtherDetails,
          supportingDocuments: stepValues?.form7Field10.map(
            (item) => item?.documents
          ),
        },
        collaborations: {
          id: "7.10",
          collaborationItems: stepValues?.form7Field11,
        },
        facultyRetention: {
          id: "7.11",
          retentionPercentage: stepValues?.form7Field12,
        },
      };
      submitGovernanceAndAdministrationForm7(form7Payload);
    } else if (HSUniversityCurrentStep == 7) {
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
        },
        awardsAndRecognitions: {
          id: "8.3",
          academicAwardsCount: stepValues?.form8Student3,
          curricularAndSportsAwardsCount: stepValues?.form8Student31,
          supportingDocuments: stepValues?.form8Student3Doc,
        },
        // learningExperienceSurvey: {
        //   id: "8.4",
        //   supportingDocuments: stepValues?.form8Student4Doc,
        // },
      };
      submitStudentOutcomesForm8(form8Payload);
    } else if (HSUniversityCurrentStep == 8) {
      // Research & Innovation Outcomes Form
      const form9Payload = {
        externalResearchGrants: {
          id: "9.1",
          projectsCount: stepValues?.form9External12[0],
          grantsReceived: stepValues?.form9External14[0],
          supportingDocuments: stepValues?.form9External1Doc,
        },
        researchPublications: {
          id: "9.2",
          journalAndProceedingsCount: stepValues?.form9External2,
          bookAndChapterCount: stepValues?.form9External21,
          supportingDocuments: stepValues?.form9External2Doc,
        },
        researchQuality: {
          id: "9.3",
          highIndex: stepValues?.form9External3,
          citationIndex: stepValues?.form9External31,
        },
        researchFellowships: {
          id: "9.4",
          jrfSrfCount: stepValues?.form9External5,
          phdScholarsCount: stepValues?.form9External51,
          supportingDocuments: stepValues?.form9External5Doc,
        },
        intellectualProperty: {
          id: "9.5",
          iprGranted: stepValues?.form9External61[0],
          iprPublished: stepValues?.form9External61[1],
          oerContributed: stepValues?.form9External64[0],
          supportingDocuments: stepValues?.form9External6Doc,
        },
        consultancyAndTraining: {
          id: "9.6",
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
        // phdsAwarded: {
        //   id: "9.4",
        //   phdsAwardedCount: stepValues?.form9External4,
        //   recognizedGuidesCount: stepValues?.form9External41,
        //   supportingDocuments: stepValues?.form9External4Doc,
        // },
      };
      submitResearchInnovationOutcomesForm9(form9Payload);
    } else if (HSUniversityCurrentStep == 9) {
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
        },
      };
      submitSustainabilityOutcomesForm10(form10Payload);
    } else if (HSUniversityCurrentStep == 10) {
      // Uniqueness & Impact Form

      // Get all keys from the status object except the last one ('uniqueness')
      const keysToCheck = Object.keys(checkQAFStatus).slice(0, -1);

      // Check if all previous forms have been successfully submitted
      const allPreviousFormsSubmitted = keysToCheck.every(
        (key) => checkQAFStatus[key] === true
      );

      if (!allPreviousFormsSubmitted) {
        // If not all forms are submitted, show a notification and stop.
        notify({
          message:
            "Please complete and save all previous sections before submitting the form.",
          variant: "warning",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        setSubmitting(false); // Stop the form's submitting state
        return; // Exit the function
      }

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
        {t("Attributes of Quality (AoQ)")}
      </Typography>
      <Formik
        initialValues={{
          ...valuesA,
        }}
        validationSchema={stepSchemas[HSUniversityCurrentStep]}
        onSubmit={handleNext}
        enableReinitialize
      >
        {({ isSubmitting, submitForm }) => {
          {
            /* {({ isSubmitting, submitForm, errors, submitCount }) => {
          useEffect(() => {
            // `submitCount` is a number that increments each time submission is attempted.
            // We check `submitCount > 0` to ensure this only runs after the first submit attempt.
            // We then check if the `errors` object is not empty.
            if (submitCount > 0 && Object.keys(errors).length > 0) {
              console.log("--- FORM VALIDATION FAILED ---");
              console.log("Current Step:", HSUniversityCurrentStep);
              console.log("Validation Errors:", errors);
              notify({
                message: "Please fill out all required fields correctly.",
                variant: "error",
              });
            }
          }, [submitCount]); // This effect runs whenever submitCount changes */
          }
          return (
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
                        .reduce((sum, grp) => sum + grp.sections.length, 0) +
                      idx;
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
                          expanded={HSUniversityCurrentStep === globalIndex}
                          onChange={() =>
                            dispatch(
                              setHSUniversityStep(
                                HSUniversityCurrentStep === globalIndex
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
                                  {t("Answered")}: {item?.total} /{" "}
                                  {item.questions}
                                </Typography>
                              )}
                            </Box>
                          </AccordionSummary>
                          <AccordionDetails>
                            <Suspense
                              fallback={
                                <Typography variant="body1" gutterBottom>
                                  {t("Loading form")}
                                </Typography>
                              }
                            >
                              <FormComponent
                                setCountValue={item?.setCount}
                                onFormLoadComplete={() =>
                                  handleFormLoadComplete(item.statusKey)
                                }
                              />
                            </Suspense>
                            <Box
                              mt={2}
                              display="flex"
                              justifyContent="flex-end"
                            >
                              {globalIndex > 0 && (
                                <Button
                                  variant="outlined"
                                  onClick={() =>
                                    dispatch(
                                      setHSUniversityStep(globalIndex - 1)
                                    )
                                  }
                                  sx={{ mr: 1 }}
                                >
                                  {t("Back")}
                                </Button>
                              )}
                              <Button
                                variant="contained"
                                disabled={isSubmitting}
                                onClick={submitForm}
                              >
                                {t("Save & Next")}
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
          );
        }}
      </Formik>
    </Box>
  );
};

export default QAFHSU;
