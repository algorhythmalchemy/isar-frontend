import React, { useEffect, useState } from "react";
import CrudTable from "@/components/Crud/CrudTable";
import {
  createTicketCategory,
  getTicketCategory,
  updateTicketCategory,
  deleteTicketCategory,
} from "@/lib/axiosApiServices";
import { useTranslation } from "react-i18next";
import { Box, Typography } from "@mui/material";

const CategoryManagementFromAdmin = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await getTicketCategory();
      setRows(response.data || []);
    } catch (error) {
      console.error("Failed to fetch ticket categories", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCreate = async (newData) => {
    try {
      const response = await createTicketCategory(newData);
      setRows((prev) => [...prev, response.data]);
    } catch (error) {
      console.error("Create failed:", error);
    }
  };

  const handleUpdate = async (updatedData) => {
    try {
      const response = await updateTicketCategory(updatedData.id, updatedData);
      setRows((prev) =>
        prev.map((row) => (row.id === updatedData.id ? response.data : row))
      );
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  const handleDelete = async (rowToDelete) => {
    try {
      await deleteTicketCategory(rowToDelete.id);
      setRows((prev) => prev.filter((row) => row.id !== rowToDelete.id));
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  const columns = [
    { field: "name", headerName: "Name" },
    { field: "description", headerName: "Description" },
    { field: "lowPriorityTime", headerName: "Low Priority " },
    { field: "mediumPriorityTime", headerName: "Medium Priority " },
    { field: "highPriorityTime", headerName: "High Priority " },
    { field: "urgentPriorityTime", headerName: "Urgent Priority " },
  ];

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        {t("Category Management")}
      </Typography>
      <CrudTable
        columns={columns}
        data={rows}
        loading={loading}
        onCreate={handleCreate}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
      />
    </Box>
  );
};

export default CategoryManagementFromAdmin;
