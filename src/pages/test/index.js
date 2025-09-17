// test code for mapping isar fprm
import React, { useState } from "react";
import Box from "@mui/material/Box";
import Head from "next/head";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";

// Constants
const INSTITUTE_TYPE = {
  UNIVERSITY: "university",
  COLLEGE: "college",
  AFFILIATE: "affiliated college",
  AUTONOMOUS: "autonomous college",
  STANDALONE: "stand-alone institution",
};

const VARIANTS_TYPE = {
  GENERAL: "general",
  HEALTH: "health science",
  LEGAL: "legal education",
  TEACHER: "teacher education",
  LAW: "law",
  SKILL: "skill",
};

// Routes mapping
const ROUTES = {
  ISAR_UNIVERSITY_EXTENDED_PROFILE: "/isar/university/extendedprofile",
  ISAR_UNIVERSITY_QAF: "/isar/university/qaf",
  ISAR_UNIVERSITY_STUDENT_DETAILS: "/isar/university/studentdetails",
  ISAR_HS_UNIVERSITY_EXTENDED_PROFILE:
    "/isar/healthscienceuniversity/extendedprofile",
  ISAR_HS_UNIVERSITY_QAF: "/isar/healthscienceuniversity/qaf",
  ISAR_HS_UNIVERSITY_STUDENT_DETAILS:
    "/isar/healthscienceuniversity/studentdetails",
  ISAR_LE_UNIVERSITY_EXTENDED_PROFILE:
    "/isar/legaleducationuniversity/extendedprofile",
  ISAR_LE_UNIVERSITY_QAF: "/isar/legaleducationuniversity/qaf",
  ISAR_LE_UNIVERSITY_STUDENT_DETAILS:
    "/isar/legaleducationuniversity/studentdetails",
  ISAR_COLLEGE_EXTENDED_PROFILE: "/isar/affiliatecollege/extendedprofile",
  ISAR_COLLEGE_QAF: "/isar/affiliatecollege/qaf",
  ISAR_COLLEGE_STUDENT_DETAILS: "/isar/affiliatecollege/studentdetails",
  ISAR_AUTO_COLLEGE_EXTENDED_PROFILE: "/isar/autonomouscollege/extendedprofile",
  ISAR_AUTO_COLLEGE_QAF: "/isar/autonomouscollege/qaf",
  ISAR_AUTO_COLLEGE_STUDENT_DETAILS: "/isar/autonomouscollege/studentdetails",
};

