import React, { useRef, useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import FormHelperText from "@mui/material/FormHelperText";
import { Editor } from "@tinymce/tinymce-react";

import { TINYMCE_SCRIPT_URL } from "@/lib/apiConstant";

const GlobalEditor = ({ value, onChange, onBlur, error }) => {
  const editorRef = useRef(null);
  const [isErrorOpen, setIsErrorOpen] = useState(false);

  const handleCloseAlert = () => {
    setIsErrorOpen(false);
  };

  return (
    <Box>
      {isErrorOpen && (
        <Alert
          onClose={handleCloseAlert}
          severity="error"
          variant="filled"
          sx={{ marginBottom: "5px" }}
        >
          External image URLs are not allowed. Please use the Vikaspedia upload
          feature.
        </Alert>
      )}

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
          images_dataimg_filter: (img) => {
            if (img.src.startsWith("data:")) {
              setIsErrorOpen(true);
              return false;
            }
            return true;
          },
          plugins: [
            "autolink",
            "media",
            "lists",
            "link",
            "charmap",
            "preview",
            "searchreplace",
            "visualblocks",
            "code",
            "fullscreen",
            "insertdatetime",
            "table",
            "wordcount",
            "autoresize",
            "accordion",
            "emoticons",
            "directionality",
          ],
          toolbar: [
            "sliding",
            "fullscreen",
            "undo",
            "redo",
            "blocks",
            "formatselect",
            "bold",
            "italic",
            "forecolor",
            "alignleft",
            "aligncenter",
            "alignright",
            "alignjustify",
            "bullist",
            "numlist",
            "outdent",
            "indent",
            "removeformat",
            "code",
            "searchreplace",
            "quickbars",
            "charmap",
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
          setup: (editor) => {
            editor.on("BeforeSetContent", (e) => {
              const imgTagPattern = /<img[^>]*src=["']([^"']*)["'][^>]*>/gi;
              let isInvalidImageFound = false;

              e.content = e.content.replace(imgTagPattern, (match, src) => {
                if (
                  !(
                    src.startsWith("http://10.244.2.215:8099") ||
                    src.startsWith("https://static.vikaspedia.in")
                  )
                ) {
                  isInvalidImageFound = true;
                  return "";
                }
                return match;
              });

              if (isInvalidImageFound) {
                e.preventDefault();
                setIsErrorOpen(true);
                editor.setContent(e.content);
              }
            });
          },
          branding: false,
          content_style: "body { font-family: inherit; }",
          content_css: "",
          style_formats: [],
        }}
        onBlur={onBlur}
      />

      {error && (
        <FormHelperText error sx={{ pl: 2 }}>
          {error}
        </FormHelperText>
      )}
    </Box>
  );
};

export default GlobalEditor;
