import { useForm } from "react-hook-form";

export function HookFormDemo() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const submit = (values) => {
    console.log(values);
  };

  return (
    <div className="container-fluid">
      <form onSubmit={handleSubmit(submit)}>
        <h3>Register</h3>
        <dl>
          <dt>User Name</dt>
          <dd>
            <input
              {...register("Name", { required: true, minLength: 4 })}
              type="text"
              name="Name"
            />
          </dd>
          <dd className="text-danger">
            {errors.Name?.type === "required" ? (
              <span>Name Required</span>
            ) : <span></span> && errors.Name?.type === "minLength" ? (
              <span>Name too short..</span>
            ) : (
              <span></span>
            )}
          </dd>
          <dt>Age</dt>
          <dd>
            <input
              {...register("Age", { required: true, min: 15, max: 30 })}
              type="text"
              name="Age"
            />
          </dd>
        </dl>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
