import { useState } from "react";
import { useSelector } from "react-redux";

function TaskComments({ taskId, comments, onAddComment }) {
  const [newComment, setNewComment] = useState("");
  const { user } = useSelector((state) => state.auth);

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment = {
        _id: Date.now().toString(),
        text: newComment,
        author: user?.name || "Anonymous",
        authorId: user?.id,
        createdAt: new Date().toISOString()
      };
      onAddComment(taskId, comment);
      setNewComment("");
    }
  };

  return (
    <div className="mt-4 border-t pt-4">
      <h4 className="font-semibold mb-3">Comments</h4>
      
      {/* Comments List */}
      <div className="space-y-2 mb-4 max-h-40 overflow-y-auto">
        {comments?.length === 0 ? (
          <p className="text-gray-500 text-sm">No comments yet</p>
        ) : (
          comments.map((comment) => (
            <div key={comment._id} className="bg-gray-50 p-2 rounded">
              <div className="flex justify-between items-start">
                <span className="font-medium text-sm">{comment.author}</span>
                <span className="text-xs text-gray-500">
                  {new Date(comment.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm text-gray-700 mt-1">{comment.text}</p>
            </div>
          ))
        )}
      </div>

      {/* Add Comment */}
      <div className="flex gap-2">
        <input
          type="text"
          className="flex-1 border p-2 text-sm"
          placeholder="Add a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
        />
        <button
          onClick={handleAddComment}
          className="bg-blue-500 text-white px-3 py-1 text-sm rounded"
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default TaskComments;
