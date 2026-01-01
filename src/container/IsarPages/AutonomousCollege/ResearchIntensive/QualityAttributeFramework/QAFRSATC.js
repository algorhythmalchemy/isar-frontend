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
import { stepSchemas } from "./ValidationsRSATC";

import { useAuth } from "@/context/AuthContext";
import NaaCLoader from "@/components/NaaCLoader";

import { setRSATCStep } from "@/store/ISARSlices/AutonomousCollege/researchintensive";

import { API_VARIANT_TYPE } from "@/utils/constant";
import routes from "@/utils/routes";

// Section A Forms
const CurriculumATC = lazy(() => import("./CurriculumRSATC"));
const FacultyResourcesATC = lazy(() => import("./FacultyResourcesRSATC"));
const InfrastructureATC = lazy(() => import("./InfrastructureRSATC"));
const FinancialResourcesATC = lazy(() => import("./FinancialResourcesRSATC"));
// Section B Forms
const LearningTeachingATC = lazy(() => import("./LearningAndTeachingRSATC"));
const ExtendedCurricularATC = lazy(() => import("./ExtendedCurricularRSATC"));
const GovernanceAndAdministrationATC = lazy(() =>
  import("./GovernanceAndAdministrationRSATC")
);
// Section C Forms
const StudentOutcomesATC = lazy(() => import("./StudentOutcomesRSATC"));
const ResearchAndInnovationATC = lazy(() =>
  import("./ResearchAndInnovationRSATC")
);
const SustainabilityOutcomesATC = lazy(() =>
  import("./SustainabilityOutcomesRSATC")
);
// Section D Form
const UniquenessImpactATC = lazy(() => import("./UniquenessImpactRSATC"));

