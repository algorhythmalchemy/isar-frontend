import React, { useCallback, useEffect } from "react";
import {
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Box,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "../../../context/AuthContext";
import {
  acceptingMentorbyInstituteRequested,
  mentorViewInstituteListRequested,
  rejectingMentorbyInstituteRequested,
} from "../../../store/mentor/mentorThunks";

const ViewRequestedInstitute = () => {
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const { ViewInstituteListRequested } = useSelector((state) => state.mentor);
  const { family_name } = userInfo;
  useEffect(() => {
    if (family_name) {
      dispatch(mentorViewInstituteListRequested(family_name));
    }
  }, [dispatch, family_name]);

  const handleAccepting = useCallback(
    (InstituteId) => {
      dispatch(acceptingMentorbyInstituteRequested(family_name, InstituteId));
    },
    [dispatch],
  );

  const handleReject = useCallback(
    (InstituteId) => {
      dispatch(rejectingMentorbyInstituteRequested(family_name, InstituteId));
    },
    [dispatch],
  );
  return (
    <>
      <Typography variant="h5" gutterBottom>
        View Requested Institute
      </Typography>
      {ViewInstituteListRequested.length > 0 ? (
        <TableContainer component={Paper} elevation={3}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>
                  <b>Institute Type</b>
                </TableCell>
                <TableCell>
                  <b>Institute Name</b>
                </TableCell>
                <TableCell>
                  <b>Institute AisheId</b>
                </TableCell>
                <TableCell>
                  <b>Mobile No</b>
                </TableCell>
                <TableCell>
                  <b>Status</b>
                </TableCell>
                <TableCell>
                  <b>Action</b>
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {ViewInstituteListRequested?.map((inst) => (
                <TableRow key={inst.id}>
                  <TableCell>{inst.basicDetails.institutionType}</TableCell>
                  <TableCell>{inst.basicDetails.nameOfInstitute}</TableCell>
                  <TableCell>{inst.basicDetails.mhrdAisheId}</TableCell>
                  <TableCell>{inst.basicDetails.mobileNo}</TableCell>
                  <TableCell>{inst.status}</TableCell>
                  <TableCell>
                    <Button
                      size="small"
                      variant="contained"
                      color="success"
                      sx={{ mr: 1 }}
                      onClick={() => handleAccepting(inst?.id)}
                    >
                      Accept
                    </Button>
                    <Button
                      size="small"
                      variant="contained"
                      color="error"
                      onClick={() => handleReject(inst?.id)}
                    >
                      Reject
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <>
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Typography>No Data Found for requested </Typography>
          </Box>
        </>
      )}
    </>
  );
};

export default ViewRequestedInstitute;
