import React, { useEffect, useState, useCallback } from "react";
// import { GetLiveChatQuery, ReslovedQuery } from "../ChatBotFrontend/chatbotapi";
import { GetLiveChatQuery, ReslovedQuery } from "@/lib/axiosApiServices";

function AdminSupport() {
  const [userQuery, setUserQuery] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [tabIndex, setTabIndex] = useState(0);
  const [page, setPage] = useState(0);
  const [rowsPerPage] = useState(10);
  const [domain, setDomain] = useState("");
  const [sortField, setSortField] = useState("userName");
  const [sortDirection, setSortDirection] = useState("asc");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    const status = tabIndex === 0 ? "pending" : "resolved";
    const apiPage = page + 1; // Convert to 1-based index for API

    try {
      const res = await GetLiveChatQuery(status, apiPage, rowsPerPage, domain);
      if (!res || !Array.isArray(res.data)) {
        throw new Error("Invalid API response structure");
      }

      const sortedData = sortData(res.data);
      setUserQuery(sortedData);
      setTotalItems(res.total_items || 0);
    } catch (err) {
      console.error("Failed to fetch data:", err);
      setError("Failed to load queries. Please try again.");
      setUserQuery([]);
      setTotalItems(0);
    } finally {
      setIsLoading(false);
    }
  }, [tabIndex, page, rowsPerPage, domain, sortField, sortDirection]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const sortData = (data) => {
    return [...data].sort((a, b) => {
      let valueA = a[sortField] || "";
      let valueB = b[sortField] || "";

      if (sortField === "updatedAt") {
        const dateA = valueA ? new Date(valueA).getTime() : 0;
        const dateB = valueB ? new Date(valueB).getTime() : 0;
        return sortDirection === "asc" ? dateA - dateB : dateB - dateA;
      } else if (typeof valueA === "number" && typeof valueB === "number") {
        return sortDirection === "asc" ? valueA - valueB : valueB - valueA;
      } else {
        valueA = String(valueA).toLowerCase();
        valueB = String(valueB).toLowerCase();
        if (valueA < valueB) return sortDirection === "asc" ? -1 : 1;
        if (valueA > valueB) return sortDirection === "asc" ? 1 : -1;
        return 0;
      }
    });
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const getResolvedQuery = async (Id) => {
    try {
      await ReslovedQuery(Id, "Admin Name", "admin-id");
      fetchData();
    } catch (error) {
      console.error("Failed to resolve query:", error);
      setError("Failed to mark query as resolved.");
    }
  };

  const handleTabChange = (newIndex) => {
    setTabIndex(newIndex);
    setPage(0);
  };

  const handleDomainChange = (event) => {
    setDomain(event.target.value);
    setPage(0);
  };

  const SortIcon = ({ field }) => (
    <span className="ml-1 transition-all duration-200">
      {sortField === field ? (
        sortDirection === "asc" ? (
          <svg
            className="w-3 h-3 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 15l7-7 7 7"
            />
          </svg>
        ) : (
          <svg
            className="w-3 h-3 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        )
      ) : (
        <svg
          className="w-3 h-3 opacity-50 text-white group-hover:opacity-75"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
          />
        </svg>
      )}
    </span>
  );

  const totalPages = Math.ceil(totalItems / rowsPerPage);

  const getVisiblePages = () => {
    const current = page + 1;
    const total = totalPages;
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (
      let i = Math.max(2, current - delta);
      i <= Math.min(total - 1, current + delta);
      i++
    ) {
      range.push(i);
    }

    if (current - delta > 2) {
      rangeWithDots.push(1, "...");
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (current + delta < total - 1) {
      rangeWithDots.push("...", total);
    } else if (total > 1) {
      rangeWithDots.push(total);
    }

    return rangeWithDots;
  };

  // Calculate the range of items being shown
  const startItem = page * rowsPerPage + 1;
  const endItem = Math.min((page + 1) * rowsPerPage, totalItems);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-6">
      <div className="max-w-9xl mx-auto">
        <div className="bg-white shadow-2xl rounded-2xl overflow-hidden shadow-lg">
          {/* Header */}

          <div className="px-4 sm:px-6 py-3 bg-gradient-to-r from-sky-800 to-slate-700 text-white">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="text-slate-200 mt-1 opacity-90">
                {tabIndex === 0 ? "Pending" : "Resolved"} queries: {totalItems}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <select
                  value={domain}
                  onChange={handleDomainChange}
                  className="block w-full px-4 py-2.5 bg-white/20 backdrop-blur-sm text-white rounded-xl border border-white/30 focus:ring-2 focus:ring-white/50 focus:border-white/50 text-sm placeholder-dark/70 [&_option]:text-black"
                >
                  <option value="">All Domains</option>
                  <option value="General">General</option>
                  <option value="Tech Support">Tech Support</option>
                </select>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white border-b border-gray-200">
            <nav className="flex">
              <button
                onClick={() => handleTabChange(0)}
                className={`flex-1 sm:flex-none py-4 px-6 text-center border-b-3 font-semibold text-sm transition-all duration-300 ${
                  tabIndex === 0
                    ? "border-b-rose-500 text-rose-600 bg-rose-50"
                    : "border-b-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                }`}
              >
                <span className="flex items-center justify-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      tabIndex === 0 ? "bg-rose-500" : "bg-gray-400"
                    }`}
                  ></div>
                  Pending
                </span>
              </button>
              <button
                onClick={() => handleTabChange(1)}
                className={`flex-1 sm:flex-none py-4 px-6 text-center border-b-3 font-semibold text-sm transition-all duration-300 ${
                  tabIndex === 1
                    ? "border-b-emerald-500 text-emerald-600 bg-emerald-50"
                    : "border-b-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                }`}
              >
                <span className="flex items-center justify-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      tabIndex === 1 ? "bg-emerald-500" : "bg-gray-400"
                    }`}
                  ></div>
                  Resolved
                </span>
              </button>
            </nav>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg
                    className="h-5 w-5 text-red-500"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="rounded-xl min-w-full divide-y divide-gray-200">
              <thead className="shadow-lg rounded-xl bg-sky-600">
                <tr>
                  <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                    #
                  </th>
                  <th
                    className="group px-4 sm:px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider cursor-pointer hover:bg-white/10 transition-all duration-200"
                    onClick={() => handleSort("userName")}
                  >
                    <div className="flex items-center">
                      Name
                      <SortIcon field="userName" />
                    </div>
                  </th>
                  <th
                    className="group px-4 sm:px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider cursor-pointer hover:bg-white/10 transition-all duration-200"
                    onClick={() => handleSort("emailId")}
                  >
                    <div className="flex items-center">
                      Email
                      <SortIcon field="emailId" />
                    </div>
                  </th>
                  <th
                    className="group px-4 sm:px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider cursor-pointer hover:bg-white/10 transition-all duration-200"
                    onClick={() => handleSort("domain")}
                  >
                    <div className="flex items-center">
                      Domain
                      <SortIcon field="domain" />
                    </div>
                  </th>
                  <th
                    className="group px-4 sm:px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider cursor-pointer hover:bg-white/10 transition-all duration-200"
                    onClick={() => handleSort("message")}
                  >
                    <div className="flex items-center">
                      Question
                      <SortIcon field="message" />
                    </div>
                  </th>
                  {tabIndex === 0 ? (
                    <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Action
                    </th>
                  ) : (
                    <>
                      <th
                        className="group px-4 sm:px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider cursor-pointer hover:bg-white/10 transition-all duration-200"
                        onClick={() => handleSort("resolvedBy")}
                      >
                        <div className="flex items-center">
                          Resolved By
                          <SortIcon field="resolvedBy" />
                        </div>
                      </th>
                      <th
                        className="group px-4 sm:px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider cursor-pointer hover:bg-white/10 transition-all duration-200"
                        onClick={() => handleSort("updatedAt")}
                      >
                        <div className="flex items-center">
                          Date
                          <SortIcon field="updatedAt" />
                        </div>
                      </th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {isLoading ? (
                  <tr>
                    <td
                      colSpan={tabIndex === 0 ? 6 : 8}
                      className="px-6 py-16 text-center"
                    >
                      <div className="flex flex-col items-center justify-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-slate-600 mb-4"></div>
                        <p className="text-gray-500 font-medium">
                          Loading queries...
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td
                      colSpan={tabIndex === 0 ? 6 : 8}
                      className="px-6 py-8 text-center"
                    >
                      <div className="flex flex-col items-center justify-center text-red-500">
                        <svg
                          className="w-12 h-12 mb-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                          />
                        </svg>
                        <h3 className="text-lg font-semibold mb-1">
                          Error loading data
                        </h3>
                        <p className="text-sm text-gray-600">
                          Please try again later
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : userQuery.length > 0 ? (
                  userQuery.map((row, idx) => (
                    <tr
                      key={row.id}
                      className="group hover:bg-gradient-to-r hover:from-slate-50 hover:to-blue-50/30 transition-all duration-300 hover:shadow-md border-l-4 border-transparent hover:border-l-slate-400"
                    >
                      <td className="px-4 sm:px-6 py-5 whitespace-nowrap text-sm font-bold text-slate-700 group-hover:text-slate-900">
                        {startItem + idx}
                      </td>
                      <td className="px-4 sm:px-6 py-5 whitespace-nowrap text-sm font-medium text-gray-900 group-hover:text-slate-900">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-gradient-to-br from-slate-400 to-slate-600 rounded-full flex items-center justify-center text-white font-semibold text-xs mr-3">
                            {row.userName.charAt(0).toUpperCase()}
                          </div>
                          {row.userName}
                        </div>
                      </td>
                      <td className="px-4 sm:px-6 py-5 whitespace-nowrap text-sm text-gray-600 group-hover:text-slate-700">
                        <a
                          href={`mailto:${row.emailId}`}
                          className="text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-200 font-medium"
                        >
                          {row.emailId}
                        </a>
                      </td>
                      <td className="px-4 sm:px-6 py-5 whitespace-nowrap">
                        <span
                          className={`inline-flex px-3 py-1.5 text-xs font-bold rounded-full shadow-sm ${
                            row.domain === "Tech Support"
                              ? "bg-gradient-to-r from-purple-100 to-purple-200 text-purple-800 border border-purple-300"
                              : "bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 border border-blue-300"
                          }`}
                        >
                          {row.domain || "N/A"}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-5 text-sm text-gray-600 max-w-xs group-hover:text-slate-700">
                        <div className="line-clamp-2 leading-relaxed">
                          {row.message}
                        </div>
                      </td>

                      {tabIndex === 0 ? (
                        <td className="px-4 sm:px-6 py-5 whitespace-nowrap text-sm">
                          <div className="flex flex-col sm:flex-row gap-2">
                            <a
                              href={`mailto:${
                                row.emailId
                              }?subject=Re: ${encodeURIComponent(row.message)}`}
                              className="inline-flex justify-center items-center px-4 py-2 text-xs font-semibold rounded-lg shadow-lg text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 transform hover:scale-105"
                            >
                              Reply to mail
                            </a>
                            <button
                              onClick={() => getResolvedQuery(row.id)}
                              className="inline-flex justify-center items-center px-4 py-2 text-xs font-semibold rounded-lg shadow-lg text-white bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all duration-200 transform hover:scale-105"
                            >
                              Send Message
                            </button>
                          </div>
                        </td>
                      ) : (
                        <>
                          <td className="px-4 sm:px-6 py-5 whitespace-nowrap text-sm text-gray-600 group-hover:text-slate-700 font-medium">
                            {row.resolvedBy || "N/A"}
                          </td>
                          <td className="px-4 sm:px-6 py-5 whitespace-nowrap text-sm text-gray-600 group-hover:text-slate-700">
                            {row.updatedAt
                              ? new Date(row.updatedAt).toLocaleString()
                              : "N/A"}
                          </td>
                        </>
                      )}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={tabIndex === 0 ? 6 : 8}
                      className="px-6 py-16 text-center"
                    >
                      <div className="flex flex-col items-center justify-center text-gray-500">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                          <svg
                            className="w-8 h-8 text-gray-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-700 mb-1">
                          No {tabIndex === 0 ? "pending" : "resolved"} queries
                          found
                        </h3>
                        <p className="text-sm text-gray-500">
                          Try adjusting your filters or check back later.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination - Now shown when there's more than one item */}
          {totalItems > 0 && (
            <div className="px-6 py-6 bg-gradient-to-r from-gray-50 to-gray-100 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                {/* Results Info */}
                <div className="flex items-center text-sm text-gray-600 order-2 sm:order-1">
                  <div className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200">
                    <span className="font-semibold text-slate-700">
                      {startItem}
                    </span>
                    <span className="mx-2 text-gray-400">–</span>
                    <span className="font-semibold text-slate-700">
                      {endItem}
                    </span>
                    <span className="mx-2 text-gray-400">of</span>
                    <span className="font-semibold text-slate-700">
                      {totalItems}
                    </span>
                    <span className="ml-1 text-gray-500">items</span>
                  </div>
                </div>

                {/* Pagination Controls */}
                <div className="flex items-center space-x-3 order-1 sm:order-2">
                  {/* Previous Button */}
                  <button
                    onClick={() => setPage(Math.max(0, page - 1))}
                    disabled={page === 0}
                    className="group flex items-center px-5 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-full hover:bg-gray-50 hover:border-gray-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 shadow-sm hover:shadow-md disabled:hover:shadow-sm"
                  >
                    <svg
                      className="w-4 h-4 mr-2 transition-transform duration-200 group-hover:-translate-x-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                    Previous
                  </button>

                  {/* Page Numbers */}
                  <div className="flex items-center space-x-1.5">
                    {getVisiblePages().map((pageNum, index) => (
                      <React.Fragment key={index}>
                        {pageNum === "..." ? (
                          <div className="flex items-center justify-center w-10 h-10">
                            <span className="text-gray-400 font-semibold">
                              ⋯
                            </span>
                          </div>
                        ) : (
                          <button
                            onClick={() => setPage(Number(pageNum) - 1)}
                            className={`relative w-11 h-11 flex items-center justify-center text-sm font-bold rounded-full transition-all duration-300 ${
                              page === Number(pageNum) - 1
                                ? "bg-gradient-to-br from-slate-600 via-slate-700 to-slate-800 text-white shadow-lg scale-110 ring-4 ring-slate-200"
                                : "bg-white text-gray-700 border-2 border-gray-200 hover:bg-slate-50 hover:border-slate-300 hover:scale-105 hover:shadow-md"
                            }`}
                          >
                            {page === Number(pageNum) - 1 && (
                              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-full"></div>
                            )}
                            <span className="relative z-10">{pageNum}</span>
                          </button>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Next Button */}
                  <button
                    onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
                    disabled={page >= totalPages - 1}
                    className="group flex items-center px-5 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-full hover:bg-gray-50 hover:border-gray-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 shadow-sm hover:shadow-md disabled:hover:shadow-sm"
                  >
                    Next
                    <svg
                      className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>

                {/* Rows per page info (mobile) */}
                <div className="sm:hidden order-3 text-xs text-gray-500">
                  Showing {rowsPerPage} items per page
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminSupport;
