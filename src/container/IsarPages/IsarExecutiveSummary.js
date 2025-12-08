import { useAuth } from "@/context/AuthContext";
import { UNIVERSITY_SOB } from "@/utils/constant";
import routes from "@/utils/routes";
import { useRouter } from "next/router";
import { useEffect, useMemo } from "react";

// UNIVERSITY Components
import ExecutiveSummaryCEU from "./University/CommunityEngagement/ExecutiveSummary/ExecutiveSummaryCEU";
import ExecutiveSummaryHSU from "./University/HealthScience/ExecutiveSummary/ExecutiveSummaryHSU";
import ExecutiveSummaryLEU from "./University/LegalEducation/ExecutiveSummary/ExecutiveSummaryLEU";
import ExecutiveSummarySKU from "./University/SkillIntensive/ExecutiveSummary/ExecutiveSummarySKU";
import ExecutiveSummaryRSU from "./University/ResearchIntensive/ExecutiveSummary/ExecutiveSummaryRSU";
import ExecutiveSummaryTEIU from "./University/TeachingIntensive/ExecutiveSummary/ExecutiveSummaryTEIU";
import ExecutiveSummaryMLTU from "./University/Multidiscplinary/ExecutiveSummary/ExecutiveSummaryMLTU";
import ExecutiveSummaryRARU from "./University/RuralAndRemote/ExecutiveSummary/ExecutiveSummaryRARU";
import ExecutiveSummaryU from "./University/General/ExecutiveSummary/ExecutiveSummaryU";

// AFFILIATED COLLEGE Components
import ExecutiveSummaryCEAFC from "./AffiliateCollege/CommunityEngagement/ExecutiveSummary/ExecutiveSummaryCEAFC";
import ExecutiveSummaryAFC from "./AffiliateCollege/General/ExecutiveSummary/ExecutiveSummaryAFC";
import ExecutiveSummaryHSAFC from "./AffiliateCollege/HealthScience/ExecutiveSummary/ExecutiveSummaryHSAFC";
import ExecutiveSummaryLEAFC from "./AffiliateCollege/LegalEducation/ExecutiveSummary/ExecutiveSummaryLEAFC";
import ExecutiveSummaryMDAFC from "./AffiliateCollege/MultiDisciplinaryEducationResearchIntensive/ExecutiveSummary/ExecutiveSummaryMDAFC";
import ExecutiveSummaryRIAFC from "./AffiliateCollege/ResearchIntensive/ExecutiveSummary/ExecutiveSummaryRIAFC";
import ExecutiveSummaryRRLAFC from "./AffiliateCollege/RuralRemoteLocationAffiliatedCollege/ExecutiveSummary/ExecutiveSummaryRRLAFC";
import ExecutiveSummaryTEAFC from "./AffiliateCollege/TeacherEducation/ExecutiveSummary/ExecutiveSummaryTEAFC";
import ExecutiveSummaryTEIAFC from "./AffiliateCollege/TeachingIntensive/ExecutiveSummary/ExecutiveSummaryTEIAFC";

// AUTONOMOUS Components
import ExecutiveSummaryATC from "./AutonomousCollege/General/ExecutiveSummary/ExecutiveSummaryATC";
import ExecutiveSummaryRARATC from "./AutonomousCollege/RuralAndRemote/ExecutiveSummary/ExecutiveSummaryRARATC";
import ExecutiveSummaryMLTATC from "./AutonomousCollege/MultidisciplinaryEducation/ExecutiveSummary/ExecutiveSummaryMLTATC";
import ExecutiveSummaryRSATC from "./AutonomousCollege/ResearchIntensive/ExecutiveSummary/ExecutiveSummaryRSATC";
import ExecutiveSummaryTEIATC from "./AutonomousCollege/TeachingIntensive/ExecutiveSummary/ExecutiveSummaryTEIATC";
import ExecutiveSummaryCEATC from "./AutonomousCollege/CommunityEngagement/ExecutiveSummary/ExecutiveSummaryCEATC";

function IsarExecutiveSummary() {
  const router = useRouter();
  const { instituteData } = useAuth();

  // ---------- UNIVERSITY MAP ----------
  const universityMap = {
    [UNIVERSITY_SOB.HEALTH_SCIENCE]: ExecutiveSummaryHSU,
    [UNIVERSITY_SOB.SKILL_INTENSIVE]: ExecutiveSummarySKU,
    [UNIVERSITY_SOB.LEGAL_EDUCATION]: ExecutiveSummaryLEU,
    [UNIVERSITY_SOB.RESEARCH_INTENSIVE]: ExecutiveSummaryRSU,
    [UNIVERSITY_SOB.COMMUNITY_ENGAGEMENT_AND_SERVICE]: ExecutiveSummaryCEU,
    [UNIVERSITY_SOB.TEACHING_INTENSIVE]: ExecutiveSummaryTEIU,
    [UNIVERSITY_SOB.MULTI_DISCIPLINARY_EDUCATION_AND_RESEARCH_INTENSIVE]:
      ExecutiveSummaryMLTU,
    [UNIVERSITY_SOB.RURAL_AND_REMOTE]: ExecutiveSummaryRARU,
  };

  // ---------- AFFILIATED COLLEGE MAP ----------
  const affiliatedMap = {
    "legal education": ExecutiveSummaryLEAFC,
    general: ExecutiveSummaryAFC,
    "teacher education": ExecutiveSummaryTEAFC,
    "health science": ExecutiveSummaryHSAFC,
    "community engagement and service": ExecutiveSummaryCEAFC,
    "teaching intensive": ExecutiveSummaryTEIAFC,
    "rural and remote location": ExecutiveSummaryRRLAFC,
    "research intensive": ExecutiveSummaryRIAFC,
    "multi disciplinary education and research intensive":
      ExecutiveSummaryMDAFC,
  };

  // ---------- AUTONOMOUS MAP ----------
  const autonomousMap = {
    general: ExecutiveSummaryATC,
    "community engagement and service": ExecutiveSummaryCEATC,
    "teaching intensive": ExecutiveSummaryTEIATC,
    "multi disciplinary education and research intensive":
      ExecutiveSummaryMLTATC,
    "research intensive": ExecutiveSummaryRSATC,
    "rural and remote location": ExecutiveSummaryRARATC,
  };

  // Safe lowercase values
  const type = instituteData?.institutionType?.toLowerCase() ?? "";
  const discipline = instituteData?.instituteDiscipline?.toLowerCase() ?? "";
  const subCategory = instituteData?.subCategory?.toLowerCase() ?? "";

  // Memoize selected component
  const SelectedComponent = useMemo(() => {
    if (!instituteData) return null;

    if (type === "university") {
      return universityMap[discipline] || ExecutiveSummaryU;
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

export default IsarExecutiveSummary;
