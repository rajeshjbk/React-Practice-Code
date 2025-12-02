export function ButtonDemo() {
  function handleDoubleClick() {
    window.open("apple.png ", "IPhone", "width=300 height=400");
  }

  function handleContext() {
    alert("Right Click no allowed in this page.");

    document.oncontextmenu = function () {
      return false;
    };
  }
  return (
    <div className="container-fluid" onContextMenu={handleContext}>
      <img
        onDoubleClick={handleDoubleClick}
        src="apple.png"
        alt=""
        width="100"
        height="120"
      />
      <p>Double click to view large</p>
    </div>
  );
}
