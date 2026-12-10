
import React, { useState, useMemo } from "react";

function App() {
  const employees = [
    { id: 1, name: "Arun", department: "IT", salary: 30000 },
    { id: 2, name: "Bala", department: "HR", salary: 25000 },
    { id: 3, name: "Kumar", department: "Finance", salary: 40000 },
    { id: 4, name: "Priya", department: "IT", salary: 35000 },
    { id: 5, name: "Divya", department: "HR", salary: 28000 },
    { id: 6, name: "Ravi", department: "Finance", salary: 45000 },
    { id: 7, name: "Sneha", department: "IT", salary: 50000 },
    { id: 8, name: "Vijay", department: "Sales", salary: 22000 },
    { id: 9, name: "Meena", department: "Sales", salary: 32000 },
    { id: 10, name: "Suresh", department: "Finance", salary: 38000 },
  ];

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [sort, setSort] = useState("default");
  const [dark, setDark] = useState(false);

  // Search and filter employees
  const filteredEmployees = useMemo(() => {
    console.log("Filtering employees");

    return employees.filter((employee) => {
      const matchName = employee.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchDepartment =
        department === "All" ||
        employee.department === department;

      return matchName && matchDepartment;
    });
  }, [search, department]);

  // Sort employees by salary
  const sortedEmployees = useMemo(() => {
    console.log("Sorting employees");

    const result = [...filteredEmployees];

    if (sort === "low") {
      result.sort((a, b) => a.salary - b.salary);
    } else if (sort === "high") {
      result.sort((a, b) => b.salary - a.salary);
    }

    return result;
  }, [filteredEmployees, sort]);

  // Calculate total salary
  const totalSalary = useMemo(() => {
    console.log("Calculating total salary");

    return sortedEmployees.reduce(
      (total, employee) => total + employee.salary,
      0
    );
  }, [sortedEmployees]);

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "20px",
        backgroundColor: dark ? "#222" : "#f5f5f5",
        color: dark ? "white" : "black",
      }}
    >
      <h1>Employee Management</h1>

      <button onClick={() => setDark(!dark)}>
        {dark ? "Light Theme" : "Dark Theme"}
      </button>

      <br />
      <br />

      <input
        type="text"
        placeholder="Search employee..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      >
        <option value="All">All Departments</option>
        <option value="IT">IT</option>
        <option value="HR">HR</option>
        <option value="Finance">Finance</option>
        <option value="Sales">Sales</option>
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="default">Default Salary</option>
        <option value="low">Salary: Low to High</option>
        <option value="high">Salary: High to Low</option>
      </select>

      <h3>Total Employees: {sortedEmployees.length}</h3>

      <h3>
        Total Salary: ₹{totalSalary.toLocaleString("en-IN")}
      </h3>

      {sortedEmployees.length === 0 ? (
        <h2>No employees found</h2>
      ) : (
        <div>
          {sortedEmployees.map((employee) => (
            <div
              key={employee.id}
              style={{
                border: "1px solid gray",
                padding: "15px",
                margin: "10px 0",
                borderRadius: "8px",
              }}
            >
              <h3>{employee.name}</h3>
              <p>Department: {employee.department}</p>
              <p>
                Salary: ₹{employee.salary.toLocaleString("en-IN")}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
