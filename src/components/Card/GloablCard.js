import { Card, Box, Typography, Avatar } from "@mui/material";

export default function GlobalCard({ title, value, icon, iconBg }) {
  return (
    <Card
      sx={{
        width: 220,
        height: 170,
        borderRadius: 3,
        border: "2px solid #0A1D4D",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 2,
        backgroundColor: "#fff",
      }}
    >
      {/* Icon Circle */}
      <Avatar
        sx={{
          bgcolor: iconBg,
          width: 52,
          height: 52,
        }}
      >
        {icon}
      </Avatar>

      {/* Value */}
      <Typography variant="h4" fontWeight={700}>
        {value}
      </Typography>

      {/* Title */}
      <Typography
        variant="body1"
        sx={{ fontWeight: 600, color: "#000", textAlign: "center" }}
      >
        {title}
      </Typography>
    </Card>
  );
}
