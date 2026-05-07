import { useState } from "react";

const App = () => {
  const [message, setMessage] = useState("");
  const [messageColor, setMeesageColor] = useState("black");
  const [color1, setColor1] = useState("black");
  const [color2, setColor2] = useState("black");

  const onClickEnter = () => {
    setMessage("안녕하세요");
    setColor1("red");
  };
  const onClickLeave = () => {
    setMessage("안녕히 가세요");
    setColor2("green");
  };
  const onClickColor1 = () => setColor1("red");
  const onClickColor2 = () => setColor2("green");
  return (
    <>
      <button onClick={onClickEnter}>입장</button>
      <button onClick={onClickLeave}>퇴장</button>
      <h1 style={{ color: "red" } || { color: "green" }}>{message}</h1>
      <button
        onClick={onClickColor1}
        style={{ backgroundColor: color1, color: "white" }}
      >
        빨간색
      </button>
      <button
        onClick={onClickColor2}
        style={{ backgroundColor: color2, color: "white" }}
      >
        초록색
      </button>
    </>
  );
};

export default App;

// useState 문법은 하나가 들어가도 나올때는 2개가 나온다. 하나가 들어가서 분리가 되는데 무조건 첫번째로 갑니다.
//  useState로 첫번째 값을 변경시킬 수 있는 놈은 그 옆에 놈이다. <message를 변경시킬 수 있는 방법은 setmessage>
