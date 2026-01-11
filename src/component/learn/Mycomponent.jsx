const MyComponent = () => {
  // const anhquan = "Hello,";
  
  const aq = {
    name :"Quân",
    age : 22,
    gender : "male",
  }
  return (
    <>
      <div> {JSON.stringify(aq)} My Name is Quan </div>
      <div className="my-style"
      style={
         { borderRadius: "8px",
          backgroundColor: "lightgreen",
          padding: "10px",
          margin: "10px",
         }
      }
      >child</div>
    </>
  );
  }

export default MyComponent;