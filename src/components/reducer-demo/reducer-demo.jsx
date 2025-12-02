import { useReducer } from "react";

let initialState = { wishList: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "addToWishList":
      return { wishList: state.wishList + 1 };
    case "removeFromWishList":
      return { wishList: state.wishList - 1 };
    default:
  }
}

export function ReducerDemo() {
  const [state, dispatch] = useReducer(reducer, initialState);

  function handleWishListClick() {
    dispatch({ type: "addToWishList" });
  }

  function handleRemoveWishList() {
    dispatch({ type: "removeFromWishList" });
  }
  return (
    <div className="container-fluid">
      <h3>Shopping</h3>
      <button
        className=" btn btn-warning bi bi-heart"
        style={{ position: "fixed", top: "50px", right: "50px" }}
      >
        <span className="badge bg-danger position-absolute rounded rounded-circle">
          {state.wishList}
        </span>
      </button>
      <div className="card" style={{ width: "240px" }}>
        <img src="apple.png" className="card-img-top" height="240" alt="" />
        <div className="card-header">
          <div>iPhone 16 (Pink) 128 GB</div>
        </div>
        <div className="card-footer">
          <button
            onClick={handleWishListClick}
            className="btn btn-success bi bi-heart"
          ></button>
          <button className="btn btn-warning bi bi-cart4 ms-2"></button>
          <button
            onClick={handleRemoveWishList}
            className="btn btn-danger bi bi-trash ms-2"
          >
            WishList
          </button>
        </div>
      </div>
    </div>
  );
}
