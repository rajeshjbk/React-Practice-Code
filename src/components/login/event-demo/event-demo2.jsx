import { useState } from "react";
import "./event-demo2.css";
export function EventDemo1() {
  const [styleObj, setStyleObj] = useState({
    animationName: "Rotate",
    animationDuration: "5s",
    animationIterationCount: "infinite",
    animationTimingFunction: "linear",
  });


  function handleMouseOver() {
    setStyleObj({
      animationName: "Rotate",
      animationDuration: "1s",
      animationIterationCount: "infinite",
      animationTimingFunction: "linear",
    });
  }

  function handleMouseOut() {
    setStyleObj({
      animationName: "Rotate",
      animationDuration: "5s",
      animationIterationCount: "infinite",
      animationTimingFunction: "linear",
    });
    }
    
    function handleMouseDown() {
        setStyleObj({
          animationName: "Zoom",
          animationDuration: "5s",
          
          animationTimingFunction: "linear",
        });
    }
  return (
    <div className="container-fluid">
      <div
        className="d-flex bg-dark justify-content-center align-items-center"
        style={{ height: "100vh" }}
      >
        <img
          onMouseOut={handleMouseOut}
          onMouseOver={handleMouseOver}
          onMouseDown={handleMouseDown}
          style={styleObj}
          src="logo192.png"
          alt=""
        />
      </div>
    </div>
  );
}
