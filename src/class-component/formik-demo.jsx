import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as yup from "yup";

export class RegisterUser1 extends React.Component {
  constructor() {
    super();
  }

  render() {
    return (
      <div className="container-fluid">
        <Formik
          initialValues={{ UserName: "", Mobile: "" }}
          validationSchema={yup.object({
            UserName: yup
              .string()
              .min(4, "Name too short")
              .required("Name Required.."),
          })}
          onSubmit={(values) => {
            console.log(values);
          }}
        >
          <Form>
            <h3>Register User</h3>
            <dl>
              <dt>User Name</dt>
              <dd>
                <Field name="UserName"></Field>
              </dd>
              <dd className="text-danger">
                <ErrorMessage name="UserName"></ErrorMessage>
              </dd>
              <dt>Mobile</dt>
              <dd>
                <Field name="Mobile" type="text" />
              </dd>
            </dl>
            <button type="Submit">Submit</button>
          </Form>
        </Formik>
      </div>
    );
  }
}
