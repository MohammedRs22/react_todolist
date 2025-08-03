import {createContext, useState} from "react";

  import MySnackBar from "./MySnackBar";

 export const ToastContext=createContext();

 export const ToastProvider=({children}) =>{
   
    const [open, setOpen] = useState(false);
  const [message, setmessage] = useState("");


    function ShowHideToast(message){
    setOpen(true)
    setmessage(message)
    setTimeout(() =>{
      setOpen(false)
    },2000)
  }

    return <ToastContext.Provider  value={{ShowHideToast}}>
         <MySnackBar  open={open} message={message}/>
        {children}
    </ToastContext.Provider>
  };