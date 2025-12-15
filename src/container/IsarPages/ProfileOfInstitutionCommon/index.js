import { useAuth } from "@/context/AuthContext";
import { UNIVERSITY_SOB } from "@/utils/constant";
import routes from "@/utils/routes";
import { useRouter } from "next/router";
import { useEffect, useMemo } from "react";

// UNIVERSITY Components
import PreviewQAFCEU from "../University/CommunityEngagement/ProfileOfUniversity/ProfileOfCEU";
import PreviewQAFU from "../University/General/ProfileOfUniversity/ProfileOfU";
import PreviewProfileOfHSU from "../University/HealthScience/ProfileOfUniversity/ProfileOfHSU";
import PreviewQAFLEU from "../University/LegalEducation/ProfileOfUniversity/ProfileOfLEU";
import PreviewQAFMLTU from "../University/Multidiscplinary/ProfileOfUniversity/ProfileOfMLTU";
import PreviewQAFRSU from "../University/ResearchIntensive/ProfileOfUniversity/ProfileOfRSU";
import PreviewQAFRARU from "../University/RuralAndRemote/ProfileOfUniversity/ProfileOfRARU";
import PreviewQAFSKU from "../University/SkillIntensive/ProfileOfUniversity/ProfileOfSKU";
import PreviewQAFTEIU from "../University/TeachingIntensive/ProfileOfUniversity/ProfileOfTEIU";

// AFFILIATED COLLEGE Components
import PreviewQAFCEAFC from "../AffiliateCollege/CommunityEngagement/ProfileOfAffiliateCollege/ProfileOfCEAFC";
import PreviewQAFAFC from "../AffiliateCollege/General/ProfileOfAffiliateCollege/ProfileOfAFC";
import PreviewQAFHSAFC from "../AffiliateCollege/HealthScience/ProfileOfAffiliateCollege/ProfileOfHSAFC";
import PreviewQAFLEAFC from "../AffiliateCollege/LegalEducation/ProfileOfAffiliateCollege/ProfileOfLEAFC";
import PreviewQAFMDAFC from "../AffiliateCollege/MultiDisciplinaryEducationResearchIntensive/ProfileOfAffiliateCollege/ProfileOfAFC";
import PreviewQAFRIAFC from "../AffiliateCollege/ResearchIntensive/ProfileOfAffiliateCollege/ProfileOfAFC";
import PreviewQAFRRAFC from "../AffiliateCollege/RuralRemoteLocationAffiliatedCollege/ProfileOfAffiliateCollege/ProfileOfAFC";
import PreviewQAFTEAFC from "../AffiliateCollege/TeacherEducation/ProfileOfAffiliateCollege/ProfileOfTEAFC";
import PreviewQAFTEIAFC from "../AffiliateCollege/TeachingIntensive/ProfileOfAffiliateCollege/ProfileOfTEIAFC";

// AUTONOMOUS Components
import PreviewQAFCEATC from "../AutonomousCollege/CommunityEngagement/ProfileOfAutonomousCollege/ProfileOfCEATC";
import PreviewQAFATC from "../AutonomousCollege/General/ProfileOfAutonomousCollege/ProfileOfATC";
import PreviewQAFMLTATC from "../AutonomousCollege/MultidisciplinaryEducation/ProfileOfAutonomousCollege/ProfileOfMLTATC";
import PreviewQAFRSATC from "../AutonomousCollege/ResearchIntensive/ProfileOfAutonomousCollege/ProfileOfRSATC";
import PreviewQAFRARATC from "../AutonomousCollege/RuralAndRemote/ProfileOfAutonomousCollege/ProfileOfRARATC";
import PreviewQAFTEIATC from "../AutonomousCollege/TeachingIntensive/ProfileOfAutonomousCollege/ProfileOfTEIATC";

function ProfileOfInstitutionCommonPage() {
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

export default ProfileOfInstitutionCommonPage;
