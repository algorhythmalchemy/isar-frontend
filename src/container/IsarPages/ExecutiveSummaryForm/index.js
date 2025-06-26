import React, { useState } from "react";
import GlobalNotesCard from "@/components/GlobalNotesCard";
import { Box } from "@mui/material";
import GlobalEditor from "@/components/GlobalEditor";
import { useTranslation } from "react-i18next";

const ExecutiveSummaryForm = () => {
  const { t } = useTranslation();
  const [content, setContent] = useState("");

  const handleEditorChange = (newContent) => {
    setContent(newContent);
  };

  return (
    <Box>
      <GlobalNotesCard noteHeading="Executive Summary" />
      <GlobalEditor
        value={content}
        onChange={handleEditorChange}
        onBlur={() => {}}
        error={false}
        selectedLang={"en"}
      />
    </Box>
  );
};

export default ExecutiveSummaryForm;
