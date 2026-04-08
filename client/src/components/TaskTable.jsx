const TaskTable = ({ tasks, onEdit, onDelete, onMarkComplete }) => {
  return (
    <div className="card">
      <h3>Task List</h3>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Student</th>
            <th>Status</th>
            <th>Due Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <tr key={task.id}>
                <td>{task.title}</td>
                <td>{task.student_name}</td>
                <td>{task.status}</td>
                <td>{task.due_date ? task.due_date.split('T')[0] : '-'}</td>
                <td>
                  <button onClick={() => onEdit(task)}>Edit</button>

                  {task.status !== 'completed' && (
                    <button onClick={() => onMarkComplete(task.id)}>Complete</button>
                  )}

                  <button className="danger" onClick={() => onDelete(task.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No tasks found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TaskTable;