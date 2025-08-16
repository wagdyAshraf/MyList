import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import DoneIcon from "@mui/icons-material/Done";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { useContext, useState } from "react";
import { todoContext } from "../Context/todoContext";
import { ToastContext } from "../Context/ToastContext";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";

function Todo({ todo }) {
  let { todos, setTodos } = useContext(todoContext);
  let [update, setUpdate] = useState({ title: "", desc: "" });
  let [showAlertEdit, setShowAlertEdit] = useState(false);
  let { showToast } = useContext(ToastContext);

  function handleCheck(Id) {
    let updated = todos.map((e) => {
      if (e.id === Id) {
        e.isCorrect = !e.isCorrect;
      }
      return e;
    });
    setTodos(updated);
    localStorage.setItem("Tasks", JSON.stringify(updated));
  }

  function editCheck() {
    setUpdate({ ...update, title: todo.title, desc: todo.details });

    setShowAlertEdit(true);
  }

  function closeAlertEdit() {
    setShowAlertEdit(false);
  }

  function editConfirm() {
    const updated = todos.map((e) => {
      if (e.id === todo.id) {
        return {
          ...e,
          title: update.title,
          details: update.desc,
        };
      }
      return e;
    });
    setTodos(updated);
    localStorage.setItem("Tasks", JSON.stringify(updated));
    showToast("Modified Successfully ", "warning");

    setShowAlertEdit(false);
  }

  function deleteCheck() {
    setShowAlert(true);
  }
  // DAI
  let [showAlert, setShowAlert] = useState(false);

  function deleteConfirm() {
    const updated = todos.filter((e) => e.id !== todo.id);
    setTodos(updated);
    localStorage.setItem("Tasks", JSON.stringify(updated));
    showToast("Deleted Successfully ", "error");

    setShowAlert(false);
  }

  function closeAlertDelete() {
    setShowAlert(false);
  }

  return (
    <>
      {/* start delete */}

      <Dialog
        open={showAlert}
        onClose={closeAlertDelete}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"Are you sure you want to delete the task?"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description" color="error">
            You cannot undo the process after completing it.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={closeAlertDelete}
            sx={{ textTransform: "capitalize" }}
          >
            Close
          </Button>
          <Button
            autoFocus
            onClick={deleteConfirm}
            color="error"
            sx={{ textTransform: "capitalize" }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      {/* end  delete */}
      {/* start   editi */}
      <Dialog
        open={showAlertEdit}
        onClose={closeAlertEdit}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"Are you sure you want to Edit the task?"}
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="title"
            name="title"
            label="Task Title"
            fullWidth
            variant="standard"
            value={update.title}
            onChange={(e) => {
              setUpdate({ ...update, title: e.target.value });
            }}
          />
          <TextField
            sx={{ marginTop: "25px" }}
            autoFocus
            required
            margin="dense"
            id="description"
            name="description"
            label="description"
            fullWidth
            variant="standard"
            value={update.desc}
            onChange={(e) => {
              setUpdate({ ...update, desc: e.target.value });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={closeAlertEdit} sx={{ textTransform: "capitalize" }}>
            Close
          </Button>
          <Button
            autoFocus
            sx={{ textTransform: "capitalize" }}
            onClick={editConfirm}
            color="warning"
          >
            Edit
          </Button>
        </DialogActions>
      </Dialog>
      {/* end  edit */}
      <Card
        className="eCard box"
        sx={{
          minWidth: 275,
          bgcolor: "#37474f",
          marginTop: 2,
        }}
      >
        <CardContent>
          <Grid container spacing={2} sx={{ alignItems: "center" }}>
            <Grid size={8}>
              <Typography
                variant="h5"
                color="error"
                sx={{
                  textAlign: "left",
                  textDecoration: todo.isCorrect ? "line-through" : "",
                }}
              >
                {todo.title}
              </Typography>
              <Typography
                variant="h6"
                sx={{ textAlign: "left", color: "white", fontSize: "1rem" }}
              >
                {todo.details}
              </Typography>
            </Grid>
            <Grid
              size={4}
              sx={{
                display: "flex",
                justifyContent: "space-around",
              }}
            >
              <IconButton
                id="ice"
                aria-label="done"
                size="small"
                sx={{
                  color: todo.isCorrect ? "white" : "#2e7d32",
                  bgcolor: todo.isCorrect ? "#2e7d32" : "transparent",
                  textDecoration: todo.isCorrect ? "line-through" : "",
                  border: "2px solid #2e7d32",
                }}
                onClick={() => {
                  handleCheck(todo.id);
                }}
              >
                <DoneIcon />
              </IconButton>

              <IconButton
                id="ice"
                aria-label="delete"
                size="small"
                sx={{ color: "#ed6c02", border: "2px solid #ed6c02" }}
                onClick={editCheck}
              >
                <EditIcon />
              </IconButton>

              <IconButton
                id="ice"
                aria-label="delete"
                size="small"
                sx={{ color: "#DC3545", border: "2px solid #DC3545" }}
                onClick={deleteCheck}
              >
                <DeleteIcon />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}

export default Todo;
