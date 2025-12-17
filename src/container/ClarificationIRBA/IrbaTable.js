"use client";
import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Grid,
  styled,
  tableCellClasses,
  TableCell,
  TablePagination,
  TableFooter,
  TextField,
  FormControl,
  InputLabel,
  Select,
  OutlinedInput,
  MenuItem,
  Checkbox,
  ListItemText,
  InputAdornment,
  ToggleButton,
  Box,
  Typography,
  ToggleButtonGroup,
  Stack,
  Pagination,
} from "@mui/material";
import dayjs from "dayjs";
import { useRouter } from "next/router";
import routes from "@/utils/routes";
import { useAuth } from "@/context/AuthContext";
import { useDispatch } from "react-redux";
import {
  getAssignedInstitutes,
  statusForAssignedInstitutes,
} from "@/lib/axiosApiServices";
import { setLoader } from "@/store/uiHelperSlice";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import {
  clearClarificationData,
  clearIrbainstitutionData,
  setIrbainstitutionData,
} from "@/store/irbaClarificationSlice";
import { STATUS_INSTITUTE } from "@/components/Clarification/clarificationConstants";
import { useTranslation } from "react-i18next";
import { useMemo } from "react";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#EBEAEA",
    color: "#606060",
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
    color: "#000",
    fontWeight: "600",
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: "#F2F5FB",
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

const TypeButton = styled(ToggleButton)({
  borderRadius: "8px !important",
  border: "none !important",
  textTransform: "capitalize",
  fontWeight: "500",
  padding: "6px 24px",
  backgroundColor: "#E0E7FF",
  color: "#3730a3",
  "&.Mui-selected": {
    backgroundColor: "#1e3a8a !important",
    color: "#FFFFFF !important",
    "&:hover": {
      backgroundColor: "#172554",
    },
  },
  "&:hover": {
    backgroundColor: "#C7D2FE",
  },
});

// 2. Green Style for "In Progress"
const GreenStatusButton = styled(ToggleButton)({
  borderRadius: "8px !important",
  border: "none !important",
  textTransform: "capitalize",
  fontWeight: "500",
  padding: "6px 24px",
  backgroundColor: "#198754",
  color: "#FFF",
  "&.Mui-selected": {
    backgroundColor: "#198754 !important",
    color: "#bbf7d0 !important",
    "&:hover": {
      backgroundColor: "#14532d",
    },
  },
  "&:hover": {
    backgroundColor: "#bbf7d0",
    color: "#000",
  },
});

// 3. Yellow Style for "Assigned"
const YellowStatusButton = styled(ToggleButton)({
  borderRadius: "8px !important",
  border: "none !important",
  textTransform: "capitalize",
  fontWeight: "500",
  padding: "6px 24px",
  backgroundColor: "#FEF3C7", // Light Amber
  color: "#B45309", // Dark Amber Text
  "&.Mui-selected": {
    backgroundColor: "#FFC107 !important", // Amber 500
    color: "#FFFFFF !important",
    "&:hover": {
      backgroundColor: "#D97706",
    },
  },
  "&:hover": {
    backgroundColor: "#FDE68A",
  },
});

const SwitchContainer = styled(Box, {
  shouldForwardProp: (prop) => prop !== "containerColor",
})(({ containerColor }) => ({
  display: "inline-flex",
  backgroundColor: containerColor,
  borderRadius: "8px",
  padding: "4px",
  gap: "4px",
  cursor: "pointer",
  userSelect: "none",
  transition: "background-color 0.3s ease",
}));

const SwitchOption = styled(Box, {
  shouldForwardProp: (prop) =>
    prop !== "active" && prop !== "activeColor" && prop !== "textColor",
})(({ active, activeColor, textColor }) => ({
  padding: "6px 20px",
  borderRadius: "6px",
  fontSize: "0.875rem",
  fontWeight: "600",
  textTransform: "capitalize",
  transition: "all 0.2s ease-in-out",
  color: active ? "#FFFFFF" : textColor,
  backgroundColor: active ? activeColor : "transparent",
  boxShadow: active ? "0px 2px 4px rgba(0,0,0,0.1)" : "none",
  "&:hover": {
    backgroundColor: !active && "rgba(255,255,255,0.5)",
  },
}));

