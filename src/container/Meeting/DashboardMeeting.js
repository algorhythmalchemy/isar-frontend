import Box from "@mui/material/Box";
import GlobalCard from "../../components/Card/GloablCard";
import GroupsIcon from "@mui/icons-material/Groups";
import PendingIcon from "@mui/icons-material/Pending";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";

const DashboardMeeting = () => {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 4,
        justifyContent: "center",
        flexWrap: "wrap",
        p: 4,
      }}
    >
      <GlobalCard
        title="Total Meetings"
        value="20"
        icon={<GroupsIcon sx={{ color: "#4B5EAA" }} />}
        iconBg="#E6EBFF"
      />


      <GlobalCard
        title="Today's Meetings"
        value="10"
        icon={<CalendarMonthIcon sx={{ color: "#4661E6" }} />}
        iconBg="#EFF2FF"
      />

      <GlobalCard
        title="Schedule Meetings"
        value="4"
        icon={<PendingIcon sx={{ color: "#E8A600" }} />}
        iconBg="#FFF5CC"
      />
      <GlobalCard
        title="Completed Meetings"
        value="6"
        icon={<DoneAllIcon sx={{ color: "#2BB673" }} />}
        iconBg="#E4FFF2"
      />
    </Box>
  );
};

export default DashboardMeeting;
