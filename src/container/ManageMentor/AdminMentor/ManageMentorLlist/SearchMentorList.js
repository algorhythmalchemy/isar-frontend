"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  TextField,
  List,
  ListItem,
  ListItemText,
  Paper,
  Typography,
  Box,
  CircularProgress,
  InputAdornment,
  IconButton,
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchMentoList,
  ViewApprovedMentors,
} from "../../../../store/mentor/mentorThunks";
import MentorList from "./MentorList";

const SearchMentorList = () => {
  const dispatch = useDispatch();

  const { viewMentorApproved, viewMentorList, loading } = useSelector(
    (state) => state.mentor,
  );

  const [query, setQuery] = useState("");

  // ✅ Fetch mentors
  useEffect(() => {
    dispatch(ViewApprovedMentors({ page: 0, size: 50 }));
  }, [dispatch]);

  const users = viewMentorApproved?.records || [];

  // ✅ Debounced Query
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  // ✅ Filtered Data (NO extra state)
  const displayedUsers = useMemo(() => {
    if (!debouncedQuery.trim()) {
      return users.slice(0, 10);
    }
    return users.filter((user) =>
      [user.name, user.emailId, user.mobile]
        .join(" ")
        .toLowerCase()
        .includes(debouncedQuery.toLowerCase()),
    );
  }, [debouncedQuery, users]);

  // ✅ Highlight function
  const highlightText = (text, query) => {
    if (!query) return text;

    const parts = text.split(new RegExp(`(${query})`, "gi"));

    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <span key={i} style={{ backgroundColor: "#ffe58f" }}>
          {part}
        </span>
      ) : (
        part
      ),
    );
  };

  // ✅ Handle Select
  const handleSelect = async (user) => {
    await dispatch(fetchMentoList(user?.userId));
  };

  return (
    <Box sx={{ margin: "40px auto" }}>
      <Typography variant="h5" mb={2} fontWeight={600}>
        Mentor List
      </Typography>

      {/* 🔍 Search */}
      <TextField
        fullWidth
        label="Search Mentor"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        InputProps={{
          endAdornment: query && (
            <InputAdornment position="end">
              <IconButton onClick={() => setQuery("")}>
                <ClearIcon />
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      {/* 📋 List */}
      <Paper sx={{ maxHeight: 300, overflow: "auto", mt: 1 }}>
        {loading ? (
          <Box textAlign="center" p={2}>
            <CircularProgress size={24} />
          </Box>
        ) : displayedUsers.length === 0 ? (
          <Typography sx={{ p: 2 }}>No results found</Typography>
        ) : (
          <List>
            {displayedUsers.map((user) => (
              <ListItem
                key={user.userId}
                onClick={() => handleSelect(user)}
                sx={{
                  cursor: "pointer",
                  "&:hover": {
                    backgroundColor: "#f5f5f5",
                  },
                }}
              >
                <ListItemText
                  primary={highlightText(user.name || "", debouncedQuery)}
                  secondary={user.emailId}
                />
              </ListItem>
            ))}
          </List>
        )}
      </Paper>

      <Box sx={{ mt: 3 }}>{viewMentorList?.length > 0 && <MentorList />}</Box>
    </Box>
  );
};

export default SearchMentorList;
