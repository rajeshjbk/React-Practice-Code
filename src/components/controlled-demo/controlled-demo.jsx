import { Grid } from "../../custom-components/grid";

export function ControlledDemo() {
  return (
    <div className="container-fluid">
      <h2>Products</h2>
      <Grid
        fields={["Name", "Price", "Stock"]}
        data={[
          { Name: "TV", Price: 24000.44, Stock: "Available" },
          { Name: "Mobile", Price: 40000.44, Stock: "Out of Stock" },
        ]}
      />
      <h2>Employess</h2>
      <Grid
        fields={["First Name", "Designation"]}
        data={[{ FirstName: "John", Designation: "Manager" }]}
      />
    </div>
  );
}
