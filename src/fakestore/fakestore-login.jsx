import { useFormik } from "formik";
import { useCookies } from "react-cookie";
import { Link, useNavigate } from "react-router-dom";

export function FakestoreLogin() {
  const [cookies, setCookie, removeCookie] = useCookies(["userid"]);
  let navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      UserId: "",
      Password: "",
    },
    onSubmit: (user) => {
      if (user.Password === "admin") {
        setCookie("userid", user.UserId, { expires: new Date("2025-10-25") });
        navigate("/");
      } else {
        navigate("/error");
      }
    },
  });
  return (
    <div>
      <form className="w-25" onSubmit={formik.handleSubmit}>
        <h3>UserLogin</h3>
        <dl>
          <dt>User ID</dt>
          <dd>
            <input
              name="UserId"
              type="text"
              onChange={formik.handleChange}
              className="form-control"
            />
          </dd>

          <dt>Password</dt>
          <dd>
            <input
              name="Password"
              type="password"
              onChange={formik.handleChange}
              className="form-control"
            />
          </dd>
        </dl>
        <button className="btn btn-warning w-100" type="submit">
          Login
        </button>
      </form>
      <div>
        <Link to="/">Home</Link>
      </div>
    </div>
  );
}
