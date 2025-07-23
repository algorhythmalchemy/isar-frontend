// "use client";

// import { useEffect, useState } from "react";
// import {
//   Search,
//   User,
//   Clock,
//   Calendar as CalendarIcon,
//   MoreHorizontal,
//   Filter,
//   X,
//   Bot,
// } from "lucide-react";
// import axios from "axios";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import CalendarComponent from "../Basic/Calendar";
// import { ChatUser, UserDetails } from "types/alltypes";
// import Answer from "components/Basic/Answer";

// const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/chatbot`;

// const AdminDashboard = () => {
//   const [activeTab, setActiveTab] = useState("guest");
//   const [users, setUsers] = useState<UserDetails[]>([]);
//   const [chatHistory, setChatHistory] = useState<Record<string, ChatUser[]>>(
//     {}
//   );
//   const [currentChat, setCurrentChat] = useState<ChatUser[]>([]);
//   const [selectedUser, setSelectedUser] = useState<string | null>(null);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [startDate, setStartDate] = useState<Date | null>(null);
//   const [endDate, setEndDate] = useState<Date | null>(null);
//   const [showFilters, setShowFilters] = useState(false);

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = async () => {
//     try {
//       const response = await axios.get(`${API_BASE_URL}/all-users`);
//       if (response.data.success && Array.isArray(response.data.data)) {
//         const usersData = response.data.data
//           .filter((user: any) => {
//             const hasValidCurrentSession =
//               user.currentSession &&
//               Array.isArray(user.currentSession.messages) &&
//               user.currentSession.messages.length > 0;

//             const hasValidSessionHistory =
//               user.sessionHistory &&
//               Array.isArray(user.sessionHistory.messages) &&
//               user.sessionHistory.messages.length > 0;

//             return hasValidCurrentSession || hasValidSessionHistory;
//           })
//           .map((user: any) => ({
//             userId: user.userId,
//             userType: user.userType,
//             userAgent: user.userAgent,
//             userName: user.userName,
//             userEmail: user.userEmail,
//             createdAt: user.createdAt,
//             lastActiveAt: user.lastActiveAt,
//             currentSession: user.currentSession,
//             sessionHistory: user.sessionHistory,
//             active: user.active,
//           }));

//         setUsers(usersData);
//       } else {
//         console.error(
//           "API response is not in the expected format:",
//           response.data
//         );
//         setUsers([]);
//       }
//     } catch (error) {
//       console.error("Error fetching users:", error);
//       setUsers([]);
//     }
//   };

//   const fetchChatHistory = async (userId: string) => {
//     if (selectedUser === userId) {
//       setSelectedUser(null);
//       return;
//     }

//     try {
//       setIsLoading(true);
//       setSelectedUser(userId);

//       const response = await axios.get(
//         `${API_BASE_URL}/user-chat-history?userId=${encodeURIComponent(userId)}`
//       );

//       if (response.data.success && response.data.data) {
//         const data = response.data.data;
//         const currentSessionMessages = data.currentSession?.messages || [];
//         const sessionHistoryMessages =
//           data.sessionHistory?.flatMap((session: any) => session.messages) ||
//           [];

//         setCurrentChat(
//           currentSessionMessages.map((message: any) => ({
//             chatId: message.chatQuestionId,
//             userId: message.userId,
//             chatSessionId: message.chatSessionId,
//             question: message.question,
//             askedTime: message.askedTime,
//             answer: message.answer,
//             answeredTime: message.answeredTime,
//             messageOrder: message.messageOrder,
//           }))
//         );

//         const groupedMessages: Record<string, ChatUser[]> =
//           sessionHistoryMessages.reduce(
//             (acc: Record<string, ChatUser[]>, message: any) => {
//               const sessionId = message.chatSessionId;
//               if (!acc[sessionId]) {
//                 acc[sessionId] = [];
//               }
//               acc[sessionId].push({
//                 chatId: message.chatQuestionId,
//                 userId: message.userId,
//                 chatSessionId: message.chatSessionId,
//                 question: message.question,
//                 askedTime: message.askedTime,
//                 answer: message.answer,
//                 answeredTime: message.answeredTime,
//                 messageOrder: message.messageOrder,
//               });
//               return acc;
//             },
//             {} as Record<string, ChatUser[]>
//           );

//         setChatHistory(groupedMessages);
//       } else {
//         console.error(
//           "API response is not in the expected format:",
//           response.data
//         );
//         setChatHistory({});
//         setCurrentChat([]);
//       }
//     } catch (error) {
//       console.error("Error fetching chat history:", error);
//       setChatHistory({});
//       setCurrentChat([]);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleUserSelection = (userId: string) => {
//     fetchChatHistory(userId);
//   };

//   const handleTabChange = (tab: string) => {
//     setActiveTab(tab);
//     setSelectedUser(null);
//     setChatHistory({});
//     setCurrentChat([]);
//   };

//   const filteredUsers = Array.isArray(users)
//     ? users.filter((user) => {
//         const matchesTab =
//           (activeTab === "guest" && user.userType === "guest") ||
//           (activeTab === "login" && user.userType !== "guest");

//         const matchesSearch =
//           user.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           user.userId?.toLowerCase().includes(searchTerm.toLowerCase());

//         const userCreatedAt = new Date(user.createdAt);
//         const matchesDateRange =
//           (!startDate || userCreatedAt >= startDate) &&
//           (!endDate || userCreatedAt <= endDate);

//         return (
//           matchesTab && (searchTerm === "" || matchesSearch) && matchesDateRange
//         );
//       })
//     : [];

//   const formatTime = (dateString: string) => {
//     return new Date(dateString).toLocaleString("en-US", {
//       hour: "numeric",
//       minute: "numeric",
//       hour12: true,
//     });
//   };

//   const formatDateTime = (dateString: string) => {
//     return new Date(dateString).toLocaleString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//       hour: "numeric",
//       minute: "numeric",
//       hour12: true,
//     });
//   };

//   const getSelectedUserName = () => {
//     const user = users.find((u) => u.userId === selectedUser);
//     return user?.userType === "guest"
//       ? "Guest User"
//       : user?.userName || "Unknown User";
//   };

//   return (
//     <div className="p-1 sm:p-3 bg-gray-50 min-h-screen">
//       <div className="mb-4 flex justify-between items-center">
//         <button
//           className="lg:hidden flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-600 text-white text-xs"
//           onClick={() => setShowFilters(!showFilters)}
//         >
//           {showFilters ? (
//             <>
//               <X size={14} /> Hide Filters
//             </>
//           ) : (
//             <>
//               <Filter size={14} /> Show Filters
//             </>
//           )}
//         </button>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6">
//         {/* Users List */}
//         <div className="lg:col-span-1 bg-white rounded-lg shadow-md p-2">
//           <div className="flex border-b">
//             {["guest", "login"].map((tab) => (
//               <button
//                 key={tab}
//                 className={`flex-1 px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm font-medium rounded-md transition-colors duration-200 ${
//                   activeTab === tab
//                     ? "bg-teal-600 text-white"
//                     : "bg-gray-50 text-gray-700 hover:bg-gray-100"
//                 }`}
//                 onClick={() => handleTabChange(tab)}
//               >
//                 {tab === "guest" ? "Guest Users" : "Login Users"}
//               </button>
//             ))}
//           </div>

//           <div className="p-2 sm:p-4">
//             <div className="relative mb-4">
//               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                 <Search className="text-gray-400 w-3 h-3 sm:w-4 sm:h-4" />
//               </div>
//               <input
//                 type="text"
//                 placeholder="Search users..."
//                 className="w-full pl-8 sm:pl-10 pr-2 sm:pr-4 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 bg-white"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>

//             {/* Mobile filter toggle */}
//             <div className={`lg:hidden ${showFilters ? "block" : "hidden"}`}>
//               <div className="mb-4 p-3 bg-gray-50 rounded-lg ">
//                 <div className="flex items-center justify-between mb-2">
//                   <h3 className="text-xs font-medium text-gray-700">
//                     Date Filters
//                   </h3>
//                   <button
//                     onClick={() => {
//                       setStartDate(null);
//                       setEndDate(null);
//                     }}
//                     className="text-xs text-teal-600 hover:text-teal-800"
//                   >
//                     Clear
//                   </button>
//                 </div>
//                 <div className="grid grid-cols-2 gap-2">
//                   <div>
//                     <label className="block text-xs text-gray-500 mb-1">
//                       Start Date
//                     </label>
//                     <DatePicker
//                       selected={startDate}
//                       onChange={(date: Date | null) => setStartDate(date)}
//                       selectsStart
//                       startDate={startDate}
//                       endDate={endDate || undefined}
//                       placeholderText="Start date"
//                       className="w-full p-1.5 text-xs border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-xs text-gray-500 mb-1">
//                       End Date
//                     </label>
//                     <DatePicker
//                       selected={endDate}
//                       onChange={(date: Date | null) => setEndDate(date)}
//                       selectsEnd
//                       startDate={startDate || undefined}
//                       endDate={endDate}
//                       minDate={startDate || undefined}
//                       placeholderText="End date"
//                       className="w-full p-1.5 text-xs border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Desktop filters */}
//             <div className="hidden lg:block">
//               <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mb-4">
//                 <div className="flex-1">
//                   <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
//                     Start Date
//                   </label>
//                   <DatePicker
//                     selected={startDate}
//                     onChange={(date: Date | null) => setStartDate(date)}
//                     selectsStart
//                     startDate={startDate}
//                     endDate={endDate || undefined}
//                     placeholderText="Start date"
//                     className="w-full p-1.5 sm:p-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500"
//                   />
//                 </div>

//                 <div className="flex-1">
//                   <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
//                     End Date
//                   </label>
//                   <DatePicker
//                     selected={endDate}
//                     onChange={(date: Date | null) => setEndDate(date)}
//                     selectsEnd
//                     startDate={startDate || undefined}
//                     endDate={endDate}
//                     minDate={startDate || undefined}
//                     placeholderText="End date"
//                     className="w-full p-1.5 sm:p-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500"
//                   />
//                 </div>
//               </div>
//               <button
//                 onClick={() => {
//                   setStartDate(null);
//                   setEndDate(null);
//                 }}
//                 className="w-full px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg hover:bg-teal-700 transition-colors text-xs sm:text-sm font-medium bg-teal-600 text-white mb-4"
//               >
//                 Clear Filters
//               </button>
//             </div>
//           </div>

//           <div className="overflow-y-auto max-h-[500px] sm:max-h-[500px] px-2 sm:px-4 pb-4">
//             {filteredUsers.length > 0 ? (
//               <div className="space-y-2">
//                 {filteredUsers.map((user) => (
//                   <div
//                     key={user.userId}
//                     className={`flex items-center p-2 sm:p-3 rounded-lg cursor-pointer transition-all duration-200 ${
//                       selectedUser === user.userId
//                         ? "bg-gray-50 border-l-4 border-teal-600"
//                         : "hover:bg-gray-50 border-l-4 border-transparent"
//                     }`}
//                     onClick={() => handleUserSelection(user.userId)}
//                   >
//                     <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-teal-400 to-white flex items-center justify-center mr-2 sm:mr-3 flex-shrink-0">
//                       <User className="w-3 h-3 sm:w-5 sm:h-5 text-teal-800" />
//                     </div>
//                     <div className="flex-1 min-w-0">
//                       <div className="flex justify-between">
//                         <span className="text-xs sm:text-sm font-medium text-gray-800 truncate">
//                           {user.userType === "guest"
//                             ? "Guest User"
//                             : user.userName || "Unnamed User"}
//                         </span>
//                         <span className="text-xs text-gray-500">
//                           {formatTime(user.lastActiveAt.toString())}
//                         </span>
//                       </div>
//                       <div className="flex items-center mt-1 text-xs text-gray-500">
//                         <p className="truncate">
//                           Last active:{" "}
//                           {formatTime(user.lastActiveAt.toString())}
//                           {/* {user.userId.substring(0, 8)}... */}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <div className="flex flex-col items-center justify-center p-4 sm:p-8 text-center">
//                 <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gray-100 flex items-center justify-center mb-2 sm:mb-4">
//                   <User className="w-5 h-5 sm:w-8 sm:h-8 text-gray-400" />
//                 </div>
//                 <p className="text-xs sm:text-sm text-gray-500 font-medium">
//                   No users found
//                 </p>
//                 <p className="text-xs text-gray-400 mt-1">
//                   Try adjusting your search or date range
//                 </p>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Chat Display */}
//         <div className="col-span-1 lg:col-span-2 bg-white rounded-lg shadow-md flex flex-col">
//           <div className="border-b px-4 sm:px-6 py-3 sm:py-4 bg-gray-50">
//             {selectedUser ? (
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center">
//                   <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-teal-400 to-white flex items-center justify-center mr-2 sm:mr-3 flex-shrink-0">
//                     <User className="w-3 h-3 sm:w-5 sm:h-5 text-teal-800" />
//                   </div>
//                   <div>
//                     <h3 className="text-sm sm:text-base font-semibold text-gray-800">
//                       {getSelectedUserName()}
//                     </h3>
//                     <p className="text-xs text-gray-500">
//                       Last active:{" "}
//                       {selectedUser &&
//                         users.find((u) => u.userId === selectedUser)
//                           ?.lastActiveAt &&
//                         formatDateTime(
//                           users
//                             .find((u) => u.userId === selectedUser)!
//                             .lastActiveAt.toString()
//                         )}
//                     </p>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <span
//                     className={`px-2 py-1 rounded-full text-xs ${
//                       users.find((u) => u.userId === selectedUser)?.isActive
//                         ? "bg-green-100 text-green-800"
//                         : "bg-gray-100 text-gray-800"
//                     }`}
//                   >
//                     {users.find((u) => u.userId === selectedUser)?.isActive
//                       ? "Active"
//                       : "Inactive"}
//                   </span>
//                   <button className="p-1 sm:p-2 rounded-full hover:bg-gray-200 transition-colors duration-200">
//                     <MoreHorizontal className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
//                   </button>
//                 </div>
//               </div>
//             ) : (
//               <div className="text-center">
//                 <h3 className="text-sm sm:text-base font-semibold text-gray-700">
//                   Select a user to view chat history
//                 </h3>
//               </div>
//             )}
//           </div>

//           <div className="flex-1 overflow-y-auto p-3 sm:p-6 space-y-4 sm:space-y-6 max-h-[800px] bg-gray-50">
//             {isLoading ? (
//               <div className="flex justify-center items-center h-64">
//                 <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-teal-600"></div>
//               </div>
//             ) : selectedUser ? (
//               <>
//                 {currentChat.length > 0 && (
//                   <div className="border-t-4 border-teal-300 bg-blue-50 p-3 sm:p-4 space-y-3 sm:space-y-4 rounded-lg shadow-sm ">
//                     <div className="flex items-center pt-1 sm:pt-2 justify-center">
//                       <div className="px-3 py-1 rounded-full text-xs bg-teal-100 text-teal-800 font-medium">
//                         Active Session:{" "}
//                         {currentChat[0].chatSessionId.substring(0, 8)}...
//                       </div>
//                     </div>

//                     {currentChat.map((chat) => (
//                       <div key={chat.chatId} className="space-y-3 sm:space-y-4">
//                         <div className="flex items-start gap-2">
//                           <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-teal-400 to-white flex items-center justify-center flex-shrink-0 mt-1">
//                             <User className="w-3 h-3 sm:w-5 sm:h-5 text-teal-800" />
//                           </div>
//                           <div className="flex-1">
//                             <div className="bg-white text-gray-800 p-4 rounded-2xl rounded-tl-none shadow-lg">
//                               <p className="text-xs sm:text-sm whitespace-pre-wrap">
//                                 {chat.question}
//                               </p>
//                             </div>
//                             <p className="text-xs text-gray-400 mt-1 ml-1 flex items-center gap-1">
//                               <Clock className="w-3 h-3" />
//                               {chat.askedTime && formatTime(chat.askedTime)}
//                             </p>
//                           </div>
//                         </div>

//                         {chat.answer && (
//                           <div className="flex items-start justify-end gap-2">
//                             <div className="flex-1 max-w-[90%]">
//                               <div className="whitespace-pre-wrap bg-white p-4 rounded-2xl rounded-tr-none shadow-lg">
//                                 <Answer
//                                   className="whitespace-pre-wrap text-xs sm:text-sm"
//                                   chatMessage={chat.answer}
//                                 />
//                               </div>
//                               <p className="text-xs text-gray-400 mt-1 mr-1 flex items-center justify-end gap-1">
//                                 <Clock className="w-3 h-3" />
//                                 {chat.answeredTime &&
//                                   formatTime(chat.answeredTime)}
//                               </p>
//                             </div>
//                             <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-teal-400 to-white flex items-center justify-center flex-shrink-0 mt-1">
//                               <Bot className="w-3 h-3 sm:w-5 sm:h-5 text-teal-800" />
//                             </div>
//                           </div>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 )}

//                 {Object.entries(chatHistory).map(([sessionId, messages]) => {
//                   if (sessionId === currentChat[0]?.chatSessionId) {
//                     return null;
//                   }

//                   return (
//                     <div
//                       key={sessionId}
//                       className="border-t-4 border-blue-300 p-3 sm:p-4 bg-blue-50 space-y-3 sm:space-y-4 rounded-lg shadow-sm "
//                     >
//                       <div className="flex items-center pt-1 sm:pt-2 justify-center">
//                         <div className="px-3 py-1 rounded-full text-xs bg-indigo-100 text-indigo-800 font-medium">
//                           Session ID: {sessionId.substring(0, 8)}...
//                         </div>
//                       </div>

//                       {messages.map((chat) => (
//                         <div
//                           key={chat.chatId}
//                           className="space-y-3 sm:space-y-4"
//                         >
//                           <div className="flex items-start gap-2">
//                             <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-teal-400 to-white flex items-center justify-center flex-shrink-0 mt-1">
//                               <User className="w-3 h-3 sm:w-5 sm:h-5 text-teal-800" />
//                             </div>
//                             <div className="flex-1">
//                               <div className="bg-white text-gray-800 p-4 rounded-2xl rounded-tl-none shadow-lg">
//                                 <p className="text-xs sm:text-sm whitespace-pre-wrap">
//                                   {chat.question}
//                                 </p>
//                               </div>
//                               <p className="text-xs text-gray-400 mt-1 ml-1 flex items-center gap-1">
//                                 <Clock className="w-3 h-3" />
//                                 {chat.askedTime && formatTime(chat.askedTime)}
//                               </p>
//                             </div>
//                           </div>

//                           {chat.answer && (
//                             <div className="flex items-start justify-end gap-2">
//                               <div className="flex-1 max-w-[90%]">
//                                 <div className="whitespace-pre-wrap bg-white p-4 rounded-2xl rounded-tr-none shadow-lg">
//                                   <Answer
//                                     className="whitespace-pre-wrap text-xs sm:text-sm"
//                                     chatMessage={chat.answer}
//                                   />
//                                 </div>
//                                 <p className="text-xs text-gray-400 mt-1 mr-1 flex items-center justify-end gap-1">
//                                   <Clock className="w-3 h-3" />
//                                   {chat.answeredTime &&
//                                     formatTime(chat.answeredTime)}
//                                 </p>
//                               </div>
//                               <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-teal-400 to-white flex items-center justify-center flex-shrink-0 mt-1">
//                                 <Bot className="w-3 h-3 sm:w-5 sm:h-5 text-teal-800" />
//                               </div>
//                             </div>
//                           )}
//                         </div>
//                       ))}
//                     </div>
//                   );
//                 })}

//                 {currentChat.length === 0 &&
//                   Object.keys(chatHistory).length === 0 && (
//                     <div className="flex flex-col items-center justify-center h-64 text-center">
//                       <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gray-100 flex items-center justify-center mb-2 sm:mb-4">
//                         <Search className="w-5 h-5 sm:w-8 sm:h-8 text-gray-400" />
//                       </div>
//                       <p className="text-xs sm:text-sm text-gray-500 font-medium">
//                         No chat history found
//                       </p>
//                       <p className="text-xs text-gray-400 mt-1">
//                         This user hasn't started any conversations yet
//                       </p>
//                     </div>
//                   )}
//               </>
//             ) : (
//               <div className="flex flex-col items-center justify-center h-64 text-center">
//                 <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-teal-400 to-white flex items-center justify-center mb-2 sm:mb-3 flex-shrink-0">
//                   <User className="w-3 h-3 sm:w-5 sm:h-5 text-teal-800" />
//                 </div>
//                 <p className="text-xs sm:text-sm text-gray-500 font-medium">
//                   No user selected
//                 </p>
//                 <p className="text-xs text-gray-400 mt-1">
//                   Select a user from the list to view their chat history
//                 </p>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Calendar Component - Hidden on mobile */}
//         <div className="hidden lg:block lg:col-span-1 bg-white rounded-lg shadow-md">
//           <div className="border-b px-4 sm:px-6 py-3 sm:py-4 bg-gray-50">
//             <div className="flex items-center">
//               <CalendarIcon className="w-4 h-4 sm:w-5 sm:h-5 text-teal-800 mr-2" />
//               <h3 className="text-sm sm:text-base font-semibold text-gray-800">
//                 Calendar
//               </h3>
//             </div>
//           </div>
//           <div className="p-2 sm:p-4">
//             <CalendarComponent />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;
