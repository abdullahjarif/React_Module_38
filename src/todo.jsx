// export default function Todo({ task, isDone }) {
//   if (isDone === true) {
//     return (
//       <div
//         style={{
//           margin: "10px",
//           padding: "10px",
//           borderRadius: "20px",
//           border: "3px solid yellow",
//         }}
//       >
//         <p>Done: {task}</p>
//       </div>
//     );
//   } else {
//     return (
//       <div
//         style={{
//           margin: "10px",
//           padding: "10px",
//           borderRadius: "20px",
//           border: "3px solid yellow",
//         }}
//       >
//         <p>Pending: {task}</p>
//       </div>
//     );
//   }
// }

export default function Todo({task, isDone, time}) {
  if (isDone === true) {
    return (
      <div
        style={{
          margin: "10px",
          padding: "10px",
          borderRadius: "20px",
          border: "3px solid yellow",
        }}
      >
        <p>Done: {task} Duration : {time}</p>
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
      <p>Pending: {task}</p>
    </div>
  );
}
