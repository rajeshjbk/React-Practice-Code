import { useState } from "react";

export function TouchEvent() {
  const [msg, setMsg] = useState("");

  const [styleObj, setStyleObj] = useState({ position: "", top: "", left: "" });
  function GetDetails(data, e) {
    setMsg(data);
    console.log(e.touches[0].clientX);
  }

  function handleTouchMove(e) {
    setStyleObj({
      position: "fixed",
      top: e.touches[0].clientY + "px",
      left: e.touches[0].clientX + "px",
    });
  }
  return (
    <div className="container-fluid">
      <aside
        style={styleObj}
        onTouchMove={handleTouchMove}
        className="border border-4 border-primary p-2 w-25"
      >
        <figure>
          <img src="apple.png" width="100" height="100" alt="" />
          <figcaption>Ads</figcaption>
        </figure>
      </aside>
      <div className="mt-4">
        <img
          src="Java.png"
          onTouchStart={(e) =>
            GetDetails("Java - New Batch Starts 29-Aug-2025", e)
          }
          width="200"
          height="200"
          alt=""
        />
        <img
          src="python.png"
          onTouchStart={(e) =>
            GetDetails("Python - New Batch Starts 31-Aug-2025", e)
          }
          width="200"
          height="200"
          alt=""
        />
        <h2>{msg}</h2>
      </div>
    </div>
  );
}
