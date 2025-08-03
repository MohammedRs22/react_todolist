import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import * as React from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";

import { v4 as uuidv4 } from "uuid";

import { useContext } from "react";
import { Contextodos } from "./Contextodos";
import { ToastContext } from "./ToastContext";
 
import { useEffect } from "react";

// compnnet
import Todocomponnet from "./Todocomponnet";

//icons
import FormatAlignLeftIcon from "@mui/icons-material/FormatAlignLeft";
import FormatAlignCenterIcon from "@mui/icons-material/FormatAlignCenter";
import FormatAlignRightIcon from "@mui/icons-material/FormatAlignRight";
import FormatAlignJustifyIcon from "@mui/icons-material/FormatAlignJustify";

import { useState } from "react";

import {useMemo} from "react";


export default function Todolist() {
  const { setTodos, todos } = useContext(Contextodos);
  const{ShowHideToast} = useContext(ToastContext);

  const [titleInput, seTitleInput] = useState("");

  const [displayedTodosType, setdisplayedTodosType] = useState("all");

  const completedTodos =useMemo(() =>{

   return  todos.filter((t) => {

    return t.isCompleted;
  })
  }, [todos]) ;

  const notcompletedTodos =useMemo(() =>{
   return  todos.filter((t) => {
    
    return !t.isCompleted;
  })
    }, [todos]) ;

  let todotoberenderd = todos;
  if (displayedTodosType == "completed") {
    todotoberenderd = completedTodos;
  } else if (displayedTodosType == "non-completed") {
    todotoberenderd = notcompletedTodos;
  } else {
    todotoberenderd = todos;
  }

  const todo = todotoberenderd.map((t) => {
    return <Todocomponnet key={t.id} todo={t} />;
  });

  useEffect(() => {
    console.log("calling use effect");
    const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    setTodos(storageTodos);
  }, []);

  function changeDisplayedType(e) {
    setdisplayedTodosType(e.target.value);
  }

  function handleaddClick() {
    const newtodo = {
      id: uuidv4(),
      title: titleInput,
      details: "",
      isCompleted: false,
    };
    const udpdatedTodos = [...todos, newtodo];
    setTodos(udpdatedTodos);
    localStorage.setItem("todos", JSON.stringify(udpdatedTodos));

    seTitleInput("");
    ShowHideToast("تمت الاضافه بنجاح")
  }
  return (
    <Container maxWidth="sm" maxHight="sm">
      <Card
        sx={{ minWidth: 275 }}
        style={{ maxHeight: "80vh", overflow: "scroll" }}
      >
        <CardContent>
          <Typography gutterBottom variant="h2">
            مهامي
          </Typography>
          <Divider />
          {/* filtter buttin */}

          <ToggleButtonGroup
            style={{ direction: "ltr", marginTop: "30px" }}
            value={displayedTodosType}
            exclusive
            onChange={changeDisplayedType}
            aria-label="text alignment"
          >
            <ToggleButton value="non-completed">الغير المنجز</ToggleButton>
            <ToggleButton value="completed">المنجز</ToggleButton>
            <ToggleButton value="all">الكل</ToggleButton>
          </ToggleButtonGroup>
          {/* ==== end buttons ==== */}

          {/* todocomponnet */}

          {todo}
          {/* end componnet */}

          {/* Input+ button */}
          <Grid container spacing={2} alignItems="center" marginTop={"10px"}>
            {/* حقل الإدخال - 8 أعمدة */}
            <Grid item xs={8}>
              <TextField
                id="outlined-basic"
                label="عنوان المهمه"
                variant="outlined"
                value={titleInput}
                onChange={(e) => {
                  seTitleInput(e.target.value);
                }}
              />
            </Grid>

            {/* زر الإرسال - 4 أعمدة */}
            <Grid item xs={4}>
              <Stack spacing={2} direction="row">
                <Button
                  style={{ width: "100%" }}
                  variant="contained"
                  onClick={() => {
                    handleaddClick();
                  }}
                  disabled={titleInput.length <=0}
                >
                  اضافه
                </Button>
              </Stack>
            </Grid>
          </Grid>
          {/* end Input+ button */}
        </CardContent>
      </Card>
    </Container>
  );
}
