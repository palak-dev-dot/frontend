import React, { useEffect, useState } from "react";
import axios from "axios";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { Link, useNavigate } from "react-router-dom";
import {
  Box,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableCell,
  TableRow,
} from "@mui/material";

const ListTable = ({ setSingleEmp }) => {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();
  // Fetch employees
  useEffect(() => {
    const fetchEmp = async () => {
      try {
        const response = await axios.get("http://localhost:8080/api/allemp");
        // ensure employees is always an array
        const empArray = Array.isArray(response.data)
          ? response.data
          : response.data.data || [];
        setEmployees(empArray);
        console.log(empArray);
      } catch (error) {
        console.error("Error fetching employees:", error);
        setEmployees([]);
      }
    };
    fetchEmp();
  }, []);

  //delete handler
  const deleteHandler = async (emp) => {
    try {
      await axios.delete(`http://localhost:8080/api/delete/${emp.empid}`);
      const response = await axios.get("http://localhost:8080/api/allemp");
      const empArray = Array.isArray(response.data)
        ? response.data
        : response.data.data || [];
      setEmployees(empArray);
    } catch (error) {
      console.error("Error deleting employee:", error);
    }
  };
  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow style={{ background: "rgb(29,69,107)" }}>
            <TableCell style={{ color: "white" }}>Name</TableCell>
            <TableCell style={{ color: "white" }}>Email</TableCell>
            <TableCell style={{ color: "white" }}>Designation</TableCell>
            <TableCell style={{ color: "white" }}>EmpId</TableCell>
            <TableCell style={{ color: "white" }}>Update</TableCell>
            <TableCell style={{ color: "white" }}>Delete</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {employees.map((emp) => (
            <TableRow key={emp.empid}>
              <TableCell>{emp.name}</TableCell>
              <TableCell>{emp.email}</TableCell>
              <TableCell>{emp.designation}</TableCell>
              <TableCell>{emp.empid}</TableCell>

              <TableCell>
                <Link to={`/update/${emp.empid}`}>
                  <EditIcon onClick={() => setSingleEmp(emp)} />
                </Link>
              </TableCell>

              <TableCell>
                <DeleteIcon
                  onClick={() => {
                    deleteHandler(emp);
                  }}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ListTable;
