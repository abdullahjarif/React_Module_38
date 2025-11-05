export default function StudentProgressionForm({
  courseName,
  gradeResult,
  marksResult,
  passCourse,
}) {
  if (passCourse === true) {
    return (
      <div
        style={{
          margin: "10px",
          padding: "10px",
          borderRadius: "20px",
          border: "3px solid yellow",
        }}
      >
        <p>Course Name: {courseName}</p>
        <p>Grade: {gradeResult}</p>
        <p>Marks: {marksResult}</p>
      </div>
    );
  }
  return (
    <div
      style={{
        margin: "10px",
        padding: "10px",
        borderRadius: "20px",
        border: "3px solid red",
      }}
    >
      <p>Course Name: {courseName}</p>
      <p>Grade: {gradeResult}</p>
      <p>Marks: {marksResult}</p>
    </div>
  );
}
