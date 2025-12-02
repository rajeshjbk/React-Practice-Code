import React from "react";
import {VerticalNavbar } from "./vertical-navbar";
export class RegisterUser extends React.Component {
  constructor() {
    super();
    this.state = {
      msg: "",
    };
    this.handleInsertClick = this.handleInsertClick.bind(this);
  }
  handleInsertClick(e) {
    console.log(`${e.target.id}\n${e.target.value}\n${e.clientX}`);
    this.setState({ msg: "Record Inserted" });
  }
  handleDeleteClick() {
    this.setState({ msg: "Record Deleted Successfully.." });
  }

  handleUpdateClick() {
    this.setState({ msg: "Record Updated Successfully.." });
  }
  render() {
    return (
      <div className="container-fluid">
        <VerticalNavbar
          title="Shopper"
          items={["Home", "Shop", "Pages", "Blog"]}
        ></VerticalNavbar>
        <button onClick={this.handleInsertClick}>Insert</button>
        <button onClick={this.handleDeleteClick.bind(this)}>Delete</button>
        <button onClick={() => this.handleUpdateClick()}>Update</button>
        <p>{this.state.msg}</p>
      </div>
    );
  }
}
