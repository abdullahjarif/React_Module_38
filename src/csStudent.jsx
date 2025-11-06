export default function CSstudent({csStudent}) {
  return (
    <div style={{
        margin: '10px',
        padding: '10px',
        textAlign: 'left',
        border: '3px solid yellowgreen',
        borderRadius: '20px'
    }}>
      <p>Student: {csStudent}</p>
    </div>
  );
}
