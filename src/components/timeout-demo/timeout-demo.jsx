import { useRef, useState } from "react";

export function TimeoutDemo() {
  const [msg, setMsg] = useState("");
  let thread2 = useRef(null);

  function Msg1() {
    setMsg("Hello !");
  }
  function Msg2() {
    setMsg("How are you?");
  }
  function Msg3() {
    setMsg("Welcome to React");
  }

  function handleClick() {
    setTimeout(Msg1, 3000);
    thread2.current = setTimeout(Msg2, 6000);
    setTimeout(Msg3, 10000);
  }

  function handleCancelClick() {
    clearTimeout(thread2.current);
  }

  return (
    <div className="container-fluid">
      <button onClick={handleClick} className="btn btn-primary mt-2">
        Display Messages
      </button>
      <button onClick={handleCancelClick} className="btn btn-danger mt-2 ms-1">
        Cancel Message 2
      </button>
      <p className="fs-4 text-center">{msg}</p>
    </div>
  );
}
