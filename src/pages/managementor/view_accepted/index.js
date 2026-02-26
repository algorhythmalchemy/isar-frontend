import Box from "@mui/system/Box";
import Head from "next/head";
import ViewAcceptedInstitute from "../../../container/ManageMentor/ViewAcceptedInstitute/ViewAcceptedInstitute";

const index = () => {
  return (
    <Box>
      <Head>
        <title>View Accepted Institute</title>
      </Head>
      <ViewAcceptedInstitute />
    </Box>
  );
};

export default index;
