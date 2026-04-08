import { useEffect, useState } from 'react';

const initialForm = {
  title: '',
  description: '',
  student_id: '',
  due_date: '',
  status: 'pending',
};

const TaskForm = ({ students, onSubmit, editingTask, clearEdit }) => {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title || '',
        description: editingTask.description || '',
        student_id: editingTask.student_id || '',
        due_date: editingTask.due_date ? editingTask.due_date.split('T')[0] : '',
        status: editingTask.status || 'pending',
      });
    } else {
      setForm(initialForm);
    }
  }, [editingTask]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm(initialForm);
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <h3>{editingTask ? 'Edit Task' : 'Assign Task'}</h3>

      <input
        type="text"
        name="title"
        placeholder="Task Title"
        value={form.title}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
      />

      <select name="student_id" value={form.student_id} onChange={handleChange} required>
        <option value="">Select Student</option>
        {students.map((student) => (
          <option key={student.id} value={student.id}>
            {student.name} - Class {student.class_name}
          </option>
        ))}
      </select>

      <input
        type="date"
        name="due_date"
        value={form.due_date}
        onChange={handleChange}
      />

      {editingTask && (
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      )}

      <div className="form-actions">
        <button type="submit">{editingTask ? 'Update' : 'Assign'}</button>
        {editingTask && (
          <button type="button" className="secondary" onClick={clearEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;