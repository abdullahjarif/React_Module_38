export default function MobileDevices({ mobileDevice }) {
  return (
    <div
      style={{
        margin: "10px",
        padding: "10px",
        textAlign: "left"
      }}
    >
      <p>Model Name: {mobileDevice}</p>
    </div>
  );
}
