import { useEffect, useState } from 'react';

const initialForm = {
  name: '',
  class_name: '',
  age: '',
  gender: '',
};

const StudentForm = ({ onSubmit, editingStudent, clearEdit }) => {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (editingStudent) {
      setForm({
        name: editingStudent.name || '',
        class_name: editingStudent.class_name || '',
        age: editingStudent.age || '',
        gender: editingStudent.gender || '',
      });
    } else {
      setForm(initialForm);
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      ...form,
      age: form.age ? Number(form.age) : '',
    });

    if (!editingStudent) {
      setForm(initialForm);
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <h3>{editingStudent ? 'Edit Student' : 'Add Student'}</h3>

      <input
        type="text"
        name="name"
        placeholder="Student Name"
        value={form.name}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="class_name"
        placeholder="Class"
        value={form.class_name}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="age"
        placeholder="Age"
        value={form.age}
        onChange={handleChange}
      />

      <select
        name="gender"
        value={form.gender}
        onChange={handleChange}
      >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>

      <div className="form-actions">
        <button type="submit">
          {editingStudent ? 'Update Student' : 'Add Student'}
        </button>

        {editingStudent && (
          <button
            type="button"
            className="secondary"
            onClick={clearEdit}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default StudentForm;