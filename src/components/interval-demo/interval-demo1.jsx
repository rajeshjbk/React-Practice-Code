import { useRef, useState } from "react";

export function IntervalDemo1() {
  const [toggleButton, setToggleButton] = useState("d-block");
  const [toggleProgress, setToggleProgress] = useState("d-none");
  const [toggleImage, setToggleImage] = useState("d-none");
  const [progrssValue, setProgressValue] = useState(1);
  const count = useRef(1);
  let thread = useRef(null);

  function StartProgress() {
    count.current = count.current + 1;
    setProgressValue(count.current);
    if (count.current == 100) {
      setToggleProgress("d-none");
      setToggleImage("d-block");
    }
  }
  function handleLoadClick() {
    setToggleButton("d-none");
    setToggleProgress("d-block");
    thread.current = setInterval(StartProgress, 200);
  }

  function handlePauseClick() {
    clearInterval(thread.current);
  }

  function handlePlayClick() {
    thread.current = setInterval(StartProgress, 100);
  }
  return (
    <div className="container-fluid">
      <div
        className="d-flex justify-content-center align-items-center "
        style={{ height: "700px" }}
      >
        <div className="text-center">
          <div className={toggleButton}>
            <button onClick={handleLoadClick} className="btn btn-primary">
              Load Image
            </button>
          </div>
          <div className={toggleProgress}>
            <progress
              min="1"
              max="100"
              value={progrssValue}
              style={{ width: "400px" }}
            ></progress>
            <div>{progrssValue} % Completed</div>
            <div className="mt-2">
              <button
                onClick={handlePauseClick}
                className="btn btn-warning bi bi-pause"
              ></button>
              <button
                onClick={handlePlayClick}
                className="btn btn-success ms-1 bi bi-play"
              ></button>
            </div>
          </div>
          <div className={toggleImage}>
            <img src="apple.png" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}
