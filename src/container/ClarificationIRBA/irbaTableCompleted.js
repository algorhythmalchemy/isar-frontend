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
  InputAdornment,
  Box,
  Typography,
  Pagination,
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import dayjs from "dayjs";
import { useRouter } from "next/router";
import routes from "@/utils/routes";
import { useAuth } from "@/context/AuthContext";
import { useDispatch } from "react-redux";
import { getCompletedInstitutes } from "@/lib/axiosApiServices";
import { setLoader } from "@/store/uiHelperSlice";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import {
  clearClarificationData,
  clearIrbainstitutionData,
  setIrbainstitutionData,
} from "@/store/irbaClarificationSlice";
import { STATUS_INSTITUTE } from "@/components/Clarification/clarificationConstants";
import { useTranslation } from "react-i18next";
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

const IrbaTableCompleted = () => {
  const { userInfo } = useAuth();
  const { t } = useTranslation();
  const [institutesData, setInstitutesData] = useState(null);
  const { notify } = useNotifier();
  const dispatch = useDispatch();

  const router = useRouter();

  // --- 2. Add State for Pagination ---
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10); // You can set a default like 5, 10, or 25
  const [searchText, setSearchText] = useState("");

  // --- 3. Create Handlers for Pagination ---
  // const handleChangePage = (event, newPage) => {
  //   setPage(newPage);
  // };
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
    routingCheck(institution);
  };

  const filteredData =
    institutesData?.data?.filter((institution) => {
      const search = searchText.toLowerCase();

      const aisheIdMatch = institution?.aisheId?.toLowerCase().includes(search);
      const nameMatch = institution?.firstName?.toLowerCase().includes(search);
      const typeMatch = institution?.orgType?.toLowerCase().includes(search);

      return aisheIdMatch || nameMatch || typeMatch;
    }) || [];

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
  };

  const initFetch = (institution = null) => {
    dispatch(setLoader(true));
    getCompletedInstitutes(userInfo?.subId)
      .then((res) => {
        if (res) {
          setInstitutesData(res);
          // The rest of your logic remains the same
          if (institution && res?.data?.length > 0) {
            const updatedInstitution = res?.data.find(
              (el) => el.instituteId === institution?.instituteId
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

  // --- Calculate empty rows to avoid layout jumps on the last page ---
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
            placeholder={t(
              "Search by AISHE ID, Institute Name, or Institute Type"
            )}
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
        </Grid>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <StyledTableCell>{t("Number")}</StyledTableCell>
              <StyledTableCell>{t("Aishe_ID")}</StyledTableCell>
              <StyledTableCell>{t("Institute_Name")}</StyledTableCell>
              <StyledTableCell>{t("Institute_Type")}</StyledTableCell>
              <StyledTableCell>{t("Assign_Date")}</StyledTableCell>
              <StyledTableCell>{t("Status")}</StyledTableCell>
              <StyledTableCell>{t("Actions")}</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {institutesData && institutesData?.data?.length > 0 ? (
              // --- 4. Slice the data before mapping ---
              filteredData
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((institution, index) => (
                  <StyledTableRow key={institution?.instituteId}>
                    {/* Calculate the correct row number */}
                    <StyledTableCell>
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
                    <StyledTableCell>
                      {institution?.status === "IN_PROGRESS"
                        ? "IN PROGRESS"
                        : institution?.status}
                    </StyledTableCell>
                    <StyledTableCell>
                      <Grid container spacing={1}>
                        <Grid item size={12}>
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
                {/* Corrected colSpan to match the number of columns */}
                <StyledTableCell colSpan={7} align="center">
                  {t("Institutes are not yet completed")}
                </StyledTableCell>
              </TableRow>
            )}
            {emptyRows > 0 && (
              <TableRow style={{ height: 41 * emptyRows }}>
                <TableCell colSpan={7} />
              </TableRow>
            )}
          </TableBody>
          {/* --- 5. Add the TablePagination component --- */}
          {/* <TableFooter>
            <TableRow>
              <TablePagination
                rowsPerPageOptions={[5, 10, 25, { label: "All", value: -1 }]}
                colSpan={7} // Should match the number of columns
                count={filteredData.length}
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

export default IrbaTableCompleted;
