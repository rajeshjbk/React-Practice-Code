import React from "react";

export class VerticalNavbar extends React.Component {
  constructor() {
    super();
  }

  render() {
    return (
      <div className="container-fluid">
        <nav
          style={{ width: "150px" }}
          className="border border-2 border-dark p-4"
        >
          <div className="h4">{this.props.title}</div>
          <ul className="list-unstyled">
            {this.props.items.map((item) => (
              <li className="bg-dark text-white p-2 my-3 rounded" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    );
  }
}
