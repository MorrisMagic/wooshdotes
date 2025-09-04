import wooshdotes from "./asstes/wooshdotesicon.png";
import wooshpurple from "./asstes/wooshpurple.png";

function App() {
  const images = [
    "https://i.pinimg.com/1200x/2c/39/1f/2c391f8d07f506097e51693e720d17f4.jpg",
    "https://i.pinimg.com/736x/3f/1b/ad/3f1bad0a7523da1879db18c46e0e6524.jpg",
    "https://i.pinimg.com/736x/68/f8/43/68f843a9d309a01055bdd25538dae8f2.jpg",
  ];
  return (
    <div className="flex flex-col justify-center items-center p-4">
      {/* Logo + Title */}
      <div className="flex flex-col justify-center items-center p-6 gap-3 text-center">
        <img
          src={wooshdotes}
          width={100}
          height={100}
          className="rounded-full"
        />
        <p
          style={{
            fontFamily: "Roboto",
            fontWeight: "initial",
            fontSize: "18px",
            color: "#2f3744",
            lineHeight: "28px",
          }}
        >
          Wooshdotes
        </p>
        <p
          style={{
            fontFamily: "Roboto",
            fontWeight: "initial",
            fontSize: "12px",
            color: "#2f3744",
            lineHeight: "18px",
          }}
        >
          One dot, endless stories
        </p>
      </div>

      {/* Info Section */}
      <div className="border-black flex flex-col sm:flex-row justify-center items-center gap-3 border-2 w-full sm:w-[80%] lg:w-[40%] rounded-lg p-3">
        <img
          src={wooshpurple}
          className="rounded-md w-[150px] h-[150px] sm:w-[180px] sm:h-[180px] object-cover"
          alt=""
        />
        <p className="text-sm sm:text-base" style={{ fontFamily: "Roboot" }}>
          At wooshdotes, we believe programming is more than code—it’s the art
          of connecting ideas, building bridges between imagination and
          technology, and leaving small dots of progress that together form
          something greater than ourselves.”
        </p>
      </div>

      {/* Images Gallery */}
      <div className="flex flex-col justify-center lg:flex-row items-center sm:grid-cols-3 gap-3 pt-3 w-full max-w-4xl">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            className="rounded-lg w-[188px] h-[190px] sm:h-[192px] "
          />
        ))}
      </div>
    </div>
  );
}

export default App;
