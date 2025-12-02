import { useFormik } from "formik";
import * as yup from "yup";

export function FormEvent4() {
  const formik = useFormik({
    initialValues: {
      UserName: "",
      Age: 0,
      City: "",
      Mobile: "",
    },
    validationSchema: yup.object({
      UserName: yup
        .string()
        .required("User Name Required")
        .min(4, "Name too short"),
      Age: yup
        .number()
        .required("Age Required")
        .min(15, "Age min 15")
        .max(30, "Age max 30"),
      Mobile: yup
        .string()
        .required("Mobile Required")
        .matches(/\+91\d{10}/, "Invalid Mobile"),
    }),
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
            <input
              type="text"
              name="UserName"
              {...formik.getFieldProps("UserName")}
            />
          </dd>
          <dd className="text-danger">{formik.errors.UserName}</dd>
          <dt>Age</dt>
          <dd>
            <input type="text" name="Age" {...formik.getFieldProps("Age")} />
          </dd>
          <dd className="text-danger">{formik.errors.Age}</dd>

          <dt>City</dt>
          <dd>
            <select name="City" {...formik.getFieldProps("City")}>
              <option value="-1">Select City</option>
              <option value="Delhi">Delhi</option>
              <option value="Hyd">Hyd</option>
            </select>
          </dd>
          <dd className="text-danger">{formik.errors.City}</dd>

          <dt>Mobile</dt>
          <dd>
            <input
              type="text"
              name="Mobile"
              {...formik.getFieldProps("Mobile")}
            />
          </dd>
          <dd className="text-danger">{formik.errors.Mobile}</dd>
        </dl>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
