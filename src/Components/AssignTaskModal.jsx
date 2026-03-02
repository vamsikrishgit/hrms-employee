import { createPortal } from "react-dom";
import { useState } from "react";

function AssignTaskModal({ employeeId, onClose, onTaskAssigned }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    deadline: "",
    priority: "medium"
  });

  const handleAssign = async () => {
    // Mock task assignment - in real app this would call API
    const newTask = {
      _id: Date.now().toString(),
      ...form,
      employeeId,
      status: "Pending",
      createdAt: new Date().toISOString(),
      comments: []
    };
    
    console.log("Assigning task:", newTask);
    onTaskAssigned(newTask);
    onClose();
  };

  // Set minimum date to today
  const today = new Date().toISOString().split('T')[0];

  return createPortal(
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded w-96 max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">
          Assign Task
        </h2>

        <input
          className="border w-full p-2 mb-3"
          placeholder="Task Title"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <textarea
          className="border w-full p-2 mb-3"
          placeholder="Description"
          rows={3}
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <div className="mb-3">
          <label className="block text-sm font-medium mb-1">Deadline</label>
          <input
            type="date"
            className="border w-full p-2"
            min={today}
            value={form.deadline}
            onChange={(e) =>
              setForm({ ...form, deadline: e.target.value })
            }
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Priority</label>
          <select
            className="border w-full p-2"
            value={form.priority}
            onChange={(e) =>
              setForm({ ...form, priority: e.target.value })
            }
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleAssign}
            className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-300"
            disabled={!form.title || !form.deadline}
          >
            Assign Task
          </button>

          <button
            onClick={onClose}
            className="ml-3 text-red-500"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>,
    document.getElementById("modal-root")
  );
}

export default AssignTaskModal;