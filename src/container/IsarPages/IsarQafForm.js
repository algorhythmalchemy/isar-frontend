import { useAuth } from "@/context/AuthContext";
import routes from "@/utils/routes";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import NaaCLoader from "@/components/NaaCLoader";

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

// AUTONOMOUS
import QAFCEATC from "./AutonomousCollege/CommunityEngagement/QualityAttributeFramework/QAFCEATC";
import QAFATC from "./AutonomousCollege/General/QualityAttributeFramework/QAFATC";
import QAFMLTATC from "./AutonomousCollege/MultidisciplinaryEducation/QualityAttributeFramework/QAFMLTATC";
import QAFRSATC from "./AutonomousCollege/ResearchIntensive/QualityAttributeFramework/QAFRSATC";
import QAFRARATC from "./AutonomousCollege/RuralAndRemote/QualityAttributeFramework/QAFRARATC";
import QAFTEIATC from "./AutonomousCollege/TeachingIntensive/QualityAttributeFramework/QAFTEIATC";

import { isarFormStatusChecked } from "./ISARAPIServices";

const universityMap = {
  university: QAFU,
  [UNIVERSITY_SOB.COMMUNITY_ENGAGEMENT_AND_SERVICE]: QAFCEU,
  [UNIVERSITY_SOB.HEALTH_SCIENCE]: QAFHSU,
  [UNIVERSITY_SOB.LEGAL_EDUCATION]: QAFLEU,
  [UNIVERSITY_SOB.MULTI_DISCIPLINARY_EDUCATION_AND_RESEARCH_INTENSIVE]: QAFMLTU,
  [UNIVERSITY_SOB.RESEARCH_INTENSIVE]: QAFRSU,
  [UNIVERSITY_SOB.RURAL_AND_REMOTE]: QAFRARU,
  [UNIVERSITY_SOB.SKILL_INTENSIVE]: QAFSKU,
  [UNIVERSITY_SOB.TEACHING_INTENSIVE]: QAFTEIU,
};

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

const autonomousMap = {
  "community engagement and service": QAFCEATC,
  general: QAFATC,
  "multi disciplinary education and research intensive": QAFMLTATC,
  "research intensive": QAFRSATC,
  "rural and remote location": QAFRARATC,
  "teaching intensive": QAFTEIATC,
};

function IsarQafForm() {
  const router = useRouter();
  const { instituteData } = useAuth();
  const [openDialog, setOpenDialog] = useState(false);
  const [formStatus, setFormStatus] = useState(null);
  const [redirectValue, setRedirectValue] = useState("");
  const [formName, setFormName] = useState("");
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
      setLoader(false);
    };

    loadStatus();
  }, [instituteData]);

  //  Show Dialog When Executive Summary / Extended Profile Missing
  useEffect(() => {
    if (!formStatus) return;

    if (!formStatus.executiveSummary) {
      setRedirectValue(routes.ISAR_EXECUTIVE_SUMMARY);
      setFormName("Executive Summary");
      setOpenDialog(true);
      setLoader(true);
    } else if (!formStatus.extendedProfile) {
      setRedirectValue(routes.ISAR_EXTENDED_PROFILE);
      setFormName("Extended Profile");
      setOpenDialog(true);
      setLoader(true);
    } else {
      setOpenDialog(false);
      setLoader(false);
    }
  }, [formStatus]);

  //  Map Selection (PURE — NO SIDE EFFECTS)
  const SelectedComponent = useMemo(() => {
    if (!instituteData) return null;
    setLoader(false);

    if (type === "university") return universityMap[discipline] || null;

    if (type === "college") {
      if (subCategory === "affiliated college")
        return affiliatedMap[discipline] || null;

      return autonomousMap[discipline] || null;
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
          <Typography>
            Please fill out the {formName} before proceeding to the Quality
            Attribute Framework (QAF). Click OK to go to {formName}.
          </Typography>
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

export default IsarQafForm;
