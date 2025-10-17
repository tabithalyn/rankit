"use client"

// dialog doesn't go away when update is pressed ?

import { useState } from "react";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import UserForm from "./UserForm";
import { User } from "@/db/schema";

export default function EditUserButton({ user }:{ user?: User }) {
  const [open, setOpen] = useState(false);

  const handleCloseDialog = () => {
    setOpen(!open);
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost">
          <Pencil className="size-4" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit User</DialogTitle>
          <UserForm user={user} onSave={handleCloseDialog} />
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}