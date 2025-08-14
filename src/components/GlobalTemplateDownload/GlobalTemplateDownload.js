import React from "react";

import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

import DownloadIcon from "@mui/icons-material/Download";

import { useTranslation } from "react-i18next";

import { BASE_URL_DOWNLOAD_TEMPLATES } from "@/lib/apiConstant";

const GlobalTemplateDownload = ({ questionId, attributeType }) => {
  const { t } = useTranslation();
  // Pass the props from the parent component like this
  // questionId = "1.4.1" OR "10.1"
  // attributeType = "university" OR "autonomous" OR "affiliated";

  const capitalizedAttributeType =
    attributeType.charAt(0).toUpperCase() + attributeType.slice(1);

  const templateDownload = [
    {
      quesId: ["1.4.1", "1.7", "1.8"],
      title: "Courses-related",
      link: `${BASE_URL_DOWNLOAD_TEMPLATES}${attributeType}-data-templates/P4-1.4.1-1.7-1.8-Courses-related.xlsx`,
    },
    {
      quesId: ["1.4.2"],
      title: "Programmes-with-projects-and-internship",
      link: `${BASE_URL_DOWNLOAD_TEMPLATES}${attributeType}-data-templates/1.4.2-Programmes-with-projects-and-internship.xlsx`,
    },
    {
      quesId:
        attributeType === "university"
          ? ["2.2", "2.3", "7.10", "9.4b"]
          : ["2.2", "2.3"],
      title: "Faculty-Related",
      link:
        attributeType === "university"
          ? `${BASE_URL_DOWNLOAD_TEMPLATES}${attributeType}-data-templates/P2-P3-2.2-2.3-7.10-9.4b-Faculty-Related.xlsx`
          : `${BASE_URL_DOWNLOAD_TEMPLATES}${attributeType}-data-templates/P2-P3-2.2-2.3-Faculty-Related.xlsx`,
    },
    {
      quesId: ["5.3"],
      title: "Internships-and-Projects",
      link: `${BASE_URL_DOWNLOAD_TEMPLATES}${attributeType}-data-templates/5.3-Internships-and-Projects.xlsx`,
    },
    {
      quesId: ["5.7"],
      title: "Adherence-to-Academic-calendar",
      link: `${BASE_URL_DOWNLOAD_TEMPLATES}${attributeType}-data-templates/5.7-Adherence-to-Academic-calendar.xlsx`,
    },
    {
      quesId: ["6.5"],
      title: "Sports-Clubs-Teams-and-Activities",
      link: `${BASE_URL_DOWNLOAD_TEMPLATES}${attributeType}-data-templates/6.5-Sports-Clubs-Teams-and-Activities.xlsx`,
    },
    {
      quesId: ["8.2"],
      title:
        attributeType === "affiliated"
          ? "Pass-percentage-of-students"
          : "Graduates-progressed",
      link:
        attributeType === "affiliated"
          ? `${BASE_URL_DOWNLOAD_TEMPLATES}${attributeType}-data-templates/8.2-Pass-percentage-of-students.xlsx`
          : `${BASE_URL_DOWNLOAD_TEMPLATES}${attributeType}-data-templates/8.2-Graduates-progressed.xlsx`,
    },
    {
      quesId: attributeType === "affiliated" ? ["8.5"] : ["8.4"],
      title: "Learning-Experience",
      link:
        attributeType === "affiliated"
          ? `${BASE_URL_DOWNLOAD_TEMPLATES}${attributeType}-data-templates/8.5-Learning-Experience.xlsx`
          : `${BASE_URL_DOWNLOAD_TEMPLATES}${attributeType}-data-templates/8.4-Learning-Experience.xlsx`,
    },
    {
      quesId: ["9.1"],
      title: "External-Research-Grants",
      link: `${BASE_URL_DOWNLOAD_TEMPLATES}${attributeType}-data-templates/9.1-External-Research-Grants.xlsx`,
    },
    {
      quesId: ["9.2"],
      title: "Research-Publications",
      link: `${BASE_URL_DOWNLOAD_TEMPLATES}${attributeType}-data-templates/9.2-Research-Publications.xlsx`,
    },
    {
      quesId: ["9.4"],
      title: attributeType ? "PhDs-awarded" : "Consultancy-and-Training",
      link:
        attributeType === "university"
          ? `${BASE_URL_DOWNLOAD_TEMPLATES}${attributeType}-data-templates/9.4-PhDs-awarded.xlsx`
          : `${BASE_URL_DOWNLOAD_TEMPLATES}${attributeType}-data-templates/9.4-Consultancy-and-Training.xlsx`,
    },
    {
      quesId: ["9.5"],
      title: "Community-activities",
      link: `${BASE_URL_DOWNLOAD_TEMPLATES}${attributeType}-data-templates/9.5-JRFs-SRFs.xlsx`,
    },
    {
      quesId: ["9.6"],
      title: "Community-activities",
      link: `${BASE_URL_DOWNLOAD_TEMPLATES}${attributeType}-data-templates/9.6-Intellectual-property.xlsx`,
    },
    {
      quesId: ["9.7"],
      title: "Community-activities",
      link: `${BASE_URL_DOWNLOAD_TEMPLATES}${attributeType}-data-templates/9.7-Consultancy-and-Training.xlsx`,
    },
    {
      quesId: ["10.1"],
      title: "Community-activities",
      link: `${BASE_URL_DOWNLOAD_TEMPLATES}${attributeType}-data-templates/10.1-Community-activities.xlsx`,
    },
    {
      quesId: ["details"],
      title: `${capitalizedAttributeType}-Data-Template-details`,
      link: `${BASE_URL_DOWNLOAD_TEMPLATES}${attributeType}-data-templates/${capitalizedAttributeType}-Data-Template-details.docx`,
    },
  ];

  // Find the corresponding download link based on the questionId
  const downloadData = templateDownload.find((item) =>
    item.quesId.includes(questionId)
  );

  const handleDownloadSampleFiles = () => {
    if (downloadData) {
      window.location.href = downloadData?.link; // Trigger the download link
    } else {
      console.error(
        "No matching download found for this questionId.",
        questionId
      );
    }
  };

  return (
    <Box>
      <Button
        title="Download Template"
        variant="outlined"
        color="primary"
        sx={{ mt: 2, textTransform: "none" }}
        size="small"
        onClick={handleDownloadSampleFiles}
        startIcon={<DownloadIcon />}
      >
        {t("Download Template")}
      </Button>
    </Box>
  );
};

export default GlobalTemplateDownload;
