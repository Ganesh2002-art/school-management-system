const StudentTable = ({ students, onEdit, onDelete }) => {
  return (
    <div className="card">
      <h3>Students List</h3>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Class</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.length > 0 ? (
            students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.class_name}</td>
                <td>{student.age || '-'}</td>
                <td>{student.gender || '-'}</td>
                <td>
                  <button onClick={() => onEdit(student)}>Edit</button>
                  <button className="danger" onClick={() => onDelete(student.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No students found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;