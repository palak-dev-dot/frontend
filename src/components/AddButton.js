import React from "react";
import { Box, Button } from "@mui/material";
import { Link } from "react-router-dom";

const AddButton = () => {
  return (
    <Box>
      <Link to="/addemp">
        <Button
          style={{ padding: "6px", color: "black", marginBottom: "10px" }}
        >
          Add New Employee
        </Button>
      </Link>
    </Box>
  );
};

export default AddButton;
