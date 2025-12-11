import { useAuth } from "@/context/AuthContext";
import routes from "@/utils/routes";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import {
  affiliatedVarientMap,
  autonomousVarientMap,
  UNIVERSITY_SOB,
  universityVarientMap,
} from "@/utils/constant";
import NaaCLoader from "@/components/NaaCLoader";

// Dialog Imports
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";

import { isarFormStatusChecked } from "./ISARAPIServices";

// UNIVERSITY Components
import StudentDetailsU from "./University/General/StudentDetails/StudentDetailsU";
import StudentDetailsCEU from "./University/CommunityEngagement/StudentDetails/StudentDetailsCEU";
import StudentDetailsHSU from "./University/HealthScience/StudentDetails/StudentDetailsHSU";
import StudentDetailsLEU from "./University/LegalEducation/StudentDetails/StudentDetailsLEU";
import StudentDetailsMLTU from "./University/Multidiscplinary/StudentDetails/StudentDetailsMLTU";
import StudentDetailsRSU from "./University/ResearchIntensive/StudentDetails/StudentDetailsRSU";
import StudentDetailsRARU from "./University/RuralAndRemote/StudentDetails/StudentDetailsRARU";
import StudentDetailsSKU from "./University/SkillIntensive/StudentDetails/StudentDetailsSKU";
import StudentDetailsTEIU from "./University/TeachingIntensive/StudentDetails/StudentDetailsTEIU";

// AFFILIATED COLLEGE Components
import StudentDetailsCEAFC from "./AffiliateCollege/CommunityEngagement/StudentDetails/StudentDetailsCEAFC";
import StudentDetailsAFC from "./AffiliateCollege/General/StudentDetails/StudentDetailsAFC";
import StudentDetailsHSAFC from "./AffiliateCollege/HealthScience/StudentDetails/StudentDetailsHSAFC";
import StudentDetailsLEAFC from "./AffiliateCollege/LegalEducation/StudentDetails/StudentDetailsLEAFC";
import StudentDetailsMLTAFC from "./AffiliateCollege/MultiDisciplinaryEducationResearchIntensive/StudentDetails/StudentDetailsMLTAFC";
import StudentDetailsRSAFC from "./AffiliateCollege/ResearchIntensive/StudentDetails/StudentDetailsRSAFC";
import StudentDetailsRARAFC from "./AffiliateCollege/RuralRemoteLocationAffiliatedCollege/StudentDetails/StudentDetailsRARAFC";
import StudentDetailsTEAFC from "./AffiliateCollege/TeacherEducation/StudentDetails/StudentDetailsTEAFC";
import StudentDetailsTEIAFC from "./AffiliateCollege/TeachingIntensive/StudentDetails/StudentDetailsTEIAFC";

// AUTONOMOUS
import StudentDetailsCEATC from "./AutonomousCollege/CommunityEngagement/StudentDetails/StudentDetailsCEATC";
import StudentDetailsATC from "./AutonomousCollege/General/StudentDetails/StudentDetailsATC";
import StudentDetailsMLTATC from "./AutonomousCollege/MultidisciplinaryEducation/StudentDetails/StudentDetailsMLTATC";
import StudentDetailsRSATC from "./AutonomousCollege/ResearchIntensive/StudentDetails/StudentDetailsRSATC";
import StudentDetailsRARATC from "./AutonomousCollege/RuralAndRemote/StudentDetails/StudentDetailsRARATC";
import StudentDetailsTEIATC from "./AutonomousCollege/TeachingIntensive/StudentDetails/StudentDetailsTEIATC";

const universityMap = {
  university: StudentDetailsU,
  [UNIVERSITY_SOB.COMMUNITY_ENGAGEMENT_AND_SERVICE]: StudentDetailsCEU,
  [UNIVERSITY_SOB.HEALTH_SCIENCE]: StudentDetailsHSU,
  [UNIVERSITY_SOB.LEGAL_EDUCATION]: StudentDetailsLEU,
  [UNIVERSITY_SOB.MULTI_DISCIPLINARY_EDUCATION_AND_RESEARCH_INTENSIVE]:
    StudentDetailsMLTU,
  [UNIVERSITY_SOB.RESEARCH_INTENSIVE]: StudentDetailsRSU,
  [UNIVERSITY_SOB.RURAL_AND_REMOTE]: StudentDetailsRARU,
  [UNIVERSITY_SOB.SKILL_INTENSIVE]: StudentDetailsSKU,
  [UNIVERSITY_SOB.TEACHING_INTENSIVE]: StudentDetailsTEIU,
};

const affiliatedMap = {
  "community engagement and service": StudentDetailsCEAFC,
  general: StudentDetailsAFC,
  "health science": StudentDetailsHSAFC,
  "legal education": StudentDetailsLEAFC,
  "multi disciplinary education and research intensive": StudentDetailsMLTAFC,
  "research intensive": StudentDetailsRSAFC,
  "rural and remote location": StudentDetailsRARAFC,
  "teacher education": StudentDetailsTEAFC,
  "teaching intensive": StudentDetailsTEIAFC,
};
const autonomousMap = {
  "community engagement and service": StudentDetailsCEATC,
  general: StudentDetailsATC,
  "multi disciplinary education and research intensive": StudentDetailsMLTATC,
  "research intensive": StudentDetailsRSATC,
  "rural and remote location": StudentDetailsRARATC,
  "teaching intensive": StudentDetailsTEIATC,
};

