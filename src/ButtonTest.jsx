import Button from "@mui/material/Button";
import DeleteIcon from "@mui/icons-material/Delete";
import SendIcon from "@mui/icons-material/Send";

export default function ButtonTest() {
  return (
    <>
      <Button variant="contained" color="error" startIcon={<DeleteIcon />}>Delete</Button>
      <Button variant="contained" color="success" endIcon={<SendIcon />}>Submit</Button>
      <Button variant="outlined" disabled>Disabled</Button>
    </>
  );
}