const CustomSwitch = ({
  options,
  value,
  onChange,
  containerColor,
  activeButtonColor,
  textColor,
}) => {
  return (
    <SwitchContainer containerColor={containerColor}>
      {options && options.length > 0 ? (
        options.map((option) => (
          <SwitchOption
            key={option}
            active={value === option}
            activeColor={activeButtonColor}
            textColor={textColor}
            onClick={() => onChange(option)}
          >
            {option === "IN_PROGRESS" ? "In Progress" : option}
          </SwitchOption>
        ))
      ) : (
        <SwitchOption
          active={false}
          activeColor={activeButtonColor}
          textColor={textColor}
        >
          Loading...
        </SwitchOption>
      )}
    </SwitchContainer>
  );
};

const IrbaTable = () => {
  const { userInfo } = useAuth();
  const { t } = useTranslation();
  const [institutesData, setInstitutesData] = useState(null);
  const { notify } = useNotifier();
  const dispatch = useDispatch();

  const router = useRouter();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchText, setSearchText] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  const typeOptions = useMemo(
    () =>
      [...new Set(institutesData?.data?.map((i) => i.orgType))].filter(Boolean),
    [institutesData]
  );

  // const statusOptions = useMemo(
  //   () =>
  //     [...new Set(institutesData?.data?.map((i) => i.status))].filter(Boolean),
  //   [institutesData]
  // );
  const statusOptions = useMemo(
    () =>
      [...new Set(institutesData?.data?.map((i) => i.status))]
        .filter(Boolean)
        .sort(),
    [institutesData]
  );

  useEffect(() => {
    if (typeOptions.length > 0 && !selectedType) {
      const defaultType = typeOptions.includes("College")
        ? "College"
        : typeOptions[0];
      setSelectedType(defaultType);
    }
  }, [typeOptions, selectedType]);

  useEffect(() => {
    if (statusOptions.length > 0 && !selectedStatus) {
      const assignedOption = statusOptions.find((s) =>
        s.toUpperCase().includes("ASSIGNED")
      );
      setSelectedStatus(assignedOption || statusOptions[0]);
    }
  }, [statusOptions, selectedStatus]);

  const typeTheme = {
    container: "#E0E7FF",
    active: "#1e3a8a",
    text: "#4338ca",
  };

  const getStatusTheme = () => {
    if (selectedStatus && selectedStatus.toUpperCase().includes("ASSIGNED")) {
      return {
        container: "#D1FAE5", // Green container
        active: "#198754", // Green active button
        text: "#065f46", // Green text
      };
    } else {
      return {
        container: "#FEF3C7", // Yellow/Amber container
        active: "#FFC107", // Yellow/Amber active button
        text: "#B45309", // Yellow/Amber text
      };
    }
  };

  const statusTheme = getStatusTheme();

  const handleChangePage = (event, value) => {
    setPage(value - 1);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); // Reset to the first page when rows per page changes
  };

  function routingCheck(institution) {
    switch (institution?.orgType) {
      case "College":
        dispatch(setIrbainstitutionData(institution));
        router.push(routes?.COORDINATOR_CLARIFICATION_COLLEGE);

        break;
      case "University":
        dispatch(setIrbainstitutionData(institution));
        router.push(routes?.COORDINATOR_CLARIFICATION_UNIVERSITY);

        break;
      default:
        notify({
          message: "Warning: Check your inputs.",
          variant: "warning",
        });
        break;
    }
  }

  const handleView = (institution) => {
    if (institution?.status === STATUS_INSTITUTE?.ASSIGNED) {
      dispatch(setLoader(true));
      statusForAssignedInstitutes(
        institution?.instituteId,
        STATUS_INSTITUTE?.REVIEW
      )
        .then((res) => {
          if (res) {
            notify({
              message: `${res?.message}`,
              variant: "success",
              anchorOrigin: {
                vertical: "top",
                horizontal: "center",
              },
            });
            initFetch(institution);
          }
        })
        .catch((err) => {
          notify({
            message: ` ${
              err?.response?.data?.message ||
              err?.message ||
              "An unexpected server error occurred."
            }`,
            variant: "error",
            anchorOrigin: {
              vertical: "top",
              horizontal: "center",
            },
          });
        })
        .finally(() => {
          dispatch(setLoader(false));
        });
    } else {
      routingCheck(institution);
    }
  };
  const filteredData =
    institutesData?.data?.filter((institution) => {
      const search = searchText.toLowerCase();

      const matchesSearch =
        institution?.aisheId?.toLowerCase().includes(search) ||
        institution?.firstName?.toLowerCase().includes(search);

      // const matchesType =
      //   selectedType.length === 0 ||
      //   selectedType.includes(institution?.orgType);

      // const matchesStatus =
      //   selectedStatus.length === 0 ||
      //   selectedStatus.includes(institution?.status);

      // Type: Exact match against the Dynamic Option
      const matchesType = selectedType
        ? institution?.orgType === selectedType
        : true;

      // Status: Exact match against the Dynamic Option
      const matchesStatus = selectedStatus
        ? institution?.status === selectedStatus
        : true;

      return matchesSearch && matchesType && matchesStatus;
    }) || [];

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
  };
  const handleStatusChange = (event) => {
    const { value } = event.target;
    setSelectedStatus(typeof value === "string" ? value.split(",") : value);
  };

  const handleTypeChange = (event) => {
    const { value } = event.target;
    setSelectedType(typeof value === "string" ? value.split(",") : value);
  };

  const initFetch = (institution = null) => {
    dispatch(setLoader(true));
    getAssignedInstitutes(userInfo?.subId)
      .then((res) => {
        if (res) {
          setInstitutesData(res);

          if (institution && res?.data?.length > 0) {
            const updatedInstitution = res?.data.find(
              (el) =>
                el.instituteId === institution?.instituteId &&
                el.status === STATUS_INSTITUTE.INPROGRESS
            );

            if (updatedInstitution) {
              routingCheck(updatedInstitution);
            }
          }
        }
      })
      .catch((err) => {
        notify({
          message: ` ${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  useEffect(() => {
    if (userInfo?.subId) {
      dispatch(setLoader(true));
      dispatch(clearClarificationData());
      dispatch(clearIrbainstitutionData());
      initFetch();
    }
  }, [userInfo]);

  const emptyRows =
    page > 0
      ? Math.max(
          0,
          (1 + page) * rowsPerPage - (institutesData?.data?.length || 0)
        )
      : 0;

  const pageCount = Math.ceil(filteredData.length / rowsPerPage);
  return (
    <TableContainer>
      <Paper sx={{ borderRadius: 2, mt: 2 }}>
        <Grid container spacing={2} sx={{ p: 2 }}>
          <TextField
            fullWidth
            label={t("Search")}
            variant="outlined"
            value={searchText}
            onChange={handleSearchChange}
            placeholder={t("Search by AISHE ID, Institute Name")}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchOutlinedIcon sx={{ color: "#8E8E8E" }} />
                </InputAdornment>
              ),
            }}
            sx={{
              mb: 3,
              maxWidth: 400,
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
              },
            }}
          />
          {/* <FormControl sx={{ minWidth: 200 }}>
            <InputLabel id="type-multi-select-label">{t("Type")}</InputLabel>
            <Select
              labelId="type-multi-select-label"
              multiple
              value={selectedType}
              onChange={handleTypeChange}
              input={<OutlinedInput label="Institute Type" />}
              renderValue={(selected) => selected.join(", ")}
            >
              {typeOptions.map((type) => (
                <MenuItem key={type} value={type}>
                  <Checkbox checked={selectedType.includes(type)} />
                  <ListItemText primary={type} />
                </MenuItem>
              ))}
            </Select>
          </FormControl> */}
          {/* <Grid item xs={12} md={3}>
            <Box
              sx={{ mt: -0.5 }}
              display="flex"
              flexDirection="column"
              gap={0.5}
            >
              <Typography
                variant="caption"
                fontWeight="bold"
                color="textSecondary"
              >
                Type:
              </Typography>
              <ToggleButtonGroup
                value={selectedType}
                onChange={handleTypeChange}
                aria-label="institute type"
                sx={{ display: "flex", gap: 0.5 }}
              >
                {typeOptions.length > 0 ? (
                  typeOptions.map((type) => (
                    <TypeButton key={type} value={type}>
                      {type}
                    </TypeButton>
                  ))
                ) : (
                  <>
                    <TypeButton value="College">College</TypeButton>
                    <TypeButton value="University">University</TypeButton>
                  </>
                )}
              </ToggleButtonGroup>
            </Box>
          </Grid> */}

          {/* <FormControl sx={{ minWidth: 200 }}>
            <InputLabel id="status-multi-select-label">
              {t("Status")}
            </InputLabel>
            <Select
              labelId="status-multi-select-label"
              multiple
              value={selectedStatus}
              onChange={handleStatusChange}
              input={<OutlinedInput label="Institute Status" />}
              renderValue={(selected) => selected.join(", ")}
            >
              {statusOptions.map((status) => (
                <MenuItem key={status} value={status}>
                  <Checkbox checked={selectedStatus.includes(status)} />
                  <ListItemText primary={status} />
                </MenuItem>
              ))}
            </Select>
          </FormControl> */}
          {/* <Grid item xs={12} md={3}>
            <Box
              sx={{ mt: -0.5 }}
              display="flex"
              flexDirection="column"
              gap={0.5}
            >
              <Typography
                variant="caption"
                fontWeight="bold"
                color="textSecondary"
              >
                Status:
              </Typography>
              <ToggleButtonGroup
                value={selectedStatus}
                onChange={handleStatusChange}
                aria-label="institute status"
                sx={{ display: "flex", gap: 0.5 }}
              >
                {statusOptions.length > 0 ? (
                  statusOptions.map((status) => {
                    // Check if status is Assigned to apply Yellow theme
                    if (status?.toUpperCase().includes("ASSIGNED")) {
                      return (
                        <YellowStatusButton key={status} value={status}>
                          {status}
                        </YellowStatusButton>
                      );
                    }
                    // Default to Green for other statuses (In Progress, etc)
                    return (
                      <GreenStatusButton key={status} value={status}>
                        {status === "IN_PROGRESS" ? "In Progress" : status}
                      </GreenStatusButton>
                    );
                  })
                ) : (
                  <>
                    <YellowStatusButton value="Assigned">
                      Assigned
                    </YellowStatusButton>
                    <GreenStatusButton value="IN_PROGRESS">
                      In Progress
                    </GreenStatusButton>
                  </>
                )}
              </ToggleButtonGroup>
            </Box>
          </Grid> */}
          {/* 2. Type Switch */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
            <Typography
              variant="caption"
              fontWeight="bold"
              sx={{ color: "#000" }}
            >
              Type:
            </Typography>
            <CustomSwitch
              options={typeOptions}
              value={selectedType}
              onChange={setSelectedType}
              containerColor={typeTheme.container}
              activeButtonColor={typeTheme.active}
              textColor={typeTheme.text}
            />
          </Box>

          {/* 3. Status Switch */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
            <Typography
              variant="caption"
              fontWeight="bold"
              sx={{ color: "#000" }}
            >
              Status:
            </Typography>
            <CustomSwitch
              options={statusOptions}
              value={selectedStatus}
              onChange={setSelectedStatus}
              containerColor={statusTheme.container}
              activeButtonColor={statusTheme.active}
              textColor={statusTheme.text}
            />
          </Box>
        </Grid>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <StyledTableCell>{t("Number")}</StyledTableCell>
              <StyledTableCell>{t("Aishe_ID")}</StyledTableCell>
              <StyledTableCell>{t("Institute_Name")}</StyledTableCell>
              <StyledTableCell>{t("Institute_Type")}</StyledTableCell>
              <StyledTableCell>{t("Assign_Date")}</StyledTableCell>
              {/* <StyledTableCell>{t("Due_Date")}</StyledTableCell> */}
              <StyledTableCell>{t("Status")}</StyledTableCell>
              <StyledTableCell>{t("Actions")}</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {institutesData && institutesData?.data?.length > 0 ? (
              filteredData
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((institution, index) => (
                  <StyledTableRow key={institution?.instituteId}>
                    <StyledTableCell>
                      {" "}
                      {page * rowsPerPage + index + 1}
                    </StyledTableCell>
                    <StyledTableCell>{institution?.aisheId}</StyledTableCell>
                    <StyledTableCell>{institution?.firstName}</StyledTableCell>
                    <StyledTableCell>{institution?.orgType}</StyledTableCell>
                    <StyledTableCell>
                      {dayjs(institution?.assignmentDate).format(
                        "DD/MM/YYYY, hh:mm A"
                      )}
                    </StyledTableCell>
                    {/* <StyledTableCell>
                  {dayjs(institution?.dueDate).format("DD/MM/YYYY, hh:mm A")}
                </StyledTableCell> */}
                    {/* <StyledTableCell>
                      {institution?.status === "IN_PROGRESS"
                        ? "IN PROGRESS"
                        : institution?.status}
                    </StyledTableCell> */}
                    <StyledTableCell>
                      <Box
                        component="span"
                        sx={{
                          color:
                            institution?.status === "IN_PROGRESS"
                              ? "#FFC107"
                              : institution?.status === "ASSIGNED"
                              ? "#198754"
                              : "inherit",
                          fontWeight:
                            institution?.status === "IN_PROGRESS" ||
                            institution?.status === "ASSIGNED"
                              ? 600
                              : 400,
                        }}
                      >
                        {institution?.status === "IN_PROGRESS"
                          ? "IN PROGRESS"
                          : institution?.status}
                      </Box>
                    </StyledTableCell>
                    <StyledTableCell>
                      <Grid container spacing={1}>
                        <Grid size={12}>
                          <Button
                            sx={{ borderRadius: 2, boxShadow: "none" }}
                            variant={
                              institution?.status !== STATUS_INSTITUTE?.ASSIGNED
                                ? "contained"
                                : "outlined"
                            }
                            size="medium"
                            color={
                              institution?.status === STATUS_INSTITUTE?.ASSIGNED
                                ? "info"
                                : institution?.status ===
                                  STATUS_INSTITUTE?.INPROGRESS
                                ? "warning"
                                : "success"
                            }
                            onClick={() => {
                              handleView(institution);
                            }}
                          >
                            {institution?.status === STATUS_INSTITUTE?.ASSIGNED
                              ? t("Review")
                              : institution?.status ===
                                STATUS_INSTITUTE?.INPROGRESS
                              ? t("Check")
                              : t("View")}
                          </Button>
                        </Grid>
                      </Grid>
                    </StyledTableCell>
                  </StyledTableRow>
                ))
            ) : (
              <TableRow>
                <StyledTableCell colSpan={8} align="center">
                  {t("Institutes are not yet assigned")}
                </StyledTableCell>
              </TableRow>
            )}
            {emptyRows > 0 && (
              <TableRow style={{ height: 41 * emptyRows }}>
                <TableCell colSpan={7} />
              </TableRow>
            )}
          </TableBody>
          {/* <TableFooter>
            <TableRow>
              <TablePagination
                rowsPerPageOptions={[5, 10, 25, { label: "All", value: -1 }]}
                colSpan={7}
                count={filteredData.length || 0}
                rowsPerPage={rowsPerPage}
                page={page}
                SelectProps={{
                  inputProps: {
                    "aria-label": "rows per page",
                  },
                  native: true,
                }}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
              />
            </TableRow>
          </TableFooter> */}
        </Table>
        <Box
          sx={{
            borderTop: "2px solid #EBEAEA",
            // Matches the shadow/radius style from your reference
            // boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.3)",
            // If you want it to look exactly like a footer card, keep p:2
            p: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography variant="body2" color="text.secondary">
              {filteredData.length > 0
                ? `Showing ${Math.min(
                    filteredData.length,
                    page * rowsPerPage + 1
                  )} - ${Math.min(
                    filteredData.length,
                    (page + 1) * rowsPerPage
                  )} of ${filteredData.length}`
                : "No data"}
            </Typography>
          </Box>

          <Stack direction="row" spacing={2} alignItems="center">
            <Pagination
              count={pageCount}
              page={page + 1}
              onChange={handleChangePage}
              shape="rounded"
              variant="outlined"
              color="primary"
            />

            <FormControl size="small" sx={{ minWidth: 80 }}>
              <InputLabel id="rows-per-page-label">Rows</InputLabel>
              <Select
                labelId="rows-per-page-label"
                value={rowsPerPage}
                label="Rows"
                onChange={handleChangeRowsPerPage}
              >
                <MenuItem value={5}>5</MenuItem>
                <MenuItem value={10}>10</MenuItem>
                <MenuItem value={25}>25</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </Box>
      </Paper>
    </TableContainer>
  );
};

export default IrbaTable;
