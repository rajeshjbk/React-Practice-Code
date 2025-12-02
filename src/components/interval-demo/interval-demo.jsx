import { useState } from "react";

export function IntervalDemo() {
  var [msg, setMsg] = useState("");

  function ServerResponse() {
    setMsg((msg += " Reply from 127.0.0.1"));
  }

  function PingClick() {
    setInterval(ServerResponse, 1000);
  }

  return (
    <div className="container-fluid">
      <button onClick={PingClick} className="btn btn-primary mt-2">
        Ping
      </button>
      <p className="fs-4 ">{msg}</p>
    </div>
  );
}
