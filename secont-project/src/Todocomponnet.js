import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import CheckIcon from "@mui/icons-material/Check";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack"; // ✅ مكون جديد لترتيب الأزرار
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

// dialog
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";

import { useContext, useState } from "react";
import { Contextodos } from "./Contextodos";
import { ToastContext } from "./ToastContext";

const open = "true";

export default function Todocomponnet({ todo, handleCheck }) {
  const [showDeleteDailog, setShowDeleteDailog] = useState(false);
  const [showupdateDailog, setShowupdateDailog] = useState(false);
  const [updatedTodo, setUpdatedTodo] = useState({
    title: todo.title,
    details: todo.details,
  });
  const { todos, setTodos } = useContext(Contextodos);
  const {ShowHideToast}= useContext(ToastContext)

  // event handler
  function handleCheckClick(todoid) {
    const updatedtodo = todos.map((t) => {
      if (t.id == todo.id) {
        t.isCompleted = !t.isCompleted;
      }
      return t;
    });
    setTodos(updatedtodo);
     localStorage.setItem("todos", JSON.stringify(updatedtodo))
     ShowHideToast("تم التعديل بنجاح")
  }

  function handleDeleteClick() {
    setShowDeleteDailog(true);
  }
  function handleupdateClick() {
    setShowupdateDailog(true);
  }

  function handledeleteClose() {
    setShowDeleteDailog(false);
  }

  function handleupdateClose() {
    setShowupdateDailog(false);
  }

  function handleDeleteConfirm() {
    const updatedTodo = todos.filter((t) => {
      // if(t.id == todo.id){
      //   return false
      // }
      // else {
      //   return true
      // }

      return t.id != todo.id;
    });
    setTodos(updatedTodo);
    localStorage.setItem("todos", JSON.stringify(updatedTodo))
    ShowHideToast("تم الحذف بنجاح")
  }
  function handleupdateConfirm() {
    const updatedTodos = todos.map((t) => {
      if (t.id == todo.id) {
        return { ...t, title: updatedTodo.title, details: updatedTodo.details };
      } else{
        return t
      }
    });

     setTodos(updatedTodos);
    setShowupdateDailog(false);
    localStorage.setItem("todos", JSON.stringify(updatedTodo))
    ShowHideToast("تم التعديل بنجاح")
  }

  // end handler

  return (
    <>
      {/* delete modal */}
      <Dialog
        style={{ direction: "rtl" }}
        onClose={handledeleteClose}
        open={showDeleteDailog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          هل انت متاكد من رغبتك في حذف المهمه؟
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            لا يمكنك التراجع عن الحذف بعد اتمامه
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handledeleteClose}>اغلاق</Button>
          <Button autoFocus onClick={handleDeleteConfirm}>
            قم بالحذف
          </Button>
        </DialogActions>
      </Dialog>
      {/* === delete modal */}

      {/* update modal */}

      <Dialog
        style={{ direction: "rtl" }}
        onClose={handleupdateClose}
        open={showupdateDailog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">تعديل المهمه</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            label="عنوان المهمه"
            fullWidth
            variant="standard"
            value={updatedTodo.title}
            onChange={(e) => {
              setUpdatedTodo({ ...updatedTodo, title: e.target.value });
            }}
          />
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            label="التفاصيل"
            fullWidth
            variant="standard"
            value={updatedTodo.details}
            onChange={(e) => {
              setUpdatedTodo({ ...updatedTodo, details: e.target.value });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleupdateClose}>اغلاق</Button>
          <Button autoFocus onClick={handleupdateConfirm}>
            تاكيد
          </Button>
        </DialogActions>
      </Dialog>
      {/* === update modal */}
      <Card
        className="todocard"
        sx={{
          minWidth: 275,
          background: "#283593",
          color: "white",
          marginTop: 5,
          overflow: "hidden",
        }}
      >
        <CardContent>
          <Grid
            container
            spacing={2}
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            {/* جهة اليسار: الأزرار */}
            <Grid item xs={6} sx={{ textAlign: "left" }}>
              <Stack direction="row" spacing={1}>
                <IconButton
                  onClick={() => {
                    handleCheckClick();
                  }}
                  className="iconButton"
                  aria-label="done"
                  sx={{
                    color: todo.isCompleted ? "white" : " 8bc34a",
                    backgroundColor: todo.isCompleted ? "#8bc34a" : "white",
                    border: "2px solid #8bc34a",
                  }}
                >
                  <CheckIcon />
                </IconButton>
                {/* update button */}
                <IconButton
                  className="iconButton"
                  aria-label="done"
                  sx={{
                    color: "#1769aa",
                    backgroundColor: "white",
                    border: "2px solid #1769aa",
                  }}
                  onClick={handleupdateClick}
                >
                  <ModeEditOutlineOutlinedIcon />
                </IconButton>
                {/* ===update button */}
                <IconButton
                  className="iconButton"
                  aria-label="done"
                  sx={{
                    color: "#b23c17",
                    backgroundColor: "white",
                    border: "2px solid #b23c17",
                  }}
                  onClick={handleDeleteClick}
                >
                  <DeleteOutlineOutlinedIcon />
                </IconButton>
              </Stack>
            </Grid>

            {/* جهة اليمين: النص */}
            <Grid item xs={6} sx={{ textAlign: "right" , textDecoration:todo.isCompleted ? "line-through" :"none"}}>
              <Typography variant="h4">{todo.title}</Typography>
              <Typography variant="h6"> {todo.details}</Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