const QAFRSATC = () => {
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;
  const { notify } = useNotifier();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const { RSATCCurrentStep, valuesA } = useSelector((s) => s.rs_auto_college);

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
          questions: 8,
          form: CurriculumATC,
          total: curriculumFormCount,
          setCount: setCurriculumFormCount,
        },
        {
          key: "faculty",
          title: "2. Faculty Resources",
          questions: 3,
          form: FacultyResourcesATC,
          total: facultyFormCount,
          setCount: setFacultyFormCount,
        },
        {
          key: "infrastructure",
          title: "3. Infrastructure",
          questions: 5,
          form: InfrastructureATC,
          total: infrastructureFormCount,
          setCount: setInfrastructureFormCount,
        },
        {
          key: "financial",
          title: "4. Financial Resources & Management",
          questions: 1,
          form: FinancialResourcesATC,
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
          questions: 7,
          form: LearningTeachingATC,
          total: learningTeachingFormCount,
          setCount: setLearningTeachingFormCount,
        },
        {
          key: "extended",
          title: "6. Extended Curricular Engagements",
          questions: 6,
          form: ExtendedCurricularATC,
          total: extendedFormCount,
          setCount: setExtendedFormCount,
        },
        {
          key: "governance",
          title: "7. Governance & Administration",
          questions: 8,
          form: GovernanceAndAdministrationATC,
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
          questions: 4,
          form: StudentOutcomesATC,
          total: studentOutcomesFormCount,
          setCount: setStudentOutcomesFormCount,
        },
        {
          key: "researchInnovation",
          title: "9. Research & Innovation Outcomes",
          questions: 4,
          form: ResearchAndInnovationATC,
          total: researchInnovationFormCount,
          setCount: setResearchInnovationFormCount,
        },
        {
          key: "sustainability",
          title: "10. Sustainability Outcomes",
          questions: 4,
          form: SustainabilityOutcomesATC,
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
          title: "11. Uniqueness & Impact",
          questions: 1,
          form: UniquenessImpactATC,
          total: uniquenessFormCount,
          setCount: setUniquenessFormCount,
        },
      ],
    },
  ];

  useEffect(() => {
    // Find which sectionKey corresponds to RSATCCurrentStep
    let count = 0;
    outer: for (const group of sectionGroups) {
      for (const section of group.sections) {
        if (count === RSATCCurrentStep) {
          const node = sectionRefs.current[section.key];
          if (node) {
            node.scrollIntoView({ behavior: "smooth", block: "start" });
          }
          break outer;
        }
        count++;
      }
    }
  }, [RSATCCurrentStep]);

  const submitCurriculumForm1 = async (payload) => {
    setLoading(true);

    try {
      const res = await submitCurriculum(
        payload,
        InstId,
        API_VARIANT_TYPE?.RS_AUTO_COLLEGE
      );
      if (res) {
        setCurriculumFormCount(8);
        dispatch(setRSATCStep(null));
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
        API_VARIANT_TYPE?.RS_AUTO_COLLEGE
      );
      if (res) {
        setFacultyFormCount(3);
        dispatch(setRSATCStep(null));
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
        API_VARIANT_TYPE?.RS_AUTO_COLLEGE
      );
      if (res) {
        setInfrastructureFormCount(5);
        dispatch(setRSATCStep(null));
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
        API_VARIANT_TYPE?.RS_AUTO_COLLEGE
      );
      if (res) {
        setFinancialFormCount(1);
        dispatch(setRSATCStep(null));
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
        API_VARIANT_TYPE?.RS_AUTO_COLLEGE
      );
      if (res) {
        setLearningTeachingFormCount(7);
        dispatch(setRSATCStep(null));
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
        API_VARIANT_TYPE?.RS_AUTO_COLLEGE
      );
      if (res) {
        setExtendedFormCount(6);
        dispatch(setRSATCStep(null));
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
        API_VARIANT_TYPE?.RS_AUTO_COLLEGE
      );
      if (res) {
        setGovernanceFormCount(8);
        dispatch(setRSATCStep(null));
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
        API_VARIANT_TYPE?.RS_AUTO_COLLEGE
      );
      if (res) {
        setStudentOutcomesFormCount(4);
        dispatch(setRSATCStep(null));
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
        API_VARIANT_TYPE?.RS_AUTO_COLLEGE
      );
      if (res) {
        setResearchInnovationFormCount(4);
        dispatch(setRSATCStep(null));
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
        API_VARIANT_TYPE?.RS_AUTO_COLLEGE
      );
      if (res) {
        setSustainabilityFormCount(4);
        dispatch(setRSATCStep(null));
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
        API_VARIANT_TYPE?.RS_AUTO_COLLEGE
      );
      if (res) {
        setUniquenessFormCount(1);
        dispatch(setRSATCStep(null));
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
    if (RSATCCurrentStep == 0) {
      // Curriculum Form
      const form1PayLoad = {
        outcomeBasedCurriculum: {
          id: "1.1.1",
          supportingDocuments:
            stepValues?.form1Curriculum1 == "true"
              ? stepValues?.form1Curriculum1Doc
              : [],
          isObeAligned: stepValues?.form1Curriculum1,
          researchFocus: {
            id: "1.1.2",
            isResearchFocus: stepValues?.form1Curriculum14,
            supportingDocuments:
              stepValues?.form1Curriculum14 == "true"
                ? stepValues?.form1Curriculum14Doc
                : [],
          },
        },

        stakeholderParticipation: {
          id: "1.2",
          selectedOptions: stepValues?.form1Curriculum2?.map(
            (item) => item?.optionId
          ),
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
          supportingDocuments: stepValues?.form1Curriculum84,
        },
      };
      submitCurriculumForm1(form1PayLoad);
    } else if (RSATCCurrentStep == 1) {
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
          totalFacultyIndustryExperience: Number(stepValues?.form2Faculty61),
          supportingDocuments: stepValues?.form2Faculty71Doc,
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

        facultyQualityResearchExperienceDto: {
          id: "2.3.3",
          noOfResearchExperienceTeachers: Number(stepValues?.form2Faculty22),
          supportingDocuments: stepValues?.form2Faculty23Doc,
        },
      };
      submitFacultyResourcesForm2(form2PayLoad);
    } else if (RSATCCurrentStep == 2) {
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
              } else if (index === 11) {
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
    } else if (RSATCCurrentStep == 3) {
      // Financial Resource & Management Form
      const form4PayLoad = {
        revenueData: {
          revenueIncome: {
            id: "4.1.1.1",
            data: stepValues?.form4Financial22[0],
            supportingDocuments: stepValues?.form4Financial21Doc,
          },
          revenueExpenditure: {
            id: "4.1.1.2",
            data: stepValues?.form4Financial24[0],
            supportingDocuments: stepValues?.form4Financial22Doc,
          },
          fundGeneration: {
            id: "4.1.2.1",
            data: stepValues?.form4Financial26[0],
            supportingDocuments: stepValues?.form4Financial26Doc,
          },
          researchFundExpenditure: {
            id: "4.1.3.1",
            data: stepValues?.form4Financial29[0],
            supportingDocuments: stepValues?.form4Financial29Doc,
          },
        },
      };
      submitFinancialResourcesForm4(form4PayLoad);
    } else if (RSATCCurrentStep == 4) {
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
    } else if (RSATCCurrentStep == 5) {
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
            // supportingDocuments: stepValues?.form6Field12?.map(
            //   (item) => item?.documents
            // ),
            // adopted:
            //   stepValues?.form6Field12?.map((item) => item?.optionId).length >
            //   0,
            id: "6.6.3",
            supportingDocuments:
              stepValues?.form6Field12 === "true"
                ? stepValues?.form6Field12Doc
                : [],
            isAdopted: stepValues?.form6Field12,
          },
        },
      };
      submitExtendedCurricularForm6(form6PayLoad);
    } else if (RSATCCurrentStep == 6) {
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
    } else if (RSATCCurrentStep == 7) {
      // Student Outcomes Form
      const form8Payload = {
        studentEnrollment: {
          id: "8.1",
          studentsAdmitted: stepValues?.form8Student12[0],
          phdStudentsAdmittedCount: stepValues?.form8Student18,
          studentsAdmittedInResearchIntensivePrograms:
            stepValues?.form8Student22[0],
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
    } else if (RSATCCurrentStep == 8) {
      // Research & Innovation Outcomes Form
      const form9Payload = {
        externalResearchGrants: {
          id: "9.1",
          projectsCount: stepValues?.form9External12[0],
          grantsReceived: stepValues?.form9External14[0],
          deptRecognizedForFundingCount: stepValues?.form9External24[0],
          countOfJrfAndSrf: stepValues?.form9External34[0],
          supportingDocuments: stepValues?.form9External1Doc,
        },
        researchPublications: {
          id: "9.2",
          journalAndProceedingsCount: stepValues?.form9External2,
          bookAndChapterCount: stepValues?.form9External21,
          supportingDocuments: stepValues?.form9External2Doc,
          iprGrantedCount: stepValues?.form9External61[0],
          iprPublishedCount: stepValues?.form9External61[1],
          supportingDocuments: stepValues?.form9External45Doc,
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
    } else if (RSATCCurrentStep == 9) {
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
          projectCount: {
            id: "10.1.3",
            projectsCount: stepValues?.form10Field12?.[0]?.optionId,
            supportingDocuments: stepValues?.form10Field12?.map((item) => {
              let documents = {
                ...item?.documents,
                optionId: stepValues?.form10Field12?.[0]?.optionId,
              };
              return documents;
            }),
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
          selectedProgressionIds: stepValues?.form10Field19?.map(
            (item) => item?.optionId
          ),
          otherMeasureDetails: stepValues?.form10OtherMeasureDetails,
          supportingDocuments: stepValues?.form10Field19?.map(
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
    } else if (RSATCCurrentStep == 10) {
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
          ...valuesA,
        }}
        validationSchema={stepSchemas[RSATCCurrentStep]}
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
                        expanded={RSATCCurrentStep === globalIndex}
                        onChange={() =>
                          dispatch(
                            setRSATCStep(
                              RSATCCurrentStep === globalIndex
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
                                  dispatch(setRSATCStep(globalIndex - 1))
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

export default QAFRSATC;
