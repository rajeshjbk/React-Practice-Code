import axios from "axios";
import { useFormik } from "formik";

export function AddCategory() {
  const formik = useFormik({
    initialValues: {
      CategoryId: 0,
      CategoryName: "",
    },

    onSubmit: (category) => {
      axios.post("http://127.0.0.1:4000/add-category", category).then(() => {
        alert("Category Added");
      });
    },
  });

  return (
    <div className="container-fluid">
      <form onSubmit={formik.handleSubmit}>
        <h3>Add Category</h3>
        <dl>
          <dt>CategoryId</dt>
          <dd>
            <input
              type="number"
              onChange={formik.handleChange}
              name="CategoryId"
            />
          </dd>

          <dt>Category Name</dt>
          <dd>
            <input
              type="text"
              onChange={formik.handleChange}
              name="CategoryName"
            />
          </dd>
        </dl>
        <button className="btn btn-primary">Add Category</button>
      </form>
    </div>
  );
}
