export default function Food({ foodmenu, otherTask, isHungry }) {
  if (isHungry === true) {
    return (
      <div
        style={{
          margin: "10px",
          padding: "10px",
          borderRadius: "20px",
          border: "3px solid yellow",
        }}
      >
        <div>
          <p>Food Name: {foodmenu}</p>
        </div>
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
      <p>Other Task: {otherTask}</p>
    </div>
  );
}
