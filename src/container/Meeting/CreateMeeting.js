"use client";
import { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  Grid,
  Checkbox,
  FormControlLabel,
  Paper,
  Card,
  CardContent,
  Container,
  Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { CreateMeetingProcessOwner } from "@/lib/axiosApiServices";
import useNotifier from "@/components/NotifierProvider/useNotifier";

function getDefaultInvitee() {
  return { email: "", displayName: "" };
}

export default function CreateMeeting() {
  const initialForm = {
    title: "",
    agenda: "",
    startTime: "",
    endTime: "",
    timeZone: "Asia/Kolkata",
    password: "",
    coHosts: [],
    attendees: [],
    sendEmail: true,
    enabledAutoRecordMeeting: true,
  };

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const { notify } = useNotifier();

  // Input Handler
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleAdd = (field) => {
    setForm((prev) => ({
      ...prev,
      [field]: [...prev[field], getDefaultInvitee()],
    }));
  };

  const handleRemove = (field, idx) => {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== idx),
    }));
  };

  const handleInviteeChange = (field, idx, key, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].map((item, i) =>
        i === idx ? { ...item, [key]: value } : item
      ),
    }));
  };

  // Validation
  const isValid = () => {
    if (!form.title.trim() || !form.startTime || !form.endTime) {
      setErr("Please fill all required fields.");
      return false;
    }
    setErr("");
    return true;
  };

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid()) return;

    setLoading(true);

    try {
      const payload = {
        ...form,
        startTime: new Date(form.startTime).toISOString(),
        endTime: new Date(form.endTime).toISOString(),
        coHosts: form.coHosts.filter((c) => c.email.trim()),
        attendees: form.attendees.filter((a) => a.email.trim()),
      };

      const res = await CreateMeetingProcessOwner(payload);

      notify({
        message: res?.message,
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });

      setForm(initialForm); // reset form
      setLoading(false);
      onClose?.();
    } catch (error) {
      notify({
        message: error?.response?.data?.message || error?.message,
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });

      setErr("Failed to create meeting");
      setLoading(false);
    }
  };

  const onClose = () => {
    setForm(initialForm);
  };

  return (
    <Container maxWidth="lg">
      <Card
        sx={{
          boxShadow: 4,
          borderRadius: 3,
          p: 3,
          bgcolor: "#fafafa",
        }}
      >
        <CardContent component="form" onSubmit={handleSubmit}>
          {/* Header */}
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={3}
          >
            <Typography variant="h4" fontWeight="bold" color="primary.dark">
              Create Meeting
            </Typography>
          </Box>

          <Divider sx={{ mb: 3 }} />

          {/* Title */}
          <TextField
            label="Title *"
            name="title"
            fullWidth
            margin="normal"
            value={form.title}
            onChange={handleChange}
            sx={{ bgcolor: "white" }}
          />

          {/* Agenda */}
          <TextField
            label="Agenda"
            name="agenda"
            fullWidth
            margin="normal"
            multiline
            rows={3}
            value={form.agenda}
            onChange={handleChange}
            sx={{ bgcolor: "white" }}
          />

          {/* Date & Time */}
          <Grid container spacing={2} mt={1}>
            <Grid item xs={12} md={4}>
              <TextField
                label="Start Time *"
                type="datetime-local"
                name="startTime"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={form.startTime}
                onChange={handleChange}
                sx={{ bgcolor: "white" }}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <TextField
                label="End Time *"
                type="datetime-local"
                name="endTime"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={form.endTime}
                onChange={handleChange}
                sx={{ bgcolor: "white" }}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <TextField
                label="Password"
                name="password"
                fullWidth
                value={form.password}
                onChange={handleChange}
                sx={{ bgcolor: "white" }}
              />
            </Grid>
          </Grid>

          {/* Co-Hosts Section */}
          <Box mt={4}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Co-hosts
            </Typography>

            {form.coHosts.map((c, idx) => (
              <Paper
                key={idx}
                sx={{
                  p: 2,
                  mt: 1,
                  borderRadius: 2,
                  borderColor: "primary.light",
                  bgcolor: "white",
                }}
                variant="outlined"
              >
                <Grid container spacing={2}>
                  <Grid item xs={12} md={5}>
                    <TextField
                      label="Email"
                      fullWidth
                      value={c.email}
                      onChange={(e) =>
                        handleInviteeChange(
                          "coHosts",
                          idx,
                          "email",
                          e.target.value
                        )
                      }
                    />
                  </Grid>

                  <Grid item xs={12} md={5}>
                    <TextField
                      label="Display Name"
                      fullWidth
                      value={c.displayName}
                      onChange={(e) =>
                        handleInviteeChange(
                          "coHosts",
                          idx,
                          "displayName",
                          e.target.value
                        )
                      }
                    />
                  </Grid>

                  <Grid
                    item
                    xs={12}
                    md={2}
                    display="flex"
                    justifyContent="center"
                  >
                    <IconButton
                      onClick={() => handleRemove("coHosts", idx)}
                      color="error"
                      size="large"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Grid>
                </Grid>
              </Paper>
            ))}

            <Button
              startIcon={<AddIcon />}
              variant="contained"
              sx={{ mt: 2 }}
              onClick={() => handleAdd("coHosts")}
            >
              Add Co-host
            </Button>
          </Box>

          {/* Attendees Section */}
          <Box mt={4}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Attendees
            </Typography>

            {form.attendees.map((a, idx) => (
              <Paper
                key={idx}
                sx={{
                  p: 2,
                  mt: 1,
                  borderRadius: 2,
                  borderColor: "primary.light",
                  bgcolor: "white",
                }}
                variant="outlined"
              >
                <Grid container spacing={2}>
                  <Grid item xs={12} md={5}>
                    <TextField
                      label="Email"
                      fullWidth
                      value={a.email}
                      onChange={(e) =>
                        handleInviteeChange(
                          "attendees",
                          idx,
                          "email",
                          e.target.value
                        )
                      }
                    />
                  </Grid>

                  <Grid item xs={12} md={5}>
                    <TextField
                      label="Display Name"
                      fullWidth
                      value={a.displayName}
                      onChange={(e) =>
                        handleInviteeChange(
                          "attendees",
                          idx,
                          "displayName",
                          e.target.value
                        )
                      }
                    />
                  </Grid>

                  <Grid
                    item
                    xs={12}
                    md={2}
                    display="flex"
                    justifyContent="center"
                  >
                    <IconButton
                      onClick={() => handleRemove("attendees", idx)}
                      color="error"
                      size="large"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Grid>
                </Grid>
              </Paper>
            ))}

            <Button
              startIcon={<AddIcon />}
              variant="contained"
              sx={{ mt: 2 }}
              onClick={() => handleAdd("attendees")}
            >
              Add Attendee
            </Button>
          </Box>

          {/* Switches */}
          <Box mt={4}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={form.sendEmail}
                  name="sendEmail"
                  onChange={handleChange}
                />
              }
              label="Send Email Notification"
            />

            <FormControlLabel
              sx={{ ml: 3 }}
              control={
                <Checkbox
                  checked={form.enabledAutoRecordMeeting}
                  name="enabledAutoRecordMeeting"
                  onChange={handleChange}
                />
              }
              label="Enable Auto Recording"
            />
          </Box>

          {/* Error Message */}
          {err && (
            <Typography color="error" mt={2}>
              {err}
            </Typography>
          )}

          {/* Buttons */}
          <Divider sx={{ my: 3 }} />

          <Box display="flex" justifyContent="flex-end" gap={2}>
            <Button variant="outlined" color="secondary" onClick={onClose}>
              Cancel
            </Button>

            <Button variant="contained" type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create Meeting"}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}
