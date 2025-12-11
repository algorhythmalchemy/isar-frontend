import { useAuth } from "@/context/AuthContext";
import routes from "@/utils/routes";
import { useRouter } from "next/router";
import { useEffect, useMemo } from "react";
import {
  affiliatedVarientMap,
  autonomousVarientMap,
  UNIVERSITY_SOB,
  universityVarientMap,
} from "@/utils/constant";

// Dialog Imports
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";

// UNIVERSITY Components
import PreviewQAFCEU from "./University/CommunityEngagement/ISARDashboard/ISARDashboardCEU";
import PreviewQAFU from "./University/General/ISARDashboard/ISARDashboardU";
import PreviewProfileOfHSU from "./University/HealthScience/ISARDashboard/ISARDashboardHSU";
import PreviewQAFLEU from "./University/LegalEducation/ISARDashboard/ISARDashboardLEU";
import PreviewQAFMLTU from "./University/Multidiscplinary/ISARDashboard/ISARDashboardMLTU";
import PreviewQAFRSU from "./University/ResearchIntensive/ISARDashboard/ISARDashboardRSU";
import PreviewQAFRARU from "./University/RuralAndRemote/ISARDashboard/ISARDashboardRARU";
import PreviewQAFSKU from "./University/SkillIntensive/ISARDashboard/ISARDashboardSKU";
import PreviewQAFTEIU from "./University/TeachingIntensive/ISARDashboard/ISARDashboardTEIU";

// AFFILIATED COLLEGE Components
import PreviewQAFCEAFC from "./AffiliateCollege/CommunityEngagement/ISARDashboard/ISARDashboardCEAFC";
import PreviewQAFAFC from "./AffiliateCollege/General/ISARDashboard/ISARDashboardAFC";
import PreviewQAFHSAFC from "./AffiliateCollege/HealthScience/ISARDashboard/ISARDashboardHSAFC";
import PreviewQAFLEAFC from "./AffiliateCollege/LegalEducation/ISARDashboard/ISARDashboardLEAFC";
import PreviewQAFMDAFC from "./AffiliateCollege/MultiDisciplinaryEducationResearchIntensive/ISARDashboard/ISARDashboardAFC";
import PreviewQAFRIAFC from "./AffiliateCollege/ResearchIntensive/ISARDashboard/ISARDashboardAFC";
import PreviewQAFRRAFC from "./AffiliateCollege/RuralRemoteLocationAffiliatedCollege/ISARDashboard/ISARDashboardAFC";
import PreviewQAFTEAFC from "./AffiliateCollege/TeacherEducation/ISARDashboard/ISARDashboardTEAFC";
import PreviewQAFTEIAFC from "./AffiliateCollege/TeachingIntensive/ISARDashboard/ISARDashboardTEIAFC";

// AUTONOMOUS Components
import PreviewQAFCEATC from "./AutonomousCollege/CommunityEngagement/ISARDashboard/ISARDashboardCEATC";
import PreviewQAFATC from "./AutonomousCollege/General/ISARDashboard/ISARDashboardATC";
import PreviewQAFMLTATC from "./AutonomousCollege/MultidisciplinaryEducation/ISARDashboard/ISARDashboardMLTATC";
import PreviewQAFRSATC from "./AutonomousCollege/ResearchIntensive/ISARDashboard/ISARDashboardRSATC";
import PreviewQAFRARATC from "./AutonomousCollege/RuralAndRemote/ISARDashboard/ISARDashboardRARATC";
import PreviewQAFTEIATC from "./AutonomousCollege/TeachingIntensive/ISARDashboard/ISARDashboardTEIATC";
import { isarFormStatusChecked } from "./ISARAPIServices";

