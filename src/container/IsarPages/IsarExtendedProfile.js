import { useAuth } from "@/context/AuthContext";
import { UNIVERSITY_SOB } from "@/utils/constant";
import routes from "@/utils/routes";
import { useRouter } from "next/router";
import { useEffect, useMemo } from "react";

// UNIVERSITY Components
import ExtendedProfileHSU from "./University/HealthScience/ExtendedProfile/ExtendedProfileHSU";
import ExtendedProfileCEU from "./University/CommunityEngagement/ExtendedProfile/ExtendedProfileCEU";
import ExtendedProfileSKU from "./University/SkillIntensive/ExtendedProfile/ExtendedProfileSKU";
import ExtendedProfileLEU from "./University/LegalEducation/ExtendedProfile/ExtendedProfileLEU";
import ExtendedProfileRSU from "./University/ResearchIntensive/ExtendedProfile/ExtendedProfileRSU";
import ExtendedProfileRARU from "./University/RuralAndRemote/ExtendedProfile/ExtendedProfileRARU";
import ExtendedProfileTEIU from "./University/TeachingIntensive/ExtendedProfile/ExtendedProfileTEIU";
import ExtendedProfileMLTU from "./University/Multidiscplinary/ExtendedProfile/ExtendedProfileMLTU";
import ExtendedProfileU from "./University/General/ExtendedProfile/ExtendedProfileU";

// AFFILIATED COLLEGE Components
import ExtendedProfileCEAFC from "./AffiliateCollege/CommunityEngagement/ExtendedProfile/ExtendedProfileCEAFC";
import ExtendedProfileAFC from "./AffiliateCollege/General/ExtendedProfile/ExtendedProfileAFC";
import ExtendedProfileHSAFC from "./AffiliateCollege/HealthScience/ExtendedProfile/ExtendedProfileHSAFC";
import ExtendedProfileLEAFC from "./AffiliateCollege/LegalEducation/ExtendedProfile/ExtendedProfileLEAFC";
import ExtendedProfileMDAFC from "./AffiliateCollege/MultiDisciplinaryEducationResearchIntensive/ExtendedProfile/ExtendedProfileMDAFC";
import ExtendedProfileRIAFC from "./AffiliateCollege/ResearchIntensive/ExtendedProfile/ExtendedProfileRIAFC";
import ExtendedProfileRRAFC from "./AffiliateCollege/RuralRemoteLocationAffiliatedCollege/ExtendedProfile/ExtendedProfileAFC";
import ExtendedProfileTEAFC from "./AffiliateCollege/TeacherEducation/ExtendedProfile/ExtendedProfileTEAFC";
import ExtendedProfileTEIAFC from "./AffiliateCollege/TeachingIntensive/ExtendedProfile/ExtendedProfileTEIAFC";

// AUTONOMOUS Components
import ExtendedProfileCEATC from "./AutonomousCollege/CommunityEngagement/ExtendedProfile/ExtendedProfileCEATC";
import ExtendedProfileATC from "./AutonomousCollege/General/ExtendedProfile/ExtendedProfileATC";
import ExtendedProfileMLTATC from "./AutonomousCollege/MultidisciplinaryEducation/ExtendedProfile/ExtendedProfileMLTATC";
import ExtendedProfileRSATC from "./AutonomousCollege/ResearchIntensive/ExtendedProfile/ExtendedProfileRSATC";
import ExtendedProfileRARATC from "./AutonomousCollege/RuralAndRemote/ExtendedProfile/ExtendedProfileRARATC";
import ExtendedProfileTEIATC from "./AutonomousCollege/TeachingIntensive/ExtendedProfile/ExtendedProfileTEIATC";

function IsarExtendedProfile() {
  const router = useRouter();
  const { instituteData } = useAuth();

  // ---------- UNIVERSITY MAP ----------
  const universityMap = {
    [UNIVERSITY_SOB.COMMUNITY_ENGAGEMENT_AND_SERVICE]: ExtendedProfileCEU,
    [UNIVERSITY_SOB.HEALTH_SCIENCE]: ExtendedProfileHSU,
    [UNIVERSITY_SOB.LEGAL_EDUCATION]: ExtendedProfileLEU,
    [UNIVERSITY_SOB.MULTI_DISCIPLINARY_EDUCATION_AND_RESEARCH_INTENSIVE]:
      ExtendedProfileMLTU,
    [UNIVERSITY_SOB.RESEARCH_INTENSIVE]: ExtendedProfileRSU,
    [UNIVERSITY_SOB.RURAL_AND_REMOTE]: ExtendedProfileRARU,
    [UNIVERSITY_SOB.SKILL_INTENSIVE]: ExtendedProfileSKU,
    [UNIVERSITY_SOB.TEACHING_INTENSIVE]: ExtendedProfileTEIU,
  };

  // ---------- AFFILIATED COLLEGE MAP ----------
  const affiliatedMap = {
    "community engagement and service": ExtendedProfileCEAFC,
    general: ExtendedProfileAFC,
    "health science": ExtendedProfileHSAFC,
    "legal education": ExtendedProfileLEAFC,
    "multi disciplinary education and research intensive": ExtendedProfileMDAFC,
    "research intensive": ExtendedProfileRIAFC,
    "rural and remote location": ExtendedProfileRRAFC,
    "teacher education": ExtendedProfileTEAFC,
    "teaching intensive": ExtendedProfileTEIAFC,
  };

  // ---------- AUTONOMOUS MAP ----------
  const autonomousMap = {
    "community engagement and service": ExtendedProfileCEATC,
    general: ExtendedProfileATC,
    "multi disciplinary education and research intensive":
      ExtendedProfileMLTATC,
    "research intensive": ExtendedProfileRSATC,
    "rural and remote location": ExtendedProfileRARATC,
    "teaching intensive": ExtendedProfileTEIATC,
  };

  // Safe lowercase values
  const type = instituteData?.institutionType?.toLowerCase() ?? "";
  const discipline = instituteData?.instituteDiscipline?.toLowerCase() ?? "";
  const subCategory = instituteData?.subCategory?.toLowerCase() ?? "";

  // Memoize selected component
  const SelectedComponent = useMemo(() => {
    if (!instituteData) return null;

    if (type === "university") {
      return universityMap[discipline] || ExtendedProfileU;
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

export default IsarExtendedProfile;
