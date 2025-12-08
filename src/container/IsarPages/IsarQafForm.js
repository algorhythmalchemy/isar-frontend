import { useAuth } from "@/context/AuthContext";
import { UNIVERSITY_SOB } from "@/utils/constant";
import routes from "@/utils/routes";
import { useRouter } from "next/router";
import { useEffect, useMemo } from "react";

// UNIVERSITY Components
import QAFCEU from "./University/CommunityEngagement/QualityAttributeFramework/QAFCEU";
import QAFU from "./University/General/QualityAttributeFramework/QAFU";
import QAFHSU from "./University/HealthScience/QualityAttributeFramework/QAFHSU";
import QAFLEU from "./University/LegalEducation/QualityAttributeFramework/QAFLEU";
import QAFMLTU from "./University/Multidiscplinary/QualityAttributeFramework/QAFMLTU";
import QAFRSU from "./University/ResearchIntensive/QualityAttributeFramework/QAFRSU";
import QAFRARU from "./University/RuralAndRemote/QualityAttributeFramework/QAFRARU";
import QAFSKU from "./University/SkillIntensive/QualityAttributeFramework/QAFSKU";
import QAFTEIU from "./University/TeachingIntensive/QualityAttributeFramework/QAFTEIU";

// AFFILIATED COLLEGE Components
import QAFCEAFC from "./AffiliateCollege/CommunityEngagement/QualityAttributeFramework/QAFCEAFC";
import QAFAFC from "./AffiliateCollege/General/QualityAttributeFramework/QAFAFC";
import QAFHSAFC from "./AffiliateCollege/HealthScience/QualityAttributeFramework/QAFHSAFC";
import QAFLEAFC from "./AffiliateCollege/LegalEducation/QualityAttributeFramework/QAFLEAFC";
import QAFMDAFC from "./AffiliateCollege/MultiDisciplinaryEducationResearchIntensive/QualityAttributeFramework/QAFMDAFC";
import QAFRIAFC from "./AffiliateCollege/ResearchIntensive/QualityAttributeFramework/QAFRIAFC";
import QAFRRLAFC from "./AffiliateCollege/RuralRemoteLocationAffiliatedCollege/QualityAttributeFramework/QAFRRLAFC";
import QAFTEAFC from "./AffiliateCollege/TeacherEducation/QualityAttributeFramework/QAFTEAFC";
import QAFTEIAFC from "./AffiliateCollege/TeachingIntensive/QualityAttributeFramework/QAFTEIAFC";

// AUTONOMOUS Components
import QAFCEATC from "./AutonomousCollege/CommunityEngagement/QualityAttributeFramework/QAFCEATC";
import QAFATC from "./AutonomousCollege/General/QualityAttributeFramework/QAFATC";
import QAFMLTATC from "./AutonomousCollege/MultidisciplinaryEducation/QualityAttributeFramework/QAFMLTATC";
import QAFRSATC from "./AutonomousCollege/ResearchIntensive/QualityAttributeFramework/QAFRSATC";
import QAFRARATC from "./AutonomousCollege/RuralAndRemote/QualityAttributeFramework/QAFRARATC";
import QAFTEIATC from "./AutonomousCollege/TeachingIntensive/QualityAttributeFramework/QAFTEIATC";

function IsarQafForm() {
  const router = useRouter();
  const { instituteData } = useAuth();

  // ---------- UNIVERSITY MAP ----------
  const universityMap = {
    [UNIVERSITY_SOB.COMMUNITY_ENGAGEMENT_AND_SERVICE]: QAFCEU,
    [UNIVERSITY_SOB.HEALTH_SCIENCE]: QAFHSU,
    [UNIVERSITY_SOB.LEGAL_EDUCATION]: QAFLEU,
    [UNIVERSITY_SOB.MULTI_DISCIPLINARY_EDUCATION_AND_RESEARCH_INTENSIVE]:
      QAFMLTU,
    [UNIVERSITY_SOB.RESEARCH_INTENSIVE]: QAFRSU,
    [UNIVERSITY_SOB.RURAL_AND_REMOTE]: QAFRARU,
    [UNIVERSITY_SOB.SKILL_INTENSIVE]: QAFSKU,
    [UNIVERSITY_SOB.TEACHING_INTENSIVE]: QAFTEIU,
  };

  // ---------- AFFILIATED COLLEGE MAP ----------
  const affiliatedMap = {
    "community engagement and service": QAFCEAFC,
    general: QAFAFC,
    "health science": QAFHSAFC,
    "legal education": QAFLEAFC,
    "multi disciplinary education and research intensive": QAFMDAFC,
    "research intensive": QAFRIAFC,
    "rural and remote location": QAFRRLAFC,
    "teacher education": QAFTEAFC,
    "teaching intensive": QAFTEIAFC,
  };

  // ---------- AUTONOMOUS MAP ----------
  const autonomousMap = {
    "community engagement and service": QAFCEATC,
    general: QAFATC,
    "multi disciplinary education and research intensive": QAFMLTATC,
    "research intensive": QAFRSATC,
    "rural and remote location": QAFRARATC,
    "teaching intensive": QAFTEIATC,
  };

  // Safe lowercase values
  const type = instituteData?.institutionType?.toLowerCase() ?? "";
  const discipline = instituteData?.instituteDiscipline?.toLowerCase() ?? "";
  const subCategory = instituteData?.subCategory?.toLowerCase() ?? "";

  // Memoize selected component
  const SelectedComponent = useMemo(() => {
    if (!instituteData) return null;

    if (type === "university") {
      return universityMap[discipline] || QAFU;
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

export default IsarQafForm;
