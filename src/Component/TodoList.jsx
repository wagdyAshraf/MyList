import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { useContext, useEffect, useState, useMemo } from "react";
import Todo from "./Todo";
import { v4 as uuidv4 } from "uuid";
import { todoContext } from "../Context/todoContext";
import { ToastContext } from "../Context/ToastContext";
// DIA

export default function TodoList() {
  const [alignment, setAlignment] = useState("all");
  let { todos, setTodos } = useContext(todoContext);
  let { showToast } = useContext(ToastContext);

  let [inp, setInp] = useState("");

  const handleAlignment = (event, newAlignment) => {
    setAlignment(newAlignment);
  };

  if (localStorage.getItem("Tasks") == null) {
    localStorage.setItem("Tasks", JSON.stringify(todos));
  }

  // filteration complete
  let completed = useMemo(() => {
    return todos.filter((t) => {
      return t.isCorrect;
    });
  }, [todos]);

  let Notcompleted = useMemo(() => {
    return todos.filter((t) => {
      return !t.isCorrect;
    });
  }, [todos]);

  let render = todos;

  if (alignment === "achieved") {
    render = completed;
  } else if (alignment === "notAchieved") {
    render = Notcompleted;
  } else {
    render = todos;
  }

  let todo = render.map((e) => {
    return <Todo key={e.id} todo={e} />;
  });

  useEffect(() => {
    const newData = JSON.parse(localStorage.getItem("Tasks"));
    setTodos(newData);
  }, []);

  function addTask() {
    let newToDo = {
      id: uuidv4(),
      title: inp,
      details: "",
      isCorrect: false,
    };

    let nTodos = [...todos, newToDo];
    setTodos(nTodos);
    localStorage.setItem("Tasks", JSON.stringify(nTodos));
    showToast(" Added Successfully ", "success");
    setInp("");
  }

  return (
    <>
      <Container
        sx={{ bgcolor: "white", margin: "50px 0" }}
        maxWidth="sm"
        className="rounded"
      >
        <Card sx={{ minWidth: 275, boxShadow: "none" }}>
          <CardContent>
            <Typography className="mainTxt" gutterBottom variant="h2">
              M<span className="text-danger fst-italic">y</span>Tasks
              <Divider />
              <Divider />
            </Typography>
            {/* start toggle buttons */}

            <ToggleButtonGroup
              value={alignment}
              exclusive
              onChange={handleAlignment}
              aria-label="text alignment"
              sx={{ textTransform: "capitalize" }}
              color="error"
            >
              <ToggleButton
                sx={{ textTransform: "capitalize", padding: "0 20px" }}
                value="all"
              >
                All
              </ToggleButton>
              <ToggleButton
                sx={{ textTransform: "capitalize" }}
                value="achieved"
              >
                Achieved
              </ToggleButton>
              <ToggleButton
                sx={{ textTransform: "capitalize" }}
                value="notAchieved"
              >
                Not achieved
              </ToggleButton>
            </ToggleButtonGroup>
            {/*end  toggle buttons */}

            {/*start  Todo */}
            {todo}
            {/*end Todo */}

            {/*start Input */}

            <Grid container sx={{ marginTop: "20px" }} spacing={2}>
              <Grid size={4}>
                <Button
                  variant="contained"
                  color="error"
                  sx={{
                    width: "100%",
                    height: "100%",
                    textTransform: "capitalize",
                  }}
                  onClick={addTask}
                  disabled={inp.length === 0}
                >
                  Add
                </Button>
              </Grid>
              <Grid size={8}>
                <TextField
                  id="outlined-basic"
                  label="Task Title "
                  variant="outlined"
                  sx={{ width: "100%" }}
                  value={inp}
                  onChange={(e) => {
                    setInp(e.target.value);
                  }}
                />
              </Grid>
            </Grid>

            {/*end Input */}
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
