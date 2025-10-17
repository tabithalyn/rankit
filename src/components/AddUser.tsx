"use client"

import { useState } from "react";
import { UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import FormDialog from "./FormDialog";

const AddUser = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex justify-end">
      <Button onClick={() => setOpen(!open)}>
        Add User <UserPlus className="size-4" />
      </Button>
      <FormDialog open={open} setOpen={setOpen} />
    </div>
  );
}
 
export default AddUser;