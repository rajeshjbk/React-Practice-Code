import axios from "axios";
import { useState } from "react";

export function KeyDemo() {
  const [error, setError] = useState("");
  const [validClass, setValidClass] = useState("");
  const [toggle, setToggle] = useState("d-none");
  const [styleObj, setStyleObj] = useState({ width: "" });
  const [progressColor, setProgressColor] = useState("");
  const [msg, setMsg] = useState("");
  function VerifyUserId(e) {
    axios.get("users.json").then((response) => {
      var user = response.data.find((item) => item.UserId === e.target.value);
      if (user) {
        if (user.UserId === e.target.value) {
          setError("User Id Taken - Try Another");
          setValidClass("text-danger");
        }
      } else {
        setError("User Id Available");
        setValidClass("text-success");
      }
    });
  }

  function handleCaps(e) {
    if (e.which >= 65 && e.which <= 90) {
      setToggle("d-block");
    } else {
      setToggle("d-none");
    }
  }

  function handlePassword(e) {
    if (e.target.value.match(/(?=.*[A-Z])\w{4,15}/)) {
      setStyleObj({ width: "100%" });
      setProgressColor("bg-success");
      setMsg("Strong");
    } else {
      if (e.target.value.length < 4) {
        setStyleObj({ width: "20%" });
        setProgressColor("bg-danger");
        setMsg("Poor");
      } else {
        setStyleObj({ width: "70%" });
        setProgressColor("bg-warning");
        setMsg("Weak");
      }
    }
  }
  return (
    <div className="container-fluid">
      <h3>Register User</h3>
      <dl className="w-25">
        <dt>User Id</dt>
        <dd>
          <input type="text" onKeyUp={VerifyUserId} className="form-control" />
        </dd>
        <dd className={validClass}>{error}</dd>
        <dt>Password</dt>
        <dd>
          <input
            onKeyUp={handlePassword}
            onKeyPress={handleCaps}
            type="password"
            className="form-control"
          />
        </dd>
        <dd>
          <div className="progress">
            <div
              style={styleObj}
              className={`progress-bar progress-bar-animated progress-bar-striped ${progressColor}`}
            >
              {msg}
            </div>
          </div>
        </dd>
        <dd className={toggle}>
          <span className="bi bi-exclamation-triangle-fill text-warning">
            Warning : CAPS is ON
          </span>
        </dd>
      </dl>
    </div>
  );
}
