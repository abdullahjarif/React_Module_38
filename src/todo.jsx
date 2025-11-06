// conditional rendering option 01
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

// conditional rendering option 02
// export default function Todo({task, isDone, time = 0}) {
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
//         <p>Done: {task} Duration : {time}</p>
//       </div>
//     );
//   }
//   return (
//     <div
//       style={{
//         margin: "10px",
//         padding: "10px",
//         borderRadius: "20px",
//         border: "3px solid red",
//       }}
//     >
//       <p>Pending: {task}</p>
//     </div>
//   );
// }

// conditional rendaring: option 03 --> ternary
// condition? true? false

// export default function Todo({ task, isDone, time = 0 }) {
//   return isDone ? (
//     <div
//       style={{
//         border: "3px solid yellowgreen",
//         borderRadius: "20px",
//         margin: "10px",
//         padding: "10px",
//       }}
//     >
//       <p>
//         Done: {task} Duration: {time}
//       </p>
//     </div>
//   ) : (
//     <div
//       style={{
//         border: "3px solid red",
//         borderRadius: "20px",
//         margin: "10px",
//         padding: "10px",
//       }}
//     >
//       <p>Pending: {task}</p>
//     </div>
//   );
// }

// conditonal rendering option: 4 using && operator [it works when it is true]
// export default function Todo({ task, isDone, time = 0 }) {
//   return (
//     isDone && (
//       <li>
//         Done Tasks: {task} Duration: {time}
//       </li>
//     )
//   );
// }

// conditonal rendering option: 5 using || operator [it works when it is false]
// export default function Todo({ task, isDone, time = 0 }) {
//   return (
//     isDone || (
//       <div style={{
//         border: "3px solid red",
//         borderRadius: "20px",
//         margin: "10px",
//         padding: "10px"
//       }}>
//         <p>Done Tasks: {task}</p>
//       </div>
//     )
//   );
// }

// export default function Todo({task, isDone}){
//   if (isDone === true) {
//     return null;
//   }else{
//     return(
//       <p>Pending: {task}</p>
//     )
//   }
// };

// condtional rendering option 06 --> use variable
export default function Todo({ task, isDone, time }) {
  const displayTime = time ? time : 100;
  let listItem;
  if (isDone === true) {
    listItem = <p>Done: {task} Duration: {displayTime}</p>;
  } else {
    listItem = <p>Pending: {task}</p>;
  }
  return listItem;
}


// conditional rendering 6 types

// conditional rendaring: 1'st type: normal if ... else 
  // if(condition){return ...} else{return ...}

// conditional rendaring: 2'nd type: normal if ...  else
  // if(condition){return ...} then {return ...}

// conditional rendaring: type 03 --> ternary
// condition? true : false

// conditional rendaring: type - 04 using && operator [it works when it is true]
// if(condition){return ( isDone && ...)} 

// conditional rendaring: type - 05 using || operator [it works when it is false]
// if(condition){return ( isDone || ...)} 

// condtional rendering type 06 --> use variable
