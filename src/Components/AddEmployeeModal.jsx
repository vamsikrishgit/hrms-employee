import { createPortal } from "react-dom";
import { useState } from "react";

function AddEmployeeModal({ onClose, onEmployeeAdded }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "employee"
  });

  const handleAddEmployee = async () => {
    // Mock adding employee - in real app this would call API
    const newEmployee = {
      _id: Date.now().toString(),
      ...form
    };
    
    console.log("Adding employee:", newEmployee);
    onEmployeeAdded(newEmployee);
    onClose();
  };

  return createPortal(
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded w-96">
        <h2 className="text-xl font-semibold mb-4">
          Add New Employee
        </h2>

        <input
          className="border w-full p-2 mb-3"
          placeholder="Employee Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          type="email"
          className="border w-full p-2 mb-3"
          placeholder="Email Address"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <select
          className="border w-full p-2 mb-3"
          value={form.role}
          onChange={(e) =>
            setForm({ ...form, role: e.target.value })
          }
        >
          <option value="employee">Employee</option>
          <option value="admin">Admin</option>
        </select>

        <div className="flex justify-end">
          <button
            onClick={handleAddEmployee}
            className="bg-blue-500 text-white px-4 py-2 rounded"
            disabled={!form.name || !form.email}
          >
            Add Employee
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

export default AddEmployeeModal;
