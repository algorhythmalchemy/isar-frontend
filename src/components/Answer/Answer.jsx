"use client";

import { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemText,
  Chip,
  Divider,
  useTheme,
} from "@mui/material";
import { ExpandMore, OpenInNew } from "@mui/icons-material";

export default function Answer({ className, chatMessage }) {
  const theme = useTheme();
  const [expandedItems, setExpandedItems] = useState({});

  const toggleItem = (index) => {
    setExpandedItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const parseMessages = () => {
    if (typeof chatMessage !== "string") {
      return Array.isArray(chatMessage) ? chatMessage : [chatMessage];
    }

    try {
      const parsedJson = JSON.parse(chatMessage);
      console.log("Using JSON parsing for messages:", parsedJson);
      return Array.isArray(parsedJson) ? parsedJson : [parsedJson];
    } catch (initialError) {
      console.log("JSON parsing failed, using manual parsing:", chatMessage);
      return parseManually(chatMessage);
    }
  };

  const parseListContent = (content) => {
    const items = [];
    let currentItem = "";
    let inQuote = false;
    let bracketCount = 0;

    for (let i = 0; i < content.length; i++) {
      const char = content[i];
      if (char === "'" && (i === 0 || content[i - 1] !== "\\")) {
        inQuote = !inQuote;
        currentItem += char;
      } else if (char === "[") {
        bracketCount++;
        currentItem += char;
      } else if (char === "]") {
        bracketCount--;
        currentItem += char;
      } else if (char === "," && !inQuote && bracketCount === 0) {
        items.push(currentItem.trim());
        currentItem = "";
      } else {
        currentItem += char;
      }
    }

    if (currentItem.trim()) {
      items.push(currentItem.trim());
    }

    return items;
  };

  const extractListSections = (content) => {
    const sections = [];
    const remainingContent = content;
    let position = 0;

    while (position < remainingContent.length) {
      const listStart = remainingContent.indexOf("{list=[", position);
      if (listStart === -1) break;

      let bracketCount = 1;
      let currentPos = listStart + 7;
      let contentEnd = currentPos;

      while (currentPos < remainingContent.length && bracketCount > 0) {
        const char = remainingContent[currentPos];
        if (char === "[") bracketCount++;
        if (char === "]") bracketCount--;
        currentPos++;
      }

      if (bracketCount === 0) {
        contentEnd = currentPos - 1;
        const listContent = remainingContent.substring(
          listStart + 7,
          contentEnd
        );

        let title;
        const titleMatch = remainingContent
          .substring(contentEnd + 1)
          .match(/,\s*title=([^}]+)/);
        if (titleMatch) {
          title = titleMatch[1].replace(/['"]/g, "").trim();
          currentPos += titleMatch[0].length;
        }

        const listItems = parseListContent(listContent);
        sections.push({ title, list: listItems });
        position = currentPos;
      } else {
        position = listStart + 1;
      }
    }

    return sections;
  };

  const parseManually = (messageStr) => {
    const structuredMessages = [];

    // Check for text sections
    const textMatches = messageStr.match(/text=\[(.*?)\](?:,\s*type=text)?/);
    if (textMatches && textMatches[1]) {
      const textContent = textMatches[1];
      const cleanedText = textContent.replace(/^['"]|['"]$/g, "");
      const textItems = [cleanedText];
      structuredMessages.push({
        type: "text",
        text: textItems,
      });
    }

    // Check for listOfText
    const listOfTextMatches = messageStr.match(
      /listOfText=\[(\{.*?\})\](?:,\s*type=listOfText)?/s
    );
    if (listOfTextMatches && listOfTextMatches[1]) {
      const listOfTextContent = listOfTextMatches[1];
      const sections = extractListSections(listOfTextContent);
      if (sections.length > 0) {
        structuredMessages.push({
          type: "listOfText",
          listOfText: sections,
        });
      }
    }

    // Handle list sections
    const listMatches = messageStr.match(/list=\[(.*?)\]/);
    if (listMatches && listMatches[1]) {
      const titleMatch = messageStr.match(/title=([^,}]+)/);
      const title = titleMatch
        ? titleMatch[1].trim().replace(/['"]/g, "")
        : undefined;

      if (
        structuredMessages.length > 0 &&
        structuredMessages[0].type === "text"
      ) {
        const listOfTextIndex = structuredMessages.findIndex(
          (msg) => msg.type === "listOfText"
        );

        if (listOfTextIndex >= 0) {
          structuredMessages[listOfTextIndex].listOfText.push({
            title: title,
            list: parseListContent(listMatches[1]),
          });
        } else {
          structuredMessages.push({
            type: "listOfText",
            listOfText: [
              { title: title, list: parseListContent(listMatches[1]) },
            ],
          });
        }
      } else {
        structuredMessages.push({
          type: "list",
          list: parseListContent(listMatches[1]),
          title: title,
        });
      }
    }

    // Extract buttons content
    const buttonsMatches = messageStr.match(/buttons=\[(.*?)\]/);
    if (buttonsMatches && buttonsMatches[1]) {
      structuredMessages.push({
        type: "buttons",
        buttons: parseListContent(buttonsMatches[1]),
      });
    }

    // Extract listItems content
    const listItemsMatches = messageStr.match(/listItems=\[(.*?)\]/);
    if (listItemsMatches && listItemsMatches[1]) {
      const listItemsContent = listItemsMatches[1];
      const listItemsObjects = [];

      const items = listItemsContent.split(/(?<=})\s*,\s*(?={)/);
      for (const item of items) {
        if (!item.trim()) continue;

        const titleMatch = item.match(/title\s*[:=]\s*['"]?([^'",}]+)/);
        const descriptionMatch = item.match(
          /description\s*[:=]\s*['"]?([^'",}]+)/
        );
        const contextPathMatch = item.match(
          /contextPath\s*[:=]\s*['"]?([^'",}]+)/
        );
        const contentIdMatch = item.match(
          /content_id\s*[:=]\s*['"]?([^'",}]+)/
        );

        listItemsObjects.push({
          title: titleMatch
            ? titleMatch[1].trim().replace(/['"]$/, "")
            : undefined,
          description: descriptionMatch
            ? descriptionMatch[1].trim().replace(/['"]$/, "")
            : undefined,
          contextPath: contextPathMatch
            ? contextPathMatch[1].trim().replace(/['"]$/, "")
            : undefined,
          content_id: contentIdMatch
            ? contentIdMatch[1].trim().replace(/['"]$/, "")
            : undefined,
        });
      }

      const titleMatch = messageStr.match(/title=([^,}]+)/);
      structuredMessages.push({
        type: "listItems",
        listItems: listItemsObjects,
        title: titleMatch ? titleMatch[1].trim() : undefined,
      });
    }

    // Handle special case for buttons
    if (structuredMessages.length === 0) {
      const typeMatch = messageStr.match(/type=(\w+)/);
      const messageType = typeMatch ? typeMatch[1] : "";

      if (messageType === "buttons") {
        const openBracketIndex = messageStr.indexOf("[");
        const closeBracketIndex = messageStr.lastIndexOf("]");

        if (openBracketIndex !== -1 && closeBracketIndex !== -1) {
          const fullContent = messageStr.substring(
            openBracketIndex + 1,
            closeBracketIndex
          );
          const buttons = fullContent
            .split(",")
            .map((btn) => btn.trim())
            .filter((btn) => btn.length > 0 && !btn.includes("type="));

          if (buttons.length > 0) {
            structuredMessages.push({
              type: "buttons",
              buttons: buttons,
            });
          }
        }
      }
    }

    // Fallback to plain text
    if (structuredMessages.length === 0) {
      structuredMessages.push({
        type: "text",
        text: [messageStr],
      });
    }

    console.log("Created manual structure:", structuredMessages);
    return structuredMessages;
  };

  const renderers = {
    text: (message, key) => (
      <Box key={key} sx={{ mb: 2 }}>
        {(Array.isArray(message.text) ? message.text : [message.text || ""])
          .filter(
            (text) =>
              typeof text === "string" &&
              !text.includes("_") &&
              !text.includes("Default Fallback Intent")
          )
          .map((text, i) => (
            <Paper
              key={i}
              sx={{
                p: 2,
                mb: 1,
                bgcolor: "background.paper",
                borderLeft: "4px solid",
                borderLeftColor: "white.main",
              }}
            >
              <Typography variant="body2" fontWeight="600" color="text.primary">
                {text}
              </Typography>
            </Paper>
          ))}
      </Box>
    ),

    listOfText: (message, key) => (
      <Box key={key} sx={{ mb: 3 }}>
        {message.listOfText.map((section, sectionIndex) => (
          <Paper
            key={sectionIndex}
            sx={{
              p: 2,
              mb: 2,
              bgcolor: "background.paper",
              borderTop: "2px solid",
              borderTopColor: "white.200",
            }}
          >
            {section.title && (
              <Paper sx={{ p: 1.5, mb: 2, bgcolor: "white", borderRadius: 1 }}>
                <Typography
                  variant="subtitle2"
                  fontWeight="600"
                  color="white.700"
                >
                  {section.title}
                </Typography>
              </Paper>
            )}
            {Array.isArray(section.list) && (
              <List dense>
                {section.list
                  .filter(
                    (item) => item && item !== "-1" && !item.includes("--")
                  )
                  .map((item, itemIndex) => (
                    <ListItem key={itemIndex} sx={{ py: 0.5 }}>
                      <ListItemText
                        primary={item}
                        primaryTypographyProps={{
                          variant: "body2",
                          color: "text.primary",
                        }}
                      />
                    </ListItem>
                  ))}
              </List>
            )}
          </Paper>
        ))}
      </Box>
    ),

    list: (message, key) => (
      <Paper
        key={key}
        sx={{
          p: 2,
          mb: 2,
          bgcolor: "background.paper",
          borderTop: "2px solid",
          borderTopColor: "white.200",
        }}
      >
        {message.title && (
          <Paper sx={{ p: 1.5, mb: 2, bgcolor: "white", borderRadius: 1 }}>
            <Typography variant="subtitle2" fontWeight="600" color="white.700">
              {message.title}
            </Typography>
          </Paper>
        )}
        <List dense>
          {message.list
            .filter((item) => item && item !== "-1" && !item.includes("--"))
            .map((item, itemIndex) => (
              <ListItem key={itemIndex} sx={{ py: 0.5 }}>
                <ListItemText
                  primary={item}
                  primaryTypographyProps={{
                    variant: "body2",
                    color: "text.primary",
                  }}
                />
              </ListItem>
            ))}
        </List>
      </Paper>
    ),

    buttons: (message, key) => (
      <Box
        key={key}
        sx={{ display: "flex", flexDirection: "column", gap: 1, my: 2 }}
      >
        {message.buttons.map((buttonText, btnIndex) => (
          <Button
            key={btnIndex}
            variant="outlined"
            sx={{
              justifyContent: "flex-start",
              textAlign: "left",
              borderColor: "white.main",
              color: "white.700",
              "&:hover": {
                bgcolor: "white.main",
                color: "white",
              },
            }}
          >
            {buttonText}
          </Button>
        ))}
      </Box>
    ),

    listItems: (message, key) => (
      <Box key={key} sx={{ mb: 3 }}>
        {message.listItems.map((item, index) => (
          <Accordion key={index} sx={{ mb: 1, bgcolor: "background.paper" }}>
            <AccordionSummary
              expandIcon={<ExpandMore />}
              sx={{
                bgcolor: "white",
                "&:hover": { bgcolor: "grey.50" },
              }}
            >
              <Typography
                variant="subtitle2"
                fontWeight="600"
                color="white.700"
              >
                {item.title}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ bgcolor: "background.default" }}>
              {item.description && (
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 2 }}
                >
                  {item.description}
                </Typography>
              )}
              {item.contextPath && item.contextPath !== "null404" && (
                <Button
                  variant="contained"
                  size="small"
                  sx={{ bgcolor: "white.main" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(item.contextPath, "_blank");
                  }}
                >
                  VIEW SUMMARY
                </Button>
              )}
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    ),
  };

  const renderMessage = (message, index) => {
    if (!message) return null;

    const renderer = renderers[message.type];
    if (
      renderer &&
      (message.type !== "text" || Array.isArray(message.text)) &&
      (message.type !== "list" || Array.isArray(message.list)) &&
      (message.type !== "buttons" || Array.isArray(message.buttons)) &&
      (message.type !== "listOfText" || Array.isArray(message.listOfText)) &&
      (message.type !== "listItems" || Array.isArray(message.listItems))
    ) {
      return renderer(message, index);
    }

    // Fallback renderer
    return (
      <Paper key={index} sx={{ p: 2, mb: 1, bgcolor: "background.paper" }}>
        <Typography variant="body2" color="text.primary">
          Message type: {message.type}, Content: {typeof message}
          {typeof message === "object"
            ? JSON.stringify(message)
            : String(message)}
        </Typography>
      </Paper>
    );
  };

  const messages = parseMessages();

  return (
    <Box className={className} sx={{ bgcolor: "white", p: 2, borderRadius: 2 }}>
      {messages.map(renderMessage)}
    </Box>
  );
}
