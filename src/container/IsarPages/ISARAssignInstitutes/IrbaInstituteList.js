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

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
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

const ISARAssignInstitutesTable = () => {
  const { userInfo } = useAuth();
  const { t } = useTranslation();
  const [institutesData, setInstitutesData] = useState(null);
  const { notify } = useNotifier();
  const dispatch = useDispatch();

  const router = useRouter();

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
          initFetch(institution);
        })
        .finally(() => {
          dispatch(setLoader(false));
        });
    } else {
      routingCheck(institution);
    }
  };

  const initFetch = (institution = null) => {
    dispatch(setLoader(true));
    getAssignedInstitutes(userInfo?.subId)
      .then((res) => {
        if (res) {
          setInstitutesData(res);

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

  return (
    <TableContainer component={Paper} sx={{ mt: 4 }}>
      <Table size="small" stickyHeader>
        <TableHead>
          <TableRow>
            <StyledTableCell>{t("Number")}</StyledTableCell>
            <StyledTableCell>{t("Aishe_ID")}</StyledTableCell>
            <StyledTableCell>{t("Institute_Name")}</StyledTableCell>
            <StyledTableCell>{t("Institute_Type")}</StyledTableCell>
            <StyledTableCell>{t("Assign_Date")}</StyledTableCell>
            <StyledTableCell>{t("Due_Date")}</StyledTableCell>
            <StyledTableCell>{t("Status")}</StyledTableCell>
            <StyledTableCell>{t("Actions")}</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {institutesData && institutesData?.data?.length > 0 ? (
            institutesData?.data.map((institution, index) => (
              <StyledTableRow key={institution?.instituteId}>
                <StyledTableCell>{index + 1}</StyledTableCell>
                <StyledTableCell>{institution?.aisheId}</StyledTableCell>
                <StyledTableCell>{institution?.firstName}</StyledTableCell>
                <StyledTableCell>{institution?.orgType}</StyledTableCell>
                <StyledTableCell>
                  {dayjs(institution?.assignmentDate).format(
                    "DD/MM/YYYY, hh:mm A"
                  )}
                </StyledTableCell>
                <StyledTableCell>
                  {dayjs(institution?.dueDate).format("DD/MM/YYYY, hh:mm A")}
                </StyledTableCell>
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
                          : institution?.status === STATUS_INSTITUTE?.INPROGRESS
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
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ISARAssignInstitutesTable;
