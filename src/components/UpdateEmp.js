import React, { useState } from "react";
import { Box, TextField, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const UpdateEmp = ({ singleEmp }) => {
  console.log(singleEmp);
  const navigate = useNavigate();

  const dummy = {
    name: singleEmp.name,
    email: singleEmp.email,
    designation: singleEmp.designation,
    empid: singleEmp.empid,
  };

  const [emp, setEmp] = useState(dummy);

  const inputHandler = (e) => {
    setEmp({ ...emp, [e.target.name]: e.target.value });
  };

  const submitHandler = async () => {
    console.log(emp);
    await axios.patch(
      `http://localhost:8080/api/update/${singleEmp.empid}`,
      emp
    );
    navigate("/");
  };

  return (
    <Box
      style={{
        marginTop: "8%",
        marginLeft: "25%",
        marginRight: "25%",
        width: "50%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <TextField
        label="Name"
        variant="outlined"
        name="name"
        style={{ margin: "10px" }}
        value={emp.name}
        onChange={inputHandler}
      />

      <TextField
        label="Email"
        variant="outlined"
        name="email"
        style={{ margin: "10px" }}
        value={emp.email}
        onChange={inputHandler}
      />

      <TextField
        label="Designation"
        variant="outlined"
        name="designation"
        style={{ margin: "10px" }}
        value={emp.designation}
        onChange={inputHandler}
      />

      <TextField
        label="Emp id"
        variant="outlined"
        name="empid"
        style={{ margin: "10px" }}
        value={emp.empid}
        onChange={inputHandler}
      />

      <Button
        style={{ margin: "10px", background: "rgb(29,69,107)", color: "white" }}
        onClick={submitHandler}
      >
        Submit
      </Button>
    </Box>
  );
};

export default UpdateEmp;
