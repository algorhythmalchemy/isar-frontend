import React from "react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import {
  GetReplayDataAdmin,
  //   postComment,
  //   updateTicketStatus,
  ClosingIssue,
  PreviewFile,
  ReplayMeassageTicket,
  UploadImges,
} from "@/lib/axiosApiServices"; // <-- Add these
import { FaCircle, FaStar } from "react-icons/fa";

const timeAgo = (dateString) => {
  const now = new Date();
  const commentDate = new Date(dateString);
  const diffMs = now - commentDate;

  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays > 0) return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;

  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  if (diffHours > 0) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;

  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  if (diffMinutes > 0)
    return `${diffMinutes} minute${diffMinutes > 1 ? "s" : ""} ago`;

  return "Just now";
};

const ViewTicket = () => {
  const router = useRouter();
  const { ticketId } = router.query;

  const [replayData, setReplayData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [newComment, setNewComment] = useState("");

  useEffect(() => {
    if (!ticketId) return;

    const fetchReplayData = async () => {
      setLoading(true);
      try {
        const res = await GetReplayDataAdmin(ticketId);
        setReplayData(res?.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchReplayData();
  }, [ticketId]);

  // ✅ Move this inside the component
  const handleAddComment = async () => {
    if (!newComment.trim()) return;

    // You need the current userId — get this from your auth or context
    const userId = "06351368-acd5-467d-b5a8-68f136acf2ce"; // replace with real user ID

    try {
      const res = await ReplayMeassageTicket({
        ticketId,
        message: newComment,
        userId,
      });
      //   alert(res.data.message || "Comment added successfully!");
      setNewComment(""); // clear input
      // Refresh comments
      const updated = await GetReplayDataAdmin(ticketId);
      setReplayData(updated?.data);
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Failed to add comment.";
      //   alert(errorMessage);
      console.error(error);
    }
  };

  // ✅ Move this inside the component
  const handleMarkAsSolved = async () => {
    try {
      await ClosingIssue(ticketId, "CLOSED"); // API call to close ticket
      const res = await GetReplayDataAdmin(ticketId);
      setReplayData(res?.data);
      alert(res.message || "Ticket marked as solved!");
    } catch (error) {
      // Try to extract message from error response
      const errorMessage =
        error?.response?.data?.message || "Failed to mark ticket as solved";
      alert(errorMessage);
      console.error("Failed to mark as solved", error);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!replayData) return <p>No data found</p>;

  return (
    <div
      style={{
        display: "flex",
        gap: 30,
        maxWidth: 1000,
        margin: "40px auto",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Left side: Comments */}
      <div style={{ flex: 2 }}>
        <h2>{replayData.title}</h2>
        <p>{replayData.description}</p>
        <hr />

        {replayData.comments && replayData.comments.length > 0 ? (
          replayData.comments.map((comment) => (
            <div key={comment.commentId} style={{ marginBottom: 30 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    backgroundColor: "#ebeaea",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    marginRight: 10,
                    color: "#0078d4",
                    fontWeight: "bold",
                    fontSize: 18,
                    position: "relative",
                  }}
                >
                  {comment.userName.charAt(0).toUpperCase()}
                  {comment.commentType === "STAFF_REPLY" ? (
                    <FaStar
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: "80%",
                        transform: "translateX(-50%)",
                        color: "#ffc107",
                        fontSize: "medium",
                      }}
                    />
                  ) : (
                    <FaCircle
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: "80%",
                        transform: "translateX(-50%)",
                        color: "#0d6efd ",
                        fontSize: "small",
                      }}
                    />
                  )}
                  {comment.userName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight: "bold", fontSize: 14 }}>
                    {comment.userName}
                  </div>
                  <div style={{ fontSize: 12, color: "#666" }}>
                    {timeAgo(comment.createdAt)}
                  </div>
                </div>
              </div>
              <div
                style={{
                  whiteSpace: "pre-wrap",
                  fontSize: 14,
                  lineHeight: 1.5,
                }}
              >
                {comment.message}
              </div>
              <hr style={{ marginTop: 20, borderColor: "#ddd" }} />
            </div>
          ))
        ) : (
          <p>No comments available</p>
        )}
        <div style={{ marginTop: 40 }}>
          <textarea
            placeholder="Add to conversation"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            rows={4}
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 4,
              border: "1px solid #ccc",
              fontSize: 14,
              resize: "vertical",
              backgroundColor:
                replayData.status === "CLOSED" ? "#f0f0f0" : "white",
              cursor: replayData.status === "CLOSED" ? "not-allowed" : "auto",
            }}
            disabled={replayData.status === "CLOSED"} // Disable textarea if closed
          />
          <button
            onClick={handleAddComment}
            disabled={replayData.status === "CLOSED"} // Disable button if closed
            style={{
              marginTop: 10,
              padding: "8px 16px",
              backgroundColor:
                replayData.status === "CLOSED" ? "#aaa" : "#0078d4",
              color: "#fff",
              border: "none",
              borderRadius: 4,
              cursor:
                replayData.status === "CLOSED" ? "not-allowed" : "pointer",
              fontWeight: "bold",
            }}
          >
            Send
          </button>
          <button
            onClick={handleMarkAsSolved}
            disabled={replayData.status === "CLOSED"} // Disable button if closed
            style={{
              marginTop: 20,
              marginLeft: "20px",
              padding: "8px 16px",
              backgroundColor:
                replayData.status === "CLOSED" ? "#aaa" : "#4caf50",
              color: "#fff",
              border: "none",
              borderRadius: 4,
              cursor:
                replayData.status === "CLOSED" ? "not-allowed" : "pointer",
              fontWeight: "bold",
            }}
          >
            Mark as Solved
          </button>
        </div>
      </div>

      {/* Right side: Ticket details */}
      <div
        style={{
          flex: 1,
          backgroundColor: "#f9f9f9",
          padding: 20,
          borderRadius: 6,
          boxShadow: "0 0 8px rgba(0,0,0,0.1)",
          fontSize: 14,
          lineHeight: 1.6,
          color: "#333",
        }}
      >
        <h3>Ticket Details</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            <tr>
              <td style={{ fontWeight: "bold", padding: "6px 0" }}>
                Requester
              </td>
              <td>{replayData.createdByUserName}</td>
            </tr>
            <tr>
              <td style={{ fontWeight: "bold", padding: "6px 0" }}>Created</td>
              <td>{new Date(replayData.createdAt).toLocaleString()}</td>
            </tr>
            <tr>
              <td style={{ fontWeight: "bold", padding: "6px 0" }}>
                Last activity
              </td>
              <td>{new Date(replayData.updatedAt).toLocaleString()}</td>
            </tr>
            <tr>
              <td style={{ fontWeight: "bold", padding: "6px 0" }}>
                Assigned to
              </td>
              <td>{replayData.assignedToUserName}</td>
            </tr>
            <tr>
              <td style={{ fontWeight: "bold", padding: "6px 0" }}>Id</td>
              {/* <td>#{replayData.ticketId.slice(0, 6)}</td> */}
              <td>{replayData.ticketId}</td>
            </tr>
            <tr>
              <td style={{ fontWeight: "bold", padding: "6px 0" }}>Status</td>
              <td>
                <span
                  style={{
                    backgroundColor:
                      replayData.status === "CLOSED" ? "#e0e0e0" : "#4caf50",
                    color: replayData.status === "CLOSED" ? "#666" : "#fff",
                    padding: "4px 8px",
                    borderRadius: 12,
                    fontSize: 12,
                    fontWeight: "bold",
                    textTransform: "lowercase",
                  }}
                >
                  {replayData.status.toLowerCase()}
                </span>
              </td>
            </tr>
            <tr>
              <td style={{ fontWeight: "bold", padding: "6px 0" }}>Priority</td>
              <td>{replayData.priority}</td>
            </tr>
            <tr>
              <td style={{ fontWeight: "bold", padding: "6px 0" }}>Category</td>
              <td>{replayData.categoryName}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewTicket;
