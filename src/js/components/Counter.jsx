const Counter = ({ segundos }) => {
  const digitos = [
    Math.floor(segundos / 100000) % 10,
    Math.floor(segundos / 10000) % 10,
    Math.floor(segundos / 1000) % 10,
    Math.floor(segundos / 100) % 10,
    Math.floor(segundos / 10) % 10,
    segundos % 10,
  ];

  return (
    <>
      <div
        className="d-flex justify-content-center align-content-around"
        style={{ display: "flex", gap: "10px" }}
      >
        <div
          className="d-flex justify-content-center align-items-center rounded-3 bg-black"
          style={{
            fontSize: "5rem",
            width: "150px",
            height: "150px",
            backgroundColor: "black",
          }}
        >
          ⏰
        </div>

        {digitos.map((digito, index) => (
          <div
            className="d-flex justify-content-center align-items-center rounded-3"
            key={index}
            style={{
              width: "150px",
              height: "150px",
              backgroundColor: "black",
              color: "white",
              fontSize: "5rem",
            }}
          >
            {digito}
          </div>
        ))}
      </div>
    </>
  );
};

export default Counter;
