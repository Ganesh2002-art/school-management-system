import { useEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import StudentForm from '../components/StudentForm';
import StudentTable from '../components/StudentTable';
import {
  getStudentsApi,
  createStudentApi,
  updateStudentApi,
  deleteStudentApi,
} from '../api/studentApi';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const formRef = useRef(null);

  const fetchStudents = async () => {
    try {
      const res = await getStudentsApi();
      setStudents(res.data || []);
    } catch (error) {
      console.error(error);
      alert('Failed to fetch students');
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (formData) => {
    try {
      if (editingStudent) {
        await updateStudentApi(editingStudent.id, formData);
        alert('Student updated successfully');
      } else {
        await createStudentApi(formData);
        alert('Student added successfully');
      }

      setEditingStudent(null);
      fetchStudents();
    } catch (error) {
      alert(error?.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this student?');
    if (!confirmDelete) return;

    try {
      await deleteStudentApi(id);
      alert('Student deleted successfully');
      fetchStudents();
    } catch (error) {
      alert(error?.response?.data?.message || 'Delete failed');
    }
  };

  const handleEdit = (student) => {
    setEditingStudent(student);

    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const clearEdit = () => {
    setEditingStudent(null);
  };

  return (
    <>
      <Navbar />
      <div className="layout">
        <Sidebar />

        <div className="page-content">
          <h2>Student Management</h2>

          {/* Student Form */}
          <div ref={formRef}>
            <StudentForm
              onSubmit={handleSubmit}
              editingStudent={editingStudent}
              clearEdit={clearEdit}
            />
          </div>

          {/* Student Table */}
          <StudentTable
            students={students}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </>
  );
};

export default Students;