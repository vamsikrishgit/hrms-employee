import { useState } from "react";
import TaskComments from "./TaskComments";

function TaskCard({ task, onStatusChange, onAddComment, showComments = false }) {
  const [showCommentsSection, setShowCommentsSection] = useState(showComments);

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "text-green-600 bg-green-50";
      case "In Progress":
        return "text-yellow-600 bg-yellow-50";
      case "Pending":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "text-red-600 bg-red-50";
      case "medium":
        return "text-yellow-600 bg-yellow-50";
      case "low":
        return "text-green-600 bg-green-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const isOverdue = task.deadline && new Date(task.deadline) < new Date() && task.status !== "Completed";

  const handleStatusChange = (newStatus) => {
    onStatusChange && onStatusChange(task._id, newStatus);
  };

  const handleAddComment = (taskId, comment) => {
    onAddComment && onAddComment(taskId, comment);
  };

  return (
    <div className="bg-white shadow rounded-lg p-4 mb-4">
      {/* Task Header */}
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold">{task.title}</h3>
        <div className="flex gap-2">
          <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(task.priority)}`}>
            {task.priority}
          </span>
          <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(task.status)}`}>
            {task.status}
          </span>
        </div>
      </div>

      {/* Task Description */}
      {task.description && (
        <p className="text-sm text-gray-600 mb-3">{task.description}</p>
      )}

      {/* Task Metadata */}
      <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-3">
        {task.deadline && (
          <div className={`flex items-center gap-1 ${isOverdue ? 'text-red-600 font-medium' : ''}`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {new Date(task.deadline).toLocaleDateString()}
            {isOverdue && " (Overdue)"}
          </div>
        )}
        {task.createdAt && (
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Created {new Date(task.createdAt).toLocaleDateString()}
          </div>
        )}
      </div>

      {/* Status Change Actions */}
      {onStatusChange && (
        <div className="flex gap-2 mb-3">
          {task.status !== "Pending" && (
            <button
              onClick={() => handleStatusChange("Pending")}
              className="px-3 py-1 text-xs bg-red-100 text-red-600 rounded hover:bg-red-200"
            >
              Set Pending
            </button>
          )}
          {task.status !== "In Progress" && (
            <button
              onClick={() => handleStatusChange("In Progress")}
              className="px-3 py-1 text-xs bg-yellow-100 text-yellow-600 rounded hover:bg-yellow-200"
            >
              Start Progress
            </button>
          )}
          {task.status !== "Completed" && (
            <button
              onClick={() => handleStatusChange("Completed")}
              className="px-3 py-1 text-xs bg-green-100 text-green-600 rounded hover:bg-green-200"
            >
              Mark Complete
            </button>
          )}
        </div>
      )}

      {/* Comments Section */}
      {onAddComment && (
        <div>
          <button
            onClick={() => setShowCommentsSection(!showCommentsSection)}
            className="text-sm text-blue-600 hover:text-blue-800 mb-2"
          >
            {showCommentsSection ? "Hide" : "Show"} Comments ({task.comments?.length || 0})
          </button>
          
          {showCommentsSection && (
            <TaskComments
              taskId={task._id}
              comments={task.comments || []}
              onAddComment={handleAddComment}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default TaskCard;