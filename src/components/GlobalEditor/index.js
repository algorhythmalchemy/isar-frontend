import React, { useRef } from "react";
import Box from "@mui/material/Box";
import FormHelperText from "@mui/material/FormHelperText";
import { Editor } from "@tinymce/tinymce-react";

import { TINYMCE_SCRIPT_URL } from "@/lib/apiConstant";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";

const GlobalEditor = ({ value, onChange, onBlur, error, helperText }) => {
  const editorRef = useRef(null);
  const { t } = useTranslation();

  return (
    <Box>
      <Editor
        onInit={(evt, editor) => (editorRef.current = editor)}
        tinymceScriptSrc={TINYMCE_SCRIPT_URL}
        value={value}
        onEditorChange={onChange}
        init={{
          selector: "textarea",
          mobile: {
            menubar: true,
            toolbar: false,
          },
          height: 240,
          paste_data_images: false,
          plugins: [
            "autolink",
            "lists",
            "searchreplace",
            "wordcount",
            "autoresize",
            "directionality",
            "image",
          ],
          toolbar: [
            "sliding",
            "undo",
            "redo",
            "formatselect",
            "bold",
            "italic",
            "alignleft",
            "aligncenter",
            "alignright",
            "alignjustify",
            "bullist",
            "numlist",
            "outdent",
            "indent",
            "removeformat",
            "searchreplace",
            "quickbars",
            "insertvideo",
          ].join("|"),
          menubar: true,
          menu: {
            format: {
              title: "Format",
              items:
                "bold italic underline strikethrough superscript subscript | formats align | removeformat",
            },
          },
          min_height: 350,
          min_width: 400,
          max_height: 350,
          resize: true,
          add_unload_trigger: false,
          autosave_ask_before_unload: false,
          autoresize_bottom_margin: 10,
          toolbar_mode: "sliding",
          image_title: true,
          default_link_target: "_blank",
          paste_as_text: true,
          paste_remove_styles: true,
          paste_remove_spans: true,
          paste_preprocess: (plugin, args) => {
            args.content = args.content.replace(
              /style="[^"]*font-family:[^";]*[^"]*"/g,
              ""
            );
            args.content = args.content.replace(
              /<span[^>]*class="mceBookmark"[^>]*>.*?<\/span>/g,
              ""
            );
          },
          branding: false,
          content_style: "body { font-family: inherit; }",
          content_css: "",
          style_formats: [],
        }}
        onBlur={onBlur}
      />

      <Typography color="error">
        {t("Note")}: {t("Text length should be between 5–600 characters.")}
      </Typography>

      {error && helperText && (
        <FormHelperText error sx={{ pl: 2 }}>
          {helperText}
        </FormHelperText>
      )}
    </Box>
  );
};

export default GlobalEditor;