export default function Test() {
  const [selectedInstitute, setSelectedInstitute] = useState("");
  const [selectedVariant, setSelectedVariant] = useState("");

  // Form mapping logic
  const getFormMapping = (institute, variant) => {
    const key = `${institute}-${variant}`;

    const mappings = {
      [`${INSTITUTE_TYPE.UNIVERSITY}-${VARIANTS_TYPE.GENERAL}`]: {
        name: "ISAR: University Form",
        routes: [
          ROUTES.ISAR_UNIVERSITY_EXTENDED_PROFILE,
          ROUTES.ISAR_UNIVERSITY_QAF,
          ROUTES.ISAR_UNIVERSITY_STUDENT_DETAILS,
        ],
      },
      [`${INSTITUTE_TYPE.UNIVERSITY}-${VARIANTS_TYPE.HEALTH}`]: {
        name: "ISAR: Health Science University Form",
        routes: [
          ROUTES.ISAR_HS_UNIVERSITY_EXTENDED_PROFILE,
          ROUTES.ISAR_HS_UNIVERSITY_QAF,
          ROUTES.ISAR_HS_UNIVERSITY_STUDENT_DETAILS,
        ],
      },
      [`${INSTITUTE_TYPE.UNIVERSITY}-${VARIANTS_TYPE.LEGAL}`]: {
        name: "ISAR: Legal Education University Form",
        routes: [
          ROUTES.ISAR_LE_UNIVERSITY_EXTENDED_PROFILE,
          ROUTES.ISAR_LE_UNIVERSITY_QAF,
          ROUTES.ISAR_LE_UNIVERSITY_STUDENT_DETAILS,
        ],
      },
      [`${INSTITUTE_TYPE.UNIVERSITY}-${VARIANTS_TYPE.SKILL}`]: {
        name: "ISAR: Skill University Form",
        routes: ["Note: Routes for Skill University Form need to be added"],
      },
      [`${INSTITUTE_TYPE.COLLEGE}-${VARIANTS_TYPE.HEALTH}`]: {
        name: "ISAR: Health Science College Form",
        routes: [
          "Note: Routes for Health Science College Form need to be added",
        ],
      },
      [`${INSTITUTE_TYPE.COLLEGE}-${VARIANTS_TYPE.TEACHER}`]: {
        name: "ISAR: Teacher Education College Form",
        routes: [
          "Note: Routes for Teacher Education College Form need to be added",
        ],
      },
      [`${INSTITUTE_TYPE.AFFILIATE}-${VARIANTS_TYPE.GENERAL}`]: {
        name: "ISAR: Affiliate College Form",
        routes: [
          ROUTES.ISAR_COLLEGE_EXTENDED_PROFILE,
          ROUTES.ISAR_COLLEGE_QAF,
          ROUTES.ISAR_COLLEGE_STUDENT_DETAILS,
        ],
      },
      [`${INSTITUTE_TYPE.AFFILIATE}-${VARIANTS_TYPE.LEGAL}`]: {
        name: "ISAR: Legal Education College Form",
        routes: [
          "Note: Routes for Legal Education Affilate College Form need to be added",
        ],
      },
      [`${INSTITUTE_TYPE.AUTONOMOUS}-${VARIANTS_TYPE.GENERAL}`]: {
        name: "ISAR: Autonomous College Form",
        routes: [
          ROUTES.ISAR_AUTO_COLLEGE_EXTENDED_PROFILE,
          ROUTES.ISAR_AUTO_COLLEGE_QAF,
          ROUTES.ISAR_AUTO_COLLEGE_STUDENT_DETAILS,
        ],
      },
      [`${INSTITUTE_TYPE.STANDALONE}-${VARIANTS_TYPE.GENERAL}`]: {
        name: "ISAR: Stand-Alone College Form",
        routes: [
          ROUTES.ISAR_AUTO_COLLEGE_EXTENDED_PROFILE,
          ROUTES.ISAR_AUTO_COLLEGE_QAF,
          ROUTES.ISAR_AUTO_COLLEGE_STUDENT_DETAILS,
        ],
      },
    };

    return mappings[key] || null;
  };

  // Get available variants for selected institute type
  const getAvailableVariants = (institute) => {
    const variantMappings = {
      [INSTITUTE_TYPE.UNIVERSITY]: [
        VARIANTS_TYPE.GENERAL,
        VARIANTS_TYPE.HEALTH,
        VARIANTS_TYPE.LEGAL,
        VARIANTS_TYPE.SKILL,
      ],
      [INSTITUTE_TYPE.COLLEGE]: [VARIANTS_TYPE.HEALTH, VARIANTS_TYPE.TEACHER],
      [INSTITUTE_TYPE.AFFILIATE]: [VARIANTS_TYPE.GENERAL, VARIANTS_TYPE.LEGAL],
      [INSTITUTE_TYPE.AUTONOMOUS]: [VARIANTS_TYPE.GENERAL],
      [INSTITUTE_TYPE.STANDALONE]: [VARIANTS_TYPE.GENERAL],
    };

    return variantMappings[institute] || [];
  };

  const handleInstituteChange = (event) => {
    setSelectedInstitute(event.target.value);
    setSelectedVariant(""); // Reset variant when institute changes
  };

  const handleVariantChange = (event) => {
    setSelectedVariant(event.target.value);
  };

  const currentMapping = getFormMapping(selectedInstitute, selectedVariant);
  const availableVariants = getAvailableVariants(selectedInstitute);

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      <Head>
        <title>Test | NAAC</title>
        <meta name="description" content="NAAC Test" />
        <meta property="og:title" content="Test" />
        <meta property="og:description" content="NAAC Test" />
      </Head>

      <Grid container spacing={3}>
        {/* First Paper - Selection Controls */}
        <Grid size={{ xs: 12 }}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
              ISAR Form Selection
            </Typography>

            <Grid container spacing={3}>
              {/* Institute Type Selection */}
              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControl fullWidth>
                  <InputLabel id="institute-type-label">
                    Select Institute Type
                  </InputLabel>
                  <Select
                    labelId="institute-type-label"
                    id="institute-type-select"
                    value={selectedInstitute}
                    label="Select Institute Type"
                    onChange={handleInstituteChange}
                  >
                    {Object.entries(INSTITUTE_TYPE).map(([key, value]) => (
                      <MenuItem key={key} value={value}>
                        {value.charAt(0).toUpperCase() + value.slice(1)}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Variant Selection */}
              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControl fullWidth disabled={!selectedInstitute}>
                  <InputLabel id="variant-type-label">
                    Select Variant
                  </InputLabel>
                  <Select
                    labelId="variant-type-label"
                    id="variant-type-select"
                    value={selectedVariant}
                    label="Select Variant"
                    onChange={handleVariantChange}
                  >
                    {availableVariants.map((variant) => (
                      <MenuItem key={variant} value={variant}>
                        {variant.charAt(0).toUpperCase() + variant.slice(1)}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Second Paper - Form Display */}
        <Grid size={{ xs: 12 }}>
          <Paper elevation={3} sx={{ p: 3, minHeight: 200 }}>
            <Typography variant="h6" gutterBottom>
              Selected Form Details
            </Typography>

            {currentMapping ? (
              <Box>
                {/* <Alert severity="success" sx={{ mb: 2 }}>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {currentMapping.name}
                  </Typography>
                </Alert> */}

                <Typography variant="body1" sx={{ mb: 2 }}>
                  <strong>Institute Type:</strong>{" "}
                  {selectedInstitute.charAt(0).toUpperCase() +
                    selectedInstitute.slice(1)}
                </Typography>

                <Typography variant="body1" sx={{ mb: 2 }}>
                  <strong>Variant:</strong>{" "}
                  {selectedVariant.charAt(0).toUpperCase() +
                    selectedVariant.slice(1)}
                </Typography>

                <Typography variant="body1" sx={{ mb: 2 }}>
                  <strong>Available Routes:</strong>
                </Typography>

                <Box component="ul" sx={{ pl: 2 }}>
                  {currentMapping.routes.map((route, index) => (
                    <Typography
                      component="li"
                      key={index}
                      variant="body2"
                      sx={{ mb: 1 }}
                    >
                      <code
                        style={{
                          backgroundColor: "#f5f5f5",
                          padding: "2px 4px",
                          borderRadius: "3px",
                          fontSize: "0.875rem",
                        }}
                      >
                        {route}
                      </code>
                    </Typography>
                  ))}
                </Box>
              </Box>
            ) : selectedInstitute && selectedVariant ? (
              <Alert severity="warning">
                <Typography variant="body1">
                  No form mapping found for <strong>{selectedInstitute}</strong>{" "}
                  with variant <strong>{selectedVariant}</strong>
                </Typography>
              </Alert>
            ) : (
              <Typography variant="body1" color="text.secondary">
                Please select both institute type and variant to see the
                corresponding form details.
              </Typography>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
