import React, { useEffect, useState } from "react";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import Box from "@mui/system/Box";
import UniversityForm from "../UniversityForm";
import { useAuth } from "@/context/AuthContext";
import { getIsarHeiResponse, getIsarHeiSummary } from "@/lib/axiosApiServices";
import Grid from "@mui/system/Grid";
import { useTranslation } from "react-i18next";
import TableContainer from "@mui/material/TableContainer";
import Table from "@mui/material/Table";
import Paper from "@mui/material/Paper";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";

let data = {
  a: {
    1: {
      questions: {
        1.3: {
          questionId: "1.3",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: false,
            reviewer2Message: "Please clarify 3",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        1.5: {
          questionId: "1.5",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: false,
            reviewer2Message: "Please clarify 3",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        1.6: {
          questionId: "1.6",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: false,
            reviewer2Message: "Please clarify 3",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        1.7: {
          questionId: "1.7",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: false,
            reviewer2Message: "Please clarify 3",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        1.8: {
          questionId: "1.8",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: false,
            reviewer2Message: "Please clarify 3",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
      },
    },
    2: {
      questions: {
        2.1: {
          questionId: "2.1",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        2.2: {
          questionId: "2.2",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: true,
            reviewer2Message: "Plase Submit Validate Details",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        2.3: {
          questionId: "2.3",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: false,
            reviewer2Message: "Plase Submit Validate Details",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
      },
    },
    3: {
      questions: {
        3.1: {
          questionId: "3.1",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        3.2: {
          questionId: "3.2",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        3.3: {
          questionId: "3.3",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: false,
            reviewer2Message: "i Want proper Documenet ?",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        3.4: {
          questionId: "3.4",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        3.5: {
          questionId: "3.5",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: false,
            reviewer2Message: "i Want proper Documenet ?",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        3.6: {
          questionId: "3.6",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
      },
      status: {
        reviewer1: "not-started",
        reviewer2: "not-started",
      },
    },
    4: {
      questions: {
        4.1: {
          questionId: "4.1",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: false,
            reviewer2Message: "i Want proper Documenet ?",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        4.2: {
          questionId: "4.2",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: false,
            reviewer2Message: "i Want proper Documenet ?",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        4.3: {
          questionId: "4.3",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: false,
            reviewer2Message: "i Want proper Documenet ?",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
      },
      status: {
        reviewer1: "not-started",
        reviewer2: "not-started",
      },
    },
  },
  b: {
    5: {
      questions: {
        5.1: {
          questionId: "5.1",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        5.2: {
          questionId: "5.2",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: false,
            reviewer2Message: "i Want proper Documenet ?",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        5.3: {
          questionId: "5.3",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        5.4: {
          questionId: "5.4",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: false,
            reviewer2Message: "i Want proper Documenet ?",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        5.5: {
          questionId: "5.5",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        5.6: {
          questionId: "5.6",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        5.7: {
          questionId: "5.7",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
      },
      status: {
        reviewer1: "not-started",
        reviewer2: "not-started",
      },
    },
    6: {
      questions: {
        6.1: {
          questionId: "6.1",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        6.2: {
          questionId: "6.2",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        6.3: {
          questionId: "6.3",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        6.4: {
          questionId: "6.4",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        6.5: {
          questionId: "6.5",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        6.6: {
          questionId: "6.6",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
      },
      status: {
        reviewer1: "not-started",
        reviewer2: "not-started",
      },
    },
    7: {
      questions: {
        7.1: {
          questionId: "7.1",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        7.2: {
          questionId: "7.2",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        7.3: {
          questionId: "7.3",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        7.4: {
          questionId: "7.4",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        7.5: {
          questionId: "7.5",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        7.6: {
          questionId: "7.6",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        7.7: {
          questionId: "7.7",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        7.8: {
          questionId: "7.8",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        7.9: {
          questionId: "7.9",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        "7.10": {
          questionId: "7.10",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
      },
      status: {
        reviewer1: "not-started",
        reviewer2: "not-started",
      },
    },
  },
  c: {
    8: {
      questions: {
        8.1: {
          questionId: "8.1",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        8.2: {
          questionId: "8.2",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        8.3: {
          questionId: "8.3",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        8.4: {
          questionId: "8.4",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
      },
      status: {
        reviewer1: "not-started",
        reviewer2: "not-started",
      },
    },
    9: {
      questions: {
        9.1: {
          questionId: "9.1",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        9.2: {
          questionId: "9.2",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        9.3: {
          questionId: "9.3",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        9.4: {
          questionId: "9.4",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        9.5: {
          questionId: "9.5",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        9.6: {
          questionId: "9.6",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        9.7: {
          questionId: "9.7",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
      },
      status: {
        reviewer1: "not-started",
        reviewer2: "not-started",
      },
    },
    10: {
      questions: {
        10.1: {
          questionId: "10.1",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        10.2: {
          questionId: "10.2",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        10.3: {
          questionId: "10.3",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
        10.4: {
          questionId: "10.4",
          review1: {
            reviewer1Decision: null,
            reviewer1Message: "",
          },
          review2: {
            reviewer2Decision: null,
            reviewer2Message: "",
          },
          clarification: {
            heiResponse: "",
            reviewer2JustificationMessage: "",
          },
        },
      },
      status: {
        reviewer1: "not-started",
        reviewer2: "not-started",
      },
    },
  },
};

function CalrificationIsarPage() {
  const { t } = useTranslation();

  const [initialValues, setInitialValues] = useState({});

  const { userInfo } = useAuth();

  const [heiData, setHeiData] = useState({});

  const getDataCalrificationHei = async () => {
    try {
      const res = await getIsarHeiResponse(userInfo?.instituteId);
      setHeiData(res?.data);
    } catch (error) {
      console.error(error);
    }
  };

  const getSummaryData = async () => {
    try {
      const res = await getIsarHeiSummary(userInfo?.instituteId);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getDataCalrificationHei();
    getSummaryData();
  }, []);

  return (
    <Grid container direction={"column"}>
      <Grid item>
        <Typography variant="h5">
          {t("Clarifications requested by Reviewr")}
        </Typography>
      </Grid>

      <Grid item>
        <TableContainer component={Paper} sx={{ mt: 2 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>S.NO</TableCell>
                <TableCell>Created At</TableCell>
                <TableCell>Updated At</TableCell>
                <TableCell align="center">Action</TableCell>
              </TableRow>
            </TableHead>
          </Table>
        </TableContainer>
      </Grid>

      <Grid item>
        <Box p={3}>
          <Typography variant="h4" gutterBottom>
            ISAR Clarification
          </Typography>
          <Divider />
          <UniversityForm
            disabled={false}
            data={heiData}
            InitialValues={initialValues}
          />
        </Box>
      </Grid>
    </Grid>
  );
}

export default CalrificationIsarPage;
