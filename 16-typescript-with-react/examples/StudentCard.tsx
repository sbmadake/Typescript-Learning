import { useState } from "react";

interface Student {
  id: number;
  name: string;
  course: string;
}

interface StudentCardProps {
  student: Student;
  onSelect: (student: Student) => void;
}

export function StudentCard({ student, onSelect }: StudentCardProps) {
  const [expanded, setExpanded] = useState<boolean>(false);

  return (
    <article>
      <h2>{student.name}</h2>
      <p>{student.course}</p>
      <button onClick={() => setExpanded(current => !current)}>
        {expanded ? "Hide" : "Show"} details
      </button>
      {expanded && <p>Student ID: {student.id}</p>}
      <button onClick={() => onSelect(student)}>Select student</button>
    </article>
  );
}
