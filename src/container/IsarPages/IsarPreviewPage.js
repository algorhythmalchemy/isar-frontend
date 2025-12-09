import { useAuth } from "@/context/AuthContext";
import { UNIVERSITY_SOB } from "@/utils/constant";
import routes from "@/utils/routes";
import { useRouter } from "next/router";
import { useEffect, useMemo } from "react";

// UNIVERSITY Components
import PreviewQAFCEU from "./University/CommunityEngagement/ISARDashboard/PreviewQAFCEU";
import PreviewQAFU from "./University/General/ISARDashboard/PreviewQAFU";
import PreviewProfileOfHSU from "./University/HealthScience/ISARDashboard/PreviewQAFHSU";
import PreviewQAFLEU from "./University/LegalEducation/ISARDashboard/PreviewQAFLEU";
import PreviewQAFMLTU from "./University/Multidiscplinary/ISARDashboard/PreviewQAFMLTU";
import PreviewQAFRSU from "./University/ResearchIntensive/ISARDashboard/PreviewQAFRSU";
import PreviewQAFRARU from "./University/RuralAndRemote/ISARDashboard/PreviewQAFRARU";
import PreviewQAFSKU from "./University/SkillIntensive/ISARDashboard/PreviewQAFSKU";
import PreviewQAFTEIU from "./University/TeachingIntensive/ISARDashboard/PreviewQAFTEIU";

// AFFILIATED COLLEGE Components
import PreviewQAFCEAFC from "./AffiliateCollege/CommunityEngagement/ISARDashboard/PreviewQAFCEAFC";
import PreviewQAFAFC from "./AffiliateCollege/General/ISARDashboard/PreviewQAFAFC";
import PreviewQAFHSAFC from "./AffiliateCollege/HealthScience/ISARDashboard/PreviewQAFHSAFC";
import PreviewQAFLEAFC from "./AffiliateCollege/LegalEducation/ISARDashboard/PreviewQAFLEAFC";
import PreviewQAFMDAFC from "./AffiliateCollege/MultiDisciplinaryEducationResearchIntensive/ISARDashboard/PreviewQAFAFC";
import PreviewQAFRIAFC from "./AffiliateCollege/ResearchIntensive/ISARDashboard/PreviewQAFAFC";
import PreviewQAFRRAFC from "./AffiliateCollege/RuralRemoteLocationAffiliatedCollege/ISARDashboard/PreviewQAFAFC";
import PreviewQAFTEAFC from "./AffiliateCollege/TeacherEducation/ISARDashboard/PreviewQAFTEAFC";
import PreviewQAFTEIAFC from "./AffiliateCollege/TeachingIntensive/ISARDashboard/PreviewQAFTEIAFC";

// AUTONOMOUS Components
import PreviewQAFCEATC from "./AutonomousCollege/CommunityEngagement/ISARDashboard/PreviewQAFCEATC";
import PreviewQAFATC from "./AutonomousCollege/General/ISARDashboard/PreviewQAFATC";
import PreviewQAFMLTATC from "./AutonomousCollege/MultidisciplinaryEducation/ISARDashboard/PreviewQAFMLTATC";
import PreviewQAFRSATC from "./AutonomousCollege/ResearchIntensive/ISARDashboard/PreviewQAFRSATC";
import PreviewQAFRARATC from "./AutonomousCollege/RuralAndRemote/ISARDashboard/PreviewQAFRARATC";
import PreviewQAFTEIATC from "./AutonomousCollege/TeachingIntensive/ISARDashboard/PreviewQAFTEIATC";

function IsarPreviewPage() {
  const router = useRouter();
  const { instituteData } = useAuth();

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

  // Memoize selected component
  const SelectedComponent = useMemo(() => {
    if (!instituteData) return null;

    if (type === "university") {
      return universityMap[discipline] || PreviewQAFU;
    }

    if (type === "college") {
      return subCategory === "affiliated college"
        ? affiliatedMap[discipline]
        : autonomousMap[discipline];
    }

    return null;
  }, [type, discipline, subCategory]);

  // Redirect if invalid type
  useEffect(() => {
    if (!SelectedComponent) {
      router.push(routes.UNAUTHORIZED);
    }
  }, [SelectedComponent, router]);

  if (!SelectedComponent) return null;

  return <SelectedComponent />;
}

export default IsarPreviewPage;
