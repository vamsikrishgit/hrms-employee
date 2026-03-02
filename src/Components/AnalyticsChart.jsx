import { PieChart, Pie, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line, ResponsiveContainer } from "recharts";
import { useMemo } from "react";

function AnalyticsChart({ tasks, employees }) {
  const analyticsData = useMemo(() => {
    // Status distribution
    const statusData = [
      { name: "Completed", value: tasks.filter(t => t.status === "Completed").length },
      { name: "In Progress", value: tasks.filter(t => t.status === "In Progress").length },
      { name: "Pending", value: tasks.filter(t => t.status === "Pending").length }
    ];

    // Priority distribution
    const priorityData = [
      { name: "High", value: tasks.filter(t => t.priority === "high").length },
      { name: "Medium", value: tasks.filter(t => t.priority === "medium").length },
      { name: "Low", value: tasks.filter(t => t.priority === "low").length }
    ];

    // Task completion percentage
    const completionRate = tasks.length > 0 
      ? Math.round((tasks.filter(t => t.status === "Completed").length / tasks.length) * 100)
      : 0;

    // Overdue tasks
    const overdueTasks = tasks.filter(task => 
      task.deadline && 
      new Date(task.deadline) < new Date() && 
      task.status !== "Completed"
    ).length;

    // Employee task distribution (if employee data is available)
    const employeeTaskData = employees?.map(emp => ({
      name: emp.name,
      assigned: tasks.filter(t => t.employeeId === emp._id).length,
      completed: tasks.filter(t => t.employeeId === emp._id && t.status === "Completed").length
    })) || [];

    // Tasks created over time (mock data for demo)
    const weeklyData = [
      { name: "Mon", tasks: 4 },
      { name: "Tue", tasks: 3 },
      { name: "Wed", tasks: 7 },
      { name: "Thu", tasks: 5 },
      { name: "Fri", tasks: 6 },
      { name: "Sat", tasks: 2 },
      { name: "Sun", tasks: 1 }
    ];

    return {
      statusData,
      priorityData,
      completionRate,
      overdueTasks,
      employeeTaskData,
      weeklyData,
      totalTasks: tasks.length
    };
  }, [tasks, employees]);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500">Total Tasks</h3>
          <p className="text-2xl font-bold text-blue-600">{analyticsData.totalTasks}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500">Completion Rate</h3>
          <p className="text-2xl font-bold text-green-600">{analyticsData.completionRate}%</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500">Overdue Tasks</h3>
          <p className="text-2xl font-bold text-red-600">{analyticsData.overdueTasks}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500">Total Employees</h3>
          <p className="text-2xl font-bold text-purple-600">{employees?.length || 0}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Distribution Pie Chart */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">Task Status Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analyticsData.statusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                label
              />
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Priority Distribution Bar Chart */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">Priority Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analyticsData.priorityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Task Creation Line Chart */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">Weekly Task Creation</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analyticsData.weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="tasks" stroke="#8884d8" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Employee Performance */}
        {analyticsData.employeeTaskData.length > 0 && (
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-4">Employee Performance</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analyticsData.employeeTaskData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="assigned" fill="#8884d8" name="Assigned" />
                <Bar dataKey="completed" fill="#82ca9d" name="Completed" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}

export default AnalyticsChart;