import { useEffect, useState, useMemo } from "react";
import MainLayout from "../layout/MainLayout";
import AnalyticsChart from "../Components/AnalyticsChart";
import AssignTaskModal from "../Components/AssignTaskModal";
import AddEmployeeModal from "../Components/AddEmployeeModal";
import TaskCard from "../Components/TaskCard";
import PaginationControls from "../Components/PaginationControls";

function AdminDashboard() {
  const [employees, setEmployees] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showAddEmployee, setShowAddEmployee] = useState(false);
  const [showAssignTask, setShowAssignTask] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [filterStatus, setFilterStatus] = useState("all");

  const itemsPerPage = 6;

  useEffect(() => {
    // Mock employees data - in real app this would call API
    const mockEmployees = [
      { _id: "1", name: "John Doe", email: "john@example.com", role: "employee" },
      { _id: "2", name: "Jane Smith", email: "jane@example.com", role: "employee" },
      { _id: "3", name: "Bob Johnson", email: "bob@example.com", role: "employee" }
    ];
    setEmployees(mockEmployees);

    // Mock tasks data for analytics
    const mockTasks = [
      { 
        _id: "1", 
        title: "Design new landing page", 
        description: "Create mockups and wireframes",
        status: "Completed", 
        priority: "high",
        deadline: "2026-03-01",
        employeeId: "1",
        createdAt: "2026-02-20",
        comments: [
          { _id: "c1", text: "Great work on the design!", author: "Admin", createdAt: "2026-02-25" }
        ]
      },
      { 
        _id: "2", 
        title: "Implement authentication", 
        description: "Add JWT authentication system",
        status: "In Progress", 
        priority: "high",
        deadline: "2026-03-05",
        employeeId: "2",
        createdAt: "2026-02-22",
        comments: []
      },
      { 
        _id: "3", 
        title: "Write documentation", 
        description: "Update API documentation",
        status: "Pending", 
        priority: "medium",
        deadline: "2026-03-10",
        employeeId: "3",
        createdAt: "2026-02-24",
        comments: []
      }
    ];
    setTasks(mockTasks);
  }, []);

  const completedTasks = useMemo(() => {
    return tasks.filter(t => t.status === "Completed");
  }, [tasks]);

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

  const handleAddEmployee = (newEmployee) => {
    setEmployees([...employees, newEmployee]);
  };

  const handleAssignTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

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
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Admin Dashboard</h2>
          <div className="flex gap-3">
            <button
              onClick={() => setShowAddEmployee(true)}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              Add Employee
            </button>
            <button
              onClick={() => setShowAssignTask(true)}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Assign Task
            </button>
          </div>
        </div>

        {/* Analytics Section */}
        <AnalyticsChart tasks={tasks} employees={employees} />

        {/* Tasks Section */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">All Tasks</h3>
            <select
              value={filterStatus}
              onChange={(e) => {
                setFilterStatus(e.target.value);
                setCurrentPage(1);
              }}
              className="border p-2 rounded"
            >
              <option value="all">All Status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="space-y-4">
            {paginatedTasks.map(task => (
              <TaskCard
                key={task._id}
                task={task}
                onStatusChange={handleStatusChange}
                onAddComment={handleAddComment}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <PaginationControls
              page={currentPage}
              totalPages={totalPages}
              setPage={setCurrentPage}
            />
          )}
        </div>

        {/* Employees Section */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Employees</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {employees.map(emp => (
              <div key={emp._id} className="border p-4 rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold">{emp.name}</h4>
                    <p className="text-sm text-gray-600">{emp.email}</p>
                    <p className="text-xs text-gray-500 capitalize">{emp.role}</p>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedEmployee(emp._id);
                      setShowAssignTask(true);
                    }}
                    className="bg-green-500 text-white px-3 py-1 text-sm rounded hover:bg-green-600"
                  >
                    Assign Task
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modals */}
      {showAddEmployee && (
        <AddEmployeeModal
          onClose={() => setShowAddEmployee(false)}
          onEmployeeAdded={handleAddEmployee}
        />
      )}

      {showAssignTask && (
        <AssignTaskModal
          employeeId={selectedEmployee}
          onClose={() => {
            setShowAssignTask(false);
            setSelectedEmployee(null);
          }}
          onTaskAssigned={handleAssignTask}
        />
      )}
    </MainLayout>
  );
}

export default AdminDashboard;