function IsarDashboardPage() {
  const router = useRouter();
  const { instituteData } = useAuth();

  const [openDialog, setOpenDialog] = useState(false);
  const [formStatus, setFormStatus] = useState(null);

  const getStatus = async (varient) => {
    try {
      const res = await isarFormStatusChecked(
        varient,
        instituteData?.instituteId
      );
      return res;
    } catch (error) {
      console.error(error);
    }
  };

  // ---------- UNIVERSITY MAP ----------
  const universityMap = {
    [UNIVERSITY_SOB.COMMUNITY_ENGAGEMENT_AND_SERVICE]: PreviewQAFCEU,
    [UNIVERSITY_SOB.HEALTH_SCIENCE]: PreviewProfileOfHSU,
    [UNIVERSITY_SOB.LEGAL_EDUCATION]: PreviewQAFLEU,
    [UNIVERSITY_SOB.MULTI_DISCIPLINARY_EDUCATION_AND_RESEARCH_INTENSIVE]:
      PreviewQAFMLTU,
    [UNIVERSITY_SOB.RESEARCH_INTENSIVE]: PreviewQAFRSU,
    [UNIVERSITY_SOB.RURAL_AND_REMOTE]: PreviewQAFRARU,
    [UNIVERSITY_SOB.SKILL_INTENSIVE]: PreviewQAFSKU,
    [UNIVERSITY_SOB.TEACHING_INTENSIVE]: PreviewQAFTEIU,
  };

  // ---------- AFFILIATED COLLEGE MAP ----------
  const affiliatedMap = {
    "community engagement and service": PreviewQAFCEAFC,
    general: PreviewQAFAFC,
    "health science": PreviewQAFHSAFC,
    "legal education": PreviewQAFLEAFC,
    "multi disciplinary education and research intensive": PreviewQAFMDAFC,
    "research intensive": PreviewQAFRIAFC,
    "rural and remote location": PreviewQAFRRAFC,
    "teacher education": PreviewQAFTEAFC,
    "teaching intensive": PreviewQAFTEIAFC,
  };

  // ---------- AUTONOMOUS MAP ----------
  const autonomousMap = {
    "community engagement and service": PreviewQAFCEATC,
    general: PreviewQAFATC,
    "multi disciplinary education and research intensive": PreviewQAFMLTATC,
    "research intensive": PreviewQAFRSATC,
    "rural and remote location": PreviewQAFRARATC,
    "teaching intensive": PreviewQAFTEIATC,
  };

  // Safe lowercase values
  const type = instituteData?.institutionType?.toLowerCase() ?? "";
  const discipline = instituteData?.instituteDiscipline?.toLowerCase() ?? "";
  const subCategory = instituteData?.subCategory?.toLowerCase() ?? "";

  // Load form status asynchronously
  useEffect(() => {
    const load = async () => {
      let status;

      if (type === "university") {
        status = await getStatus(universityVarientMap[discipline]);
      } else if (type === "college" && subCategory === "affiliated college") {
        status = await getStatus(affiliatedVarientMap[discipline]);
      } else {
        status = await getStatus(autonomousVarientMap[discipline]);
      }

      setFormStatus(status);
    };

    if (instituteData) {
      load();
    }
  }, [type, discipline, subCategory]);

  const SelectedComponent = useMemo(() => {
    if (!instituteData) return null;

    // UNIVERSITY
    if (type === "university") {
      if (formStatus && !formStatus.executiveSummary) {
        setOpenDialog(true);
        return null;
      }
      return universityMap[discipline] || ExtendedProfileU;
    }

    // AFFILIATED COLLEGE
    if (type === "college") {
      if (subCategory === "affiliated college") {
        if (formStatus && !formStatus.executiveSummary) {
          setOpenDialog(true);
          return null;
        }
        return affiliatedMap[discipline];
      } else {
        if (formStatus && !formStatus.executiveSummary) {
          setOpenDialog(true);
          return null;
        }
        return autonomousMap[discipline];
      }
    }

    return null;
  }, [formStatus, type, discipline, subCategory]);
  // Redirect if invalid type
  useEffect(() => {
    if (!SelectedComponent) {
      router.push(routes.UNAUTHORIZED);
    }
  }, [SelectedComponent, router]);

  if (!SelectedComponent) return null;

  return (
    <>
      {/* Dialog Box */}
      <Dialog open={openDialog} onClose={() => {}} disableEscapeKeyDown>
        <DialogTitle>Action Required</DialogTitle>

        <DialogContent>
          <Typography>Please fill the Executive Summary.</Typography>
        </DialogContent>

        <DialogActions>
          <Button
            variant="contained"
            onClick={() => {
              router.push(routes.ISAR_EXECUTIVE_SUMMARY);
            }}
          >
            OK
          </Button>
        </DialogActions>
      </Dialog>

      <SelectedComponent />
    </>
  );
}

export default IsarDashboardPage;
