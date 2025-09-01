import React, { useEffect, useState } from "react";
import CrudTable from "@/components/Crud/CrudTable";
import {
  createTicketRoles,
  getTicketRoles,
  updateTicketRoles,
  deleteTicketRoles,
} from "@/lib/axiosApiServices";
import { useTranslation } from "react-i18next";
import {
  Box,
  TextField,
  Typography,
  CircularProgress,
  MenuItem,
} from "@mui/material";
import * as Yup from "yup";
import useNotifier from "@/components/NotifierProvider/useNotifier";

const Roles = () => {
  const { t } = useTranslation();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const { notify } = useNotifier();

  const fetchRoles = async () => {
    try {
      setLoading(true);
      const response = await getTicketRoles();
      setRows(response?.data || []);
    } catch (error) {
      console.error("Error fetching roles:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  const handleCreate = async (newData) => {
    try {
      await createTicketRoles(newData);
      fetchRoles();
    } catch (error) {
      console.error("Error creating role:", error);
    }
  };

  const handleUpdate = async (updatedData) => {
    try {
      await updateTicketRoles(updatedData.roleId, updatedData);
      fetchRoles();
    } catch (error) {
      console.error("Error updating role:", error);
    }
  };

  const handleDelete = async (dataToDelete) => {
    try {
      await deleteTicketRoles(dataToDelete.roleId);
      fetchRoles();
    } catch (error) {
      console.error("Error deleting role:", error);
    }
  };

  const columns = [
    { field: "serialNo", headerName: t("S.No") },
    { field: "roleName", headerName: t("Role Name") },
    { field: "roleLevel", headerName: t("Role Level") },
  ];

  const processedRows = rows.map((row, idx) => ({
    ...row,
    serialNo: idx + 1,
  }));

  const formSteps = [
    {
      title: t("Role Details"),
      validationSchema: Yup.object().shape({
        roleName: Yup.string().required(t("Role name is required")),
        roleLevel: Yup.number()
          .required(t("Role level is required"))
          .min(1)
          .max(10),
      }),
      render: ({ values, handleChange, errors }) => {
        const isEditing = !!values?.roleId;

        return (
          <Box display="flex" flexDirection="column" gap={2} mt={1}>
            <TextField
              label={t("Role Name")}
              name="roleName"
              value={values.roleName || ""}
              onChange={(e) => handleChange("roleName", e.target.value)}
              error={!!errors.roleName}
              helperText={errors.roleName}
              fullWidth
            />

            <TextField
              select
              label={t("Role Level")}
              name="roleLevel"
              value={values.roleLevel || ""}
              onChange={(e) =>
                handleChange("roleLevel", Number(e.target.value))
              }
              error={!!errors.roleLevel}
              helperText={errors.roleLevel}
              fullWidth
              disabled={isEditing} // disable in edit mode
            >
              {Array.from({ length: 10 }, (_, i) => (
                <MenuItem key={i + 1} value={i + 1}>
                  {t("Level")} {i + 1}
                </MenuItem>
              ))}
            </TextField>
          </Box>
        );
      },
    },
  ];

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        {t("Roles Management")}
      </Typography>
      {loading ? (
        <CircularProgress />
      ) : (
        <CrudTable
          columns={columns}
          data={processedRows}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
          formSteps={formSteps}
        />
      )}
    </Box>
  );
};

export default Roles;
