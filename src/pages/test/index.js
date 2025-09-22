import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";
import QAFSKU from "@/container/IsarPages/SkillUniversity/QualityAttributeFramework/QAFSKU";
import QualityFormContainer from "@/container/IsarPages/CommunityEngagementUniversity/QualityAttributeFramework/QUALITYINPUT/QualityFormContainer";
import ExtendedProfileCEU from "@/container/IsarPages/CommunityEngagementUniversity/ExtendedProfile/ExtendedProfileCEU";
import QAFTEIU from "@/container/IsarPages/TeachingIntensiveUniversity/QualityAttributeFramework";
import QAFRI from "@/container/IsarPages/ISARResearchIntensiveUniversity/QualityAttributeFramework/QAFRI";
import CurriculumFormNew from "@/container/IsarPages/CommunityEngagementUniversity/QualityAttributeFramework/QUALITYINPUT/CurriculumFormNew";
import QAFCEU from "@/container/IsarPages/CommunityEngagementUniversity/QualityAttributeFramework";
// import QAFU from "@/container/IsarPages/ISARRuralAndRemote/QualityAttributeFramework/index";

export default function Test() {
  return (
    <Box>
      <Head>
        <title>Test | NAAC</title>
        <meta name="description" content="NAAC Test" />
        <meta property="og:title" content="Test" />
        <meta property="og:description" content="NAAC Test" />
      </Head>
      {/* Start Code From Here */}
      {/* <QAFSKU />*/}
      {/* <QualityFormContainer /> */}
      {/* <QAFTEIU /> */}
      {/* <QAFRI /> */}
      {/* <QAFU /> */}
      <QAFCEU />
    </Box>
  );
}
