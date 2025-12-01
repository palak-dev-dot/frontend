import React from "react";
import { Box } from "@mui/material";
import ListTable from "./ListTable";
import { AddEmp } from "./AddEmp";
import AddButton from "./AddButton";
import UpdateEmp from "./UpdateEmp";

const List = ({ setSingleEmp }) => {
  return (
    <Box
      style={{
        marginTop: "6%",
        marginLeft: "5%",
        marginRight: "5%",
        width: "90%",
      }}
    >
      <AddButton />
      <ListTable setSingleEmp={setSingleEmp} />
    </Box>
  );
};

export default List;
