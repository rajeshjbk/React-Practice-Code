import { useState } from "react";
import { useFormik } from "formik";

export function FormEvent1() {
  const [user, setUser] = useState({
    UserName: "",
    Age: 0,
    City: "",
    Gender: "",
  });

  const formik = useFormik({
    initialValues: {
      UserName: "",
      Age: 0,
      City: "",
      Gender: "",
    },
    onSubmit: (user) => {
      console.log(user);
    },
  });

  return (
    <div className="container-fluid">
      <form onSubmit={formik.handleSubmit}>
        <h3>Register</h3>
        <dl>
          <dt>User Name</dt>
          <dd>
            <input type="text" name="UserName" onChange={formik.handleChange} />
          </dd>
          <dt>Age</dt>
          <dd>
            <input type="number" name="Age" onChange={formik.handleChange} />
          </dd>
          <dt>City</dt>
          <dd>
            <select name="City" onChange={formik.handleChange}>
              <option>Select City</option>
              <option>Delhi</option>
              <option>Hyd</option>
            </select>
          </dd>
          <dt>Gender</dt>
          <dd>
            <input
              onChange={formik.handleChange}
              type="radio"
              name="Gender"
              value="Male"
            />
            <label>Male</label>
            <input
              onChange={formik.handleChange}
              type="radio"
              name="Gender"
              value="Female"
            />
            <label>Female</label>
          </dd>
        </dl>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
