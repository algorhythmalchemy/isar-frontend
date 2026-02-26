import Box from "@mui/system/Box";
import Head from "next/head";
import MentorList from "../../../container/ManageMentor/AdminMentor/ManageMentorLlist/MentorList";
import SearchMentorList from "../../../container/ManageMentor/AdminMentor/ManageMentorLlist/SearchMentorList";

const index = () => {
  return (
    <Box>
      <Head>
        <title>View Mentor List</title>
      </Head>
      <SearchMentorList/>
      {/* <MentorList /> */}

    </Box>
  );
};

export default index;
