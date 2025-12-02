import { Formik, Form, Field, ErrorMessage } from "formik";
import * as yup from "yup";

export function FormikComp() {
  return (
    <div className="container-fluid">
      <h2>Register User</h2>
      <Formik
        initialValues={{ UserName: "", Age: 0, Mobile: "" }}
        validationSchema={yup.object({
          UserName: yup.string().required("Name Required"),
          Age: yup.number().required("Age Required"),
          Mobile: yup.string().required("Mobile Number is Required"),
        })}
        onSubmit={(values) => {
          console.log(values);
        }}
      >
        <Form>
          <dl>
            <dt>User Name</dt>
            <dd>
              <Field name="UserName" type="text" />
            </dd>
            <dd className="text-danger">
              <ErrorMessage name="UserName" />
            </dd>

            <dt>Age</dt>
            <dd>
              <Field name="Age" type="text" />
            </dd>
            <dd className="text-danger">
              <ErrorMessage name="Age" />
            </dd>

            <dt>Mobile</dt>
            <dd>
              <Field name="Mobile" type="text" />
            </dd>
            <dd className="text-danger">
              <ErrorMessage name="Mobile" />
            </dd>
          </dl>
          <button type="submit">Submit</button>
        </Form>
      </Formik>
    </div>
  );
}
