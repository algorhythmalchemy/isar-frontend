import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { getInstituteDetails } from "@/lib/axiosApiServices";

// 1. Create the context with a default value
const InstituteDetailsContext = createContext(null);

// 2. Create the Provider component
export const InstituteDetailsProvider = ({ children }) => {
  const { userInfo } = useAuth();
  const userRegId = userInfo?.family_name;

  // State for the fetched data, loading status, and errors
  const [previewData, setPreviewData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // The useEffect logic is moved here from MainContent
  useEffect(() => {
    // This controller is used to cancel the request if the component unmounts
    // or if userRegId changes before the request is complete.
    const controller = new AbortController();

    const fetchInstituteData = async () => {
      // Don't fetch if we don't have the ID
      if (!userRegId) {
        setLoading(false);
        setError("User Registration ID not found.");
        return;
      }

      // Reset state for the new fetch
      setLoading(true);
      setError(null);
      setPreviewData(null);

      try {
        const data = await getInstituteDetails(userRegId, { signal: controller.signal });
        if (data) {
          setPreviewData(data);
        } else {
          setError("No details found for this institute.");
        }
      } catch (err) {
        // Ignore the error if it's a cancellation error
        if (err.name !== 'CanceledError') {
          console.error("Error fetching institute details:", err);
          setError("Failed to fetch institute details. Please try again later.");
        }
      } finally {
        // Ensure loading is set to false only if the request wasn't aborted
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchInstituteData();

    // Cleanup function to abort the fetch on unmount or re-render
    return () => {
      controller.abort();
    };
  }, [userRegId]); // Re-run the effect whenever userRegId changes

  // The value that will be available to all consuming components
  const value = {
    previewData,
    loading,
    error,
  };

  return (
    <InstituteDetailsContext.Provider value={value}>
      {children}
    </InstituteDetailsContext.Provider>
  );
};

// 3. Create a custom hook for easy consumption
export const useInstituteDetails = () => {
  const context = useContext(InstituteDetailsContext);
  if (context === undefined) {
    throw new Error("useInstituteDetails must be used within an InstituteDetailsProvider");
  }
  return context;
};