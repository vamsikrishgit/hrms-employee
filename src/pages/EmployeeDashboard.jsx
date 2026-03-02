import { useEffect, useState, useMemo } from "react";
import { useSelector } from "react-redux";
import MainLayout from "../layout/MainLayout";
import TaskCard from "../Components/TaskCard";
import PaginationControls from "../Components/PaginationControls";

function EmployeeDashboard() {
  const user = useSelector(s => s.auth.user);
  const [tasks, setTasks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [filterStatus, setFilterStatus] = useState("all");

  const itemsPerPage = 5;

  useEffect(() => {
    // Mock tasks data - in real app this would call API
    const mockTasks = [
      { 
        _id: "1", 
        title: "Complete project documentation", 
        description: "Write comprehensive documentation for the new features",
        status: "In Progress",
        priority: "high",
        deadline: "2026-03-05",
        employeeId: user?.id || "123",
        createdAt: "2026-02-20",
        comments: [
          { _id: "c1", text: "Started working on the API docs", author: "John Doe", createdAt: "2026-02-25" },
          { _id: "c2", text: "Need help with the authentication section", author: "John Doe", createdAt: "2026-02-26" }
        ]
      },
      { 
        _id: "2", 
        title: "Review code changes", 
        description: "Review pull requests from team members",
        status: "Pending",
        priority: "medium",
        deadline: "2026-03-08",
        employeeId: user?.id || "123",
        createdAt: "2026-02-22",
        comments: []
      },
      { 
        _id: "3", 
        title: "Update team on progress", 
        description: "Prepare weekly progress report",
        status: "Completed",
        priority: "low",
        deadline: "2026-03-01",
        employeeId: user?.id || "123",
        createdAt: "2026-02-18",
        comments: [
          { _id: "c3", text: "Report submitted successfully", author: "Jane Smith", createdAt: "2026-02-28" }
        ]
      },
      { 
        _id: "4", 
        title: "Fix login bug", 
        description: "Resolve authentication issue reported by users",
        status: "Pending",
        priority: "high",
        deadline: "2026-03-03",
        employeeId: user?.id || "123",
        createdAt: "2026-02-26",
        comments: []
      },
      { 
        _id: "5", 
        title: "Optimize database queries", 
        description: "Improve performance of slow-running queries",
        status: "In Progress",
        priority: "medium",
        deadline: "2026-03-10",
        employeeId: user?.id || "123",
        createdAt: "2026-02-24",
        comments: [
          { _id: "c4", text: "Identified 3 slow queries", author: "John Doe", createdAt: "2026-02-27" }
        ]
      },
      { 
        _id: "6", 
        title: "Design new dashboard", 
        description: "Create mockups for analytics dashboard",
        status: "Pending",
        priority: "low",
        deadline: "2026-03-15",
        employeeId: user?.id || "123",
        createdAt: "2026-02-25",
        comments: []
      }
    ];
    setTasks(mockTasks);
  }, [user?.id]);

  // Filter tasks based on status
  const filteredTasks = useMemo(() => {
    if (filterStatus === "all") return tasks;
    return tasks.filter(t => t.status === filterStatus);
  }, [tasks, filterStatus]);

  // Pagination
  const paginatedTasks = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredTasks.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredTasks, currentPage]);

  const totalPages = Math.ceil(filteredTasks.length / itemsPerPage);

  // Task statistics
  const taskStats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === "Completed").length;
    const inProgress = tasks.filter(t => t.status === "In Progress").length;
    const pending = tasks.filter(t => t.status === "Pending").length;
    const overdue = tasks.filter(task => 
      task.deadline && 
      new Date(task.deadline) < new Date() && 
      task.status !== "Completed"
    ).length;

    return { total, completed, inProgress, pending, overdue };
  }, [tasks]);

  const handleStatusChange = (taskId, newStatus) => {
    setTasks(tasks.map(task => 
      task._id === taskId ? { ...task, status: newStatus } : task
    ));
  };

  const handleAddComment = (taskId, comment) => {
    setTasks(tasks.map(task => 
      task._id === taskId 
        ? { ...task, comments: [...(task.comments || []), comment] }
        : task
    ));
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">My Tasks</h2>
          <div className="text-sm text-gray-600">
            Welcome back, {user?.name || "Employee"}
          </div>
        </div>

        {/* Task Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <h3 className="text-sm font-medium text-gray-500">Total</h3>
            <p className="text-2xl font-bold text-blue-600">{taskStats.total}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <h3 className="text-sm font-medium text-gray-500">Pending</h3>
            <p className="text-2xl font-bold text-red-600">{taskStats.pending}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <h3 className="text-sm font-medium text-gray-500">In Progress</h3>
            <p className="text-2xl font-bold text-yellow-600">{taskStats.inProgress}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <h3 className="text-sm font-medium text-gray-500">Completed</h3>
            <p className="text-2xl font-bold text-green-600">{taskStats.completed}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <h3 className="text-sm font-medium text-gray-500">Overdue</h3>
            <p className="text-2xl font-bold text-red-600">{taskStats.overdue}</p>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h3 className="text-lg font-semibold">Task List</h3>
            <select
              value={filterStatus}
              onChange={(e) => {
                setFilterStatus(e.target.value);
                setCurrentPage(1);
              }}
              className="border p-2 rounded"
            >
              <option value="all">All Tasks</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-4">
          {paginatedTasks.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
              No tasks found for the selected filter.
            </div>
          ) : (
            paginatedTasks.map(task => (
              <TaskCard
                key={task._id}
                task={task}
                onStatusChange={handleStatusChange}
                onAddComment={handleAddComment}
                showComments={false}
              />
            ))
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <PaginationControls
            page={currentPage}
            totalPages={totalPages}
            setPage={setCurrentPage}
          />
        )}
      </div>
    </MainLayout>
  );
}

export default EmployeeDashboard;