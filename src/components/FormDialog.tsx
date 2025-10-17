"use client"

import { Dispatch, SetStateAction } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import UserForm from "@/components/UserForm";

const FormDialog = ({ open, setOpen }:{
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}) => {
  const handleCloseDialog = () => {
    setOpen(false);
  }
  
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add User</DialogTitle>
          <DialogDescription>
            Add a new user to the database.
          </DialogDescription>
          <UserForm onSave={handleCloseDialog} />
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
 
export default FormDialog;