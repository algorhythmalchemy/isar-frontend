import React, { useState } from "react";
import { useRef, useEffect } from "react";

import {
  Box,
  Grid,
  Typography,
  Paper,
  ToggleButtonGroup,
  ToggleButton,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";
import { heiDashboard } from "../Dashboard/data";
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);
const Coordinator = () => {
  const { cards, barChart } = heiDashboard;
  const chartRef = useRef(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [selectedRange, setSelectedRange] = useState("all");

  const handleRangeChange = (event, newValue) => {
    if (newValue !== null) {
      setSelectedRange(newValue);
    }
  };

  const chartData = {
    labels: barChart.labels,
    datasets: [
      {
        label: "New Registration",
        data: barChart.newRegistration,
        backgroundColor: "#e74c3c",
      },

      {
        label: "Total",
        data: barChart.total,
        backgroundColor: "#9b59b6",
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  useEffect(() => {
    const handleResize = () => {
      if (chartRef.current) {
        chartRef.current.resize();
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <Box sx={{ p: 2 }}>
      <Grid
        container
        spacing={2}
        justifyContent={"center"}
        alignItems={"center"}
      >
        {cards.map((card, index) => (
          <Grid size={{ xs: 12, md: 3 }} key={index}>
            <Paper
              sx={{
                backgroundColor: card.bgColor,
                color: "#fff",
                p: 2,
                minHeight: 100,
              }}
              elevation={3}
            >
              <Typography variant="h5" fontWeight="bold">
                {card.value}
              </Typography>
              <Typography variant="subtitle1">{card.title}</Typography>
              <Typography variant="body2">College: {card.college}</Typography>
              <Typography variant="body2">
                University: {card.university}
              </Typography>
            </Paper>
          </Grid>
        ))}
        <Grid size={{ xs: 12, md: 6 }}>
          <Box mt={4} bgcolor="#e8f0fe" p={2} borderRadius={2}>
            <Typography variant="h6">REGISTRATION</Typography>
            <ToggleButtonGroup
              value={selectedRange}
              exclusive
              onChange={handleRangeChange}
              sx={{ mt: 1 }}
            >
              <ToggleButton value="all">All</ToggleButton>
              <ToggleButton value="today">Today</ToggleButton>
              <ToggleButton value="week">Last Week</ToggleButton>
            </ToggleButtonGroup>
            <Box mt={2} sx={{ height: isMobile ? 150 : 300 }}>
              <Bar ref={chartRef} data={chartData} options={chartOptions} />
            </Box>
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Box mt={4} p={2} bgcolor="#fff8b3" border="1px solid #f1c40f">
            <Typography
              variant="h6"
              color="#c0392b"
              fontWeight="bold"
              align="center"
            >
              NOTIFICATIONS
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Coordinator;
