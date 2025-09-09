import React, { useEffect, useState } from "react";
import CrudTable from "@/components/Crud/CrudTable";
import {
  createTicketCategory,
  getTicketCategory,
  updateTicketCategory,
  deleteTicketCategory,
  createTicketCategorySettings,
  getTicketCategorySettings,
  updateTicketCategorySettings,
  deleteTicketCategorySettings,
} from "@/lib/axiosApiServices";
import { useTranslation } from "react-i18next";
import { Box, TextField, Typography, MenuItem } from "@mui/material";
import * as Yup from "yup";
import { useFormik } from "formik";
import useNotifier from "@/components/NotifierProvider/useNotifier";

const CategoryManagementFromAdmin = () => {
  const { t } = useTranslation();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const { notify } = useNotifier();

  const fetchCategoriesWithSettings = async () => {
    try {
      setLoading(true);
      const categoriesResponse = await getTicketCategory();
      const categories =
        categoriesResponse.data?.data || categoriesResponse.data;
      const settingsResponse = await getTicketCategorySettings("all");
      const settings = settingsResponse.data || settingsResponse;
      const settingsMap = new Map(settings.map((s) => [s.categoryId, s]));

      const mergedRows = categories.map((cat) => {
        const setting = settingsMap.get(cat.categoryId) || {};
        return {
          ...cat,
          settingId: setting.settingId || null,
          autoEscalationEnabled: setting.autoEscalationEnabled || false,
          lowPriorityTime: setting.lowPriorityEscalateAfter / 60 || "",
          mediumPriorityTime: setting.mediumPriorityEscalateAfter / 60 || "",
          highPriorityTime: setting.highPriorityEscalateAfter / 60 || "",
          urgentPriorityTime: setting.urgentPriorityEscalateAfter / 60 || "",
          type: cat.type || "",
        };
      });

      setRows(mergedRows);
    } catch (error) {
      console.error("Failed to fetch:", error);
      notify({
        message: t("Failed to fetch categories"),
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "center" },
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (formData) => {
    try {
      const categoryRes = await createTicketCategory({
        name: formData.name,
        description: formData.description,
        type: formData.type,
      });

      const categoryData = categoryRes.data?.data || categoryRes.data;

      const settingsPayload = {
        autoEscalationEnabled: false,
        lowPriorityEscalateAfter: parseInt(formData.lowPriorityTime, 10) * 60,
        mediumPriorityEscalateAfter:
          parseInt(formData.mediumPriorityTime, 10) * 60,
        highPriorityEscalateAfter: parseInt(formData.highPriorityTime, 10) * 60,
        urgentPriorityEscalateAfter:
          parseInt(formData.urgentPriorityTime, 10) * 60,
      };
      if (categoryRes) {
        try {
          const settingsRes = await createTicketCategorySettings(
            categoryData.categoryId,
            settingsPayload
          );

          if (settingsRes) {
            notify({
              message: categoryRes?.message || t("Added Category successfully"),
              variant: "success",
              anchorOrigin: {
                vertical: "top",
                horizontal: "center",
              },
            });
          }
          const settingsData = settingsRes.data || settingsRes;

          setRows((prev) => [
            ...prev,
            {
              ...categoryData,
              ...settingsData,
              lowPriorityTime: settingsData.lowPriorityEscalateAfter / 60,
              mediumPriorityTime: settingsData.mediumPriorityEscalateAfter / 60,
              highPriorityTime: settingsData.highPriorityEscalateAfter / 60,
              urgentPriorityTime: settingsData.urgentPriorityEscalateAfter / 60,
            },
          ]);
        } catch (err) {
          notify({
            message:
              err?.response?.data?.message ||
              err?.message ||
              t("Something went wrong!!!"),
            variant: "error",
            anchorOrigin: {
              vertical: "top",
              horizontal: "center",
            },
          });
        }
      }
    } catch (err) {
      notify({
        message:
          err?.response?.data?.message ||
          err?.message ||
          t("Something went wrong!!!"),
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "center",
        },
      });
    }
  };

  const handleUpdate = async (formData) => {
    try {
      const updatedCategoryRes = await updateTicketCategory(
        formData.categoryId,
        {
          name: formData.name,
          description: formData.description,
          type: formData.type,
        }
      );
      const updatedCategory =
        updatedCategoryRes.data?.data || updatedCategoryRes.data;

      const updatedSettingsRes = await updateTicketCategorySettings(
        formData.settingId,
        {
          categoryId: formData.categoryId,
          autoEscalationEnabled: false,
          lowPriorityEscalateAfter: parseInt(formData.lowPriorityTime, 10) * 60,
          mediumPriorityEscalateAfter:
            parseInt(formData.mediumPriorityTime, 10) * 60,
          highPriorityEscalateAfter:
            parseInt(formData.highPriorityTime, 10) * 60,
          urgentPriorityEscalateAfter:
            parseInt(formData.urgentPriorityTime, 10) * 60,
        }
      );

      const updatedSettings = updatedSettingsRes.data || updatedSettingsRes;

      setRows((prev) =>
        prev.map((row) =>
          row.categoryId === formData.categoryId
            ? {
                ...row,
                ...updatedCategory,
                ...updatedSettings,
                lowPriorityTime: updatedSettings.lowPriorityEscalateAfter / 60,
                mediumPriorityTime:
                  updatedSettings.mediumPriorityEscalateAfter / 60,
                highPriorityTime:
                  updatedSettings.highPriorityEscalateAfter / 60,
                urgentPriorityTime:
                  updatedSettings.urgentPriorityEscalateAfter / 60,
              }
            : row
        )
      );

      notify({
        message:
          updatedCategoryRes.message || "Category updated successfullyyyyy",
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "center" },
      });
    } catch (err) {
      console.error("Error updating category:", err);
      notify({
        message:
          updatedCategoryRes.message ||
          message ||
          t("Failed to update category"),
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "center" },
      });
    }
  };

  const handleDelete = async (row) => {
    try {
      if (row.settingId) {
        await deleteTicketCategorySettings(row.settingId);
      }
      await deleteTicketCategory(row.categoryId);

      setRows((prev) => prev.filter((r) => r.categoryId !== row.categoryId));

      notify({
        message: t("Category deleted successfully"),
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "center" },
      });
    } catch (err) {
      console.error("Error deleting category:", err);
      notify({
        message:
          err?.response?.data?.message ||
          err?.message ||
          t("Failed to delete category"),
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "center" },
      });
    }
  };

  useEffect(() => {
    fetchCategoriesWithSettings();
  }, []);

  const columns = [
    { field: "name", headerName: "Name" },
    { field: "description", headerName: "Description" },
    { field: "type", headerName: "Type" },
    { field: "lowPriorityTime", headerName: "Low Priority (In hours)" },
    { field: "mediumPriorityTime", headerName: "Medium Priority (In hours)" },
    { field: "highPriorityTime", headerName: "High Priority (In hours)" },
    { field: "urgentPriorityTime", headerName: "Urgent Priority (In hours)" },
  ];

  const formSteps = [
    {
      title: "Basic Info",
      validationSchema: Yup.object({
        name: Yup.string().required("Name is required"),
        description: Yup.string().required("Description is required"),
        type: Yup.string()
          .oneOf(["GENERIC", "USER_MAPPED"], "Invalid Type")
          .required("Type is required"),
      }),
      render: ({ values, handleChange, errors }) => (
        <>
          <TextField
            autoComplete="off"
            margin="dense"
            label="Name"
            fullWidth
            value={values.name || ""}
            onChange={(e) => handleChange("name", e.target.value)}
            error={!!errors.name}
            helperText={errors.name}
          />
          <TextField
            autoComplete="off"
            margin="dense"
            label="Description"
            fullWidth
            value={values.description || ""}
            onChange={(e) => handleChange("description", e.target.value)}
            error={!!errors.description}
            helperText={errors.description}
          />
          <TextField
            select
            margin="dense"
            label="Type"
            fullWidth
            value={values.type || ""}
            onChange={(e) => handleChange("type", e.target.value)}
            error={!!errors.type}
            helperText={errors.type}
          >
            <MenuItem value="GENERIC">GENERIC</MenuItem>
            <MenuItem value="USER_MAPPED">USER_MAPPED</MenuItem>
          </TextField>
        </>
      ),
    },
    {
      title: "Priority Times In Hour",
      validationSchema: Yup.object({
        lowPriorityTime: Yup.number().required().positive().integer(),
        mediumPriorityTime: Yup.number().required().positive().integer(),
        highPriorityTime: Yup.number().required().positive().integer(),
        urgentPriorityTime: Yup.number().required().positive().integer(),
      }),
      render: ({ values, handleChange, errors }) => (
        <>
          <TextField
            autoComplete="off"
            margin="dense"
            label="Low Priority Time"
            fullWidth
            value={values.lowPriorityTime || ""}
            onChange={(e) => handleChange("lowPriorityTime", e.target.value)}
            error={!!errors.lowPriorityTime}
            helperText={errors.lowPriorityTime}
            type="number"
          />
          <TextField
            autoComplete="off"
            margin="dense"
            label="Medium Priority Time"
            fullWidth
            value={values.mediumPriorityTime || ""}
            onChange={(e) => handleChange("mediumPriorityTime", e.target.value)}
            error={!!errors.mediumPriorityTime}
            helperText={errors.mediumPriorityTime}
            type="number"
          />
          <TextField
            autoComplete="off"
            margin="dense"
            label="High Priority Time"
            fullWidth
            value={values.highPriorityTime || ""}
            onChange={(e) => handleChange("highPriorityTime", e.target.value)}
            error={!!errors.highPriorityTime}
            helperText={errors.highPriorityTime}
            type="number"
          />
          <TextField
            autoComplete="off"
            margin="dense"
            label="Urgent Priority Time"
            fullWidth
            value={values.urgentPriorityTime || ""}
            onChange={(e) => handleChange("urgentPriorityTime", e.target.value)}
            error={!!errors.urgentPriorityTime}
            helperText={errors.urgentPriorityTime}
            type="number"
          />
        </>
      ),
    },
  ];

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        {t("Category Management System")}
      </Typography>
      <CrudTable
        columns={columns}
        data={rows}
        loading={loading}
        onCreate={handleCreate}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
        formSteps={formSteps}
      />
    </Box>
  );
};

export default CategoryManagementFromAdmin;
