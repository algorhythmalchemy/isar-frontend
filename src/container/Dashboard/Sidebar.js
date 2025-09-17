import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  List,
  ListItemButton,
  ListItemText,
  Collapse,
} from "@mui/material";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useRouter } from "next/router";
import { useAuth } from "@/context/AuthContext";
import { getInstitutestatusByType } from "@/lib/axiosApiServices";
import { useTranslation } from "react-i18next";

const Sidebar = ({ items, activeView, setActiveView }) => {
  const [open, setOpen] = useState({});
  const { t } = useTranslation();
  const [currentPath, setCurrentPath] = useState("");
  const routes = useRouter();
  const { pathname } = routes;
  const { roles, userInfo } = useAuth();
  const userRole = userInfo?.instRole?.toLowerCase();
  const [isIsarForm, setIsIsarForm] = useState(false);
  const InstId = userInfo?.instituteId;

  const getInstitutestatusType = async () => {
    try {
      const res = await getInstitutestatusByType(InstId);

      if (res?.status === "accepted" && res?.statusISAR === "new") {
        setIsIsarForm(true);
      }
      if (res?.status === "accepted" && res?.statusISAR === "paid") {
        setIsIsarForm(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (userInfo?.instRole === "hei" && InstId !== undefined) {
      getInstitutestatusType();
    }
  }, [InstId, userInfo?.instRole]);

  // useEffect(() => {
  //   if (InstId !== undefined) {
  //     getInstitutestatusType();
  //   }
  // }, [InstId]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentPath(window.location.pathname);
    }
  }, []);

  useEffect(() => {
    setCurrentPath(pathname);
  }, [pathname]);

  // Filter the sidebar items based on user's role
  const filteredItems = items
    .filter((item) => {
      const allowedRoles = item.roles || [];
      return allowedRoles.includes("all") || allowedRoles.includes(userRole);
    })
    .map((item) => {
      // For accordions, also filter children
      if (item.type === "accordion" && item.children?.length) {
        const filteredChildren = item.children.filter((child) => {
          const childRoles = child.roles || item.roles || [];
          return childRoles.includes("all") || childRoles.includes(userRole);
        });
        return { ...item, children: filteredChildren };
      }
      return item;
    });

  useEffect(() => {
    const activeParent = filteredItems?.find(
      (item) =>
        item.type === "accordion" &&
        item.children.some((child) => child.path === currentPath)
    );

    if (activeParent) {
      setOpen((prev) => ({
        ...prev,
        [activeParent.text]: true,
      }));
    }
  }, [currentPath, items]);

  const handleParentClick = (item) => {
    if (item.type === "accordion") {
      setOpen((prev) => ({ ...prev, [item.text]: !prev[item.text] }));
    } else if (item.type === "text" && item.path) {
      routes.push(item.path);
    }
  };

  const handleChildClick = (childData) => {
    routes.push(childData?.path);
    setCurrentPath(childData?.path);
  };

  return (
    <Paper
      sx={{
        width: "100%",
        minHeight: "100vh",
        bgcolor: "background.paper",
        borderRight: "1px solid #dfe3e8",
      }}
    >
      <List component="nav" sx={{ pt: 2, px: 2 }}>
        {filteredItems
          ?.filter((main) => {
            // only show “Manage ISAR” when isIsarForm is true
            if (main.text === "manage_isar" && isIsarForm) {
              return true;
            }
            // hide “Manage ISAR” when isIsarForm is false
            if (main.text === "manage_isar") {
              return false;
            }

            // show all the other items
            return true;
          })
          .map((item) => {
            const isParentActive =
              item.path === currentPath ||
              (item.type === "accordion" &&
                item.children.some((child) => child.path === currentPath));
            const isOpen = open[item.text];

            return (
              <React.Fragment key={item.text}>
                <ListItemButton
                  onClick={() => handleParentClick(item)}
                  sx={{
                    py: 1.25,
                    borderRadius: 1.5,
                    mb: isOpen ? 1 : 0, // Add space below when open
                    // Match the background style from the image
                    bgcolor:
                      isParentActive || isOpen ? "#F4F6F8" : "transparent",
                    "&:hover": {
                      bgcolor:
                        isParentActive || isOpen ? "#F4F6F8" : "action.hover",
                    },
                  }}
                >
                  <ListItemText
                    // primary={item.text}
                    primary={t(item.text)}
                    // slotProps={{
                    //   primary:{
                    //     typography:{
                    //
                    //     }
                    //   }
                    // }}
                    primaryTypographyProps={{
                      fontWeight: 600,
                      color: "text.primary",
                    }}
                  />
                  {item.type === "accordion" &&
                    (isOpen ? (
                      <KeyboardArrowUpIcon sx={{ color: "text.secondary" }} />
                    ) : (
                      <KeyboardArrowDownIcon sx={{ color: "text.secondary" }} />
                    ))}
                </ListItemButton>
                {item.type === "accordion" && (
                  <Collapse in={isOpen} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                      {/* We need the index to identify the last child */}
                      {item.children.map((child, index) => {
                        const isLastChild = index === item.children.length - 1;
                        // const isActive = activeView === child.text;
                        const isActive = currentPath === child.path;

                        return (
                          <ListItemButton
                            key={child.text}
                            onClick={() => handleChildClick(child)}
                            sx={{
                              pl: 5, // Indentation for the text
                              py: 0.5,
                              // my: 0.9,
                              mx: 2,
                              position: "relative",
                              borderRadius: 1.5,
                              // Style active child to look like the 'Form' item
                              bgcolor: isActive ? "#eff5fcff" : "transparent",
                              border: isActive
                                ? "2px solid #e3ecf7ff"
                                : "2px solid transparent",
                              "&:hover": {
                                bgcolor: isActive
                                  ? "#ffffffff"
                                  : "action.hover",
                              },
                            }}
                          >
                            {/* --- START: The New Curved Line --- */}
                            <Box
                              sx={{
                                position: "absolute",
                                top: 0,
                                left: "16px", // Positioned based on parent padding
                                height: "50%",
                                width: "15px",
                                borderLeft: "1px solid #dfe3e8",
                                borderBottom: "1px solid #dfe3e8",
                                borderBottomLeftRadius: "8px", // This creates the curve!
                              }}
                            />
                            {/* This line continues vertically ONLY if it's NOT the last item */}
                            {!isLastChild && (
                              <Box
                                sx={{
                                  position: "absolute",
                                  top: "50%",
                                  bottom: 0,
                                  left: "16px",
                                  borderLeft: "1px solid #dfe3e8",
                                }}
                              />
                            )}
                            {/* --- END: The New Curved Line --- */}

                            <ListItemText
                              primary={t(child.text)}
                              primaryTypographyProps={{
                                fontWeight: isActive ? "bold" : "normal",
                                // Make inactive text lighter to match 'Clarification'
                                color: isActive
                                  ? "text.primary"
                                  : "text.secondary",
                              }}
                            />
                          </ListItemButton>
                        );
                      })}
                    </List>
                  </Collapse>
                )}
              </React.Fragment>
            );
          })}
      </List>
    </Paper>
  );
};

export default Sidebar;
