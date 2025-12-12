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
import { isarFormStatusChecked } from "./ISARAPIServices";

const universityMap = {
  university: ExtendedProfileU,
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

const autonomousMap = {
  "community engagement and service": ExtendedProfileCEATC,
  general: ExtendedProfileATC,
  "multi disciplinary education and research intensive": ExtendedProfileMLTATC,
  "research intensive": ExtendedProfileRSATC,
  "rural and remote location": ExtendedProfileRARATC,
  "teaching intensive": ExtendedProfileTEIATC,
};

function IsarExtendedProfile() {
  const router = useRouter();
  const { instituteData } = useAuth();
  const [openDialog, setOpenDialog] = useState(false);
  const [formStatus, setFormStatus] = useState(null);
  const [loader, setLoader] = useState(false);

  const type = instituteData?.institutionType?.toLowerCase() ?? "";
  const discipline = instituteData?.instituteDiscipline?.toLowerCase() ?? "";
  const subCategory = instituteData?.subCategory?.toLowerCase() ?? "";

  // 🔹 Load Form Status
  useEffect(() => {
    if (!instituteData) return;
    const loadStatus = async () => {
      let status;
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
      setFormStatus(status);
    };

    loadStatus();
  }, [instituteData]);

  // 🔹 Show Dialog When Executive Summary / Extended Profile Missing
  useEffect(() => {
    if (!formStatus) return;
    if (!formStatus.executiveSummary) {
      setOpenDialog(true);
      setLoader(true);
    } else {
      setOpenDialog(false);
      setLoader(false);
    }
  }, [formStatus]);

  // 🔹 Map Selection (PURE — NO SIDE EFFECTS)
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
      {/* Dialog Box */}
      <Dialog open={openDialog} onClose={() => {}} disableEscapeKeyDown>
        <DialogTitle
          sx={{
            color: "red",
          }}
        >
          Action Required
        </DialogTitle>

        <DialogContent>
          <Typography>
            Please fill out the Executive Summary before proceeding to the
            Extended Profile.
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button
            variant="contained"
            onClick={() => {
              router.push(routes.ISAR_EXECUTIVE_SUMMARY);
              setLoader(false);
            }}
          >
            OK
          </Button>
        </DialogActions>
      </Dialog>
      {!openDialog && <SelectedComponent />}
    </>
  );
}

export default IsarExtendedProfile;