const qafConfig = {
  executiveSummary: {
    url: "/isar/executive-summary",
    message:
      "Please fill out the Executive Summary before proceeding to the Student Details for the satisfaction survey.",
  },
  extendedProfile: {
    url: "/isar/extended-profile",
    message:
      "Please fill out the Extended Profile before proceeding to the Student Details for the satisfaction survey.",
  },
  curriculum: {
    url: "/isar/qaf-form",
    message:
      "Please fill out the Quality Attribute Framework (QAF) before proceeding to the Student Details for the satisfaction survey.",
  },
  facultyResources: {
    url: "/isar/qaf-form",
    message:
      "Please fill out the Quality Attribute Framework (QAF) before proceeding to the Student Details for the satisfaction survey.",
  },
  financialResourcesManagement: {
    url: "/isar/qaf-form",
    message:
      "Please fill out the Quality Attribute Framework (QAF) before proceeding to the Student Details for the satisfaction survey.",
  },
  infrastructure: {
    url: "/isar/qaf-form",
    message:
      "Please fill out the Quality Attribute Framework (QAF) before proceeding to the Student Details for the satisfaction survey.",
  },
  learningAndTeaching: {
    url: "/isar/qaf-form",
    message:
      "Please fill out the Quality Attribute Framework (QAF) before proceeding to the Student Details for the satisfaction survey.",
  },
  governanceAndAdministration: {
    url: "/isar/qaf-form",
    message:
      "Please fill out the Quality Attribute Framework (QAF) before proceeding to the Student Details for the satisfaction survey.",
  },
  extendedCurricularAndCommunityEngagements: {
    url: "/isar/qaf-form",
    message:
      "Please fill out the Quality Attribute Framework (QAF) before proceeding to the Student Details for the satisfaction survey.",
  },
  studentOutcomes: {
    url: "/isar/qaf-form",
    message:
      "Please fill out the Quality Attribute Framework (QAF) before proceeding to the Student Details for the satisfaction survey.",
  },
  researchAndInnovationOutcomes: {
    url: "/isar/qaf-form",
    message:
      "Please fill out the Quality Attribute Framework (QAF) before proceeding to the Student Details for the satisfaction survey.",
  },
  sustainabilityAndGreenInitiatives: {
    url: "/isar/qaf-form",
    message:
      "Please fill out the Quality Attribute Framework (QAF) before proceeding to the Student Details for the satisfaction survey.",
  },
  uniqueness: {
    url: "/isar/qaf-form",
    message:
      "Please fill out the Quality Attribute Framework (QAF) before proceeding to the Student Details for the satisfaction survey.",
  },
};

function IsarStudentDetailsPage() {
  const router = useRouter();
  const { instituteData } = useAuth();
  const [openDialog, setOpenDialog] = useState(false);
  const [formStatus, setFormStatus] = useState(null);
  const [redirectValue, setRedirectValue] = useState("");
  const [meassage, setMeassage] = useState("");
  const [loader, setLoader] = useState(false);

  // LOWERCASE CLEAN VALUES
  const type = instituteData?.institutionType?.toLowerCase() ?? "";
  const discipline = instituteData?.instituteDiscipline?.toLowerCase() ?? "";
  const subCategory = instituteData?.subCategory?.toLowerCase() ?? "";

  //  Load Form Status
  useEffect(() => {
    if (!instituteData) return;

    const loadStatus = async () => {
      let status;
      setLoader(true);

      if (type === "university") {
        status = await isarFormStatusChecked(
          universityVarientMap[discipline],
          instituteData?.instituteId
        );
      } else if (type === "college" && subCategory === "affiliated college") {
        status = await isarFormStatusChecked(
          affiliatedVarientMap[discipline],
          instituteData?.instituteId
        );
      } else {
        status = await isarFormStatusChecked(
          autonomousVarientMap[discipline],
          instituteData?.instituteId
        );
      }

      for (let item in status) {
        if (
          item !== "surveyDetails" &&
          status[item] == false &&
          item === "executiveSummary"
        ) {
          setRedirectValue(qafConfig[item]?.url);
          setMeassage(qafConfig[item]?.message);
          setOpenDialog(true);
          return;
        } else if (
          item !== "surveyDetails" &&
          status[item] == false &&
          item === "extendedProfile"
        ) {
          setRedirectValue(qafConfig[item]?.url);
          setMeassage(qafConfig[item]?.message);
          setOpenDialog(true);
          return;
        } else if (item !== "surveyDetails" && status[item] == false) {
          setRedirectValue(qafConfig[item]?.url);
          setMeassage(qafConfig[item]?.message);
          setOpenDialog(true);
          return;
        }
      }
      setLoader(false);
    };

    loadStatus();
  }, [instituteData]);

  //  Map Selection (PURE — NO SIDE EFFECTS)
  const SelectedComponent = useMemo(() => {
    if (!instituteData) return null;
    setLoader(false);

    if (type === "university") {
      setLoader(false);
      return universityMap[discipline] || null;
    }

    if (type === "college") {
      if (subCategory === "affiliated college") {
        setLoader(false);
        return affiliatedMap[discipline] || null;
      } else {
        setLoader(false);

        return autonomousMap[discipline] || null;
      }
    }

    return null;
  }, [instituteData]);

  return (
    <>
      {loader && <NaaCLoader />}
      {/* 🔹 Dialog */}
      <Dialog open={openDialog} disableEscapeKeyDown>
        <DialogTitle
          sx={{
            color: "red",
          }}
        >
          Action Required
        </DialogTitle>

        <DialogContent>
          <Typography>{meassage}</Typography>
        </DialogContent>

        <DialogActions>
          <Button
            variant="contained"
            onClick={() => {
              router.push(redirectValue), setLoader(false);
            }}
          >
            OK
          </Button>
        </DialogActions>
      </Dialog>
      {/* 🔹 Main Component */}
      {!openDialog && <SelectedComponent />}
    </>
  );
}

export default IsarStudentDetailsPage;
