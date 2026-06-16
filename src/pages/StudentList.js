import { useContext } from "react";
import students from "../data/students";
import { StudentContext } from "../context/StudentContext";

function StudentList() {
  const { addToFavourite } = useContext(StudentContext);

  return (
    <div className="container">
      <h2>Student List</h2>

      {students.map((student) => (
        <div className="card" key={student.id}>
          <p>
            <strong>Name:</strong> {student.name}
          </p>

          <p>
            <strong>Roll No:</strong> {student.rollNo}
          </p>

          <button
            onClick={() => addToFavourite(student)}
          >
            Add to Favourite
          </button>
        </div>
      ))}
    </div>
  );
}

export default StudentList;