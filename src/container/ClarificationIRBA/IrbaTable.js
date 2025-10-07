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

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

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
  const [selectedType, setSelectedType] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState([]);

  const typeOptions = useMemo(
    () =>
      [...new Set(institutesData?.data?.map((i) => i.orgType))].filter(Boolean),
    [institutesData]
  );

  const statusOptions = useMemo(
    () =>
      [...new Set(institutesData?.data?.map((i) => i.status))].filter(Boolean),
    [institutesData]
  );

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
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

      const matchesType =
        selectedType.length === 0 ||
        selectedType.includes(institution?.orgType);

      const matchesStatus =
        selectedStatus.length === 0 ||
        selectedStatus.includes(institution?.status);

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

  return (
    <TableContainer component={Paper}>
      <Grid container spacing={2} sx={{ p: 2 }}>
        <TextField
          fullWidth
          label={t("Search")}
          variant="outlined"
          value={searchText}
          onChange={handleSearchChange}
          placeholder={t("Search by AISHE ID, Institute Name")}
          sx={{ mb: 3, maxWidth: 400 }}
        />
        <FormControl sx={{ minWidth: 200 }}>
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
        </FormControl>

        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel id="status-multi-select-label">{t("Status")}</InputLabel>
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
        </FormControl>
      </Grid>
      <Table size="small" stickyHeader>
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
                  <StyledTableCell>
                    {institution?.status === "IN_PROGRESS"
                      ? "IN PROGRESS"
                      : institution?.status}
                  </StyledTableCell>
                  <StyledTableCell>
                    <Grid container spacing={1}>
                      <Grid size={12}>
                        <Button
                          variant={
                            institution?.status !== STATUS_INSTITUTE?.ASSIGNED
                              ? "contained"
                              : "outlined"
                          }
                          size="small"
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
        <TableFooter>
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
        </TableFooter>
      </Table>
    </TableContainer>
  );
};

export default IrbaTable;
