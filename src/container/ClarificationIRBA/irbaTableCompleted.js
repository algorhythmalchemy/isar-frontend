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

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.success.dark,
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

  return (
    <TableContainer component={Paper}>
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
          sx={{ mb: 3, maxWidth: 400 }}
        />
      </Grid>
      <Table size="small" stickyHeader>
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
        <TableFooter>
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
        </TableFooter>
      </Table>
    </TableContainer>
  );
};

export default IrbaTableCompleted;
