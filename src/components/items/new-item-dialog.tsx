"use client";

import { useState } from "react";

import { Plus } from "lucide-react";

import { NewItemForm } from "@/components/items/new-item-form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function NewItemDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button size="sm">
            <Plus />
            <span className="sr-only sm:not-sr-only">New Item</span>
          </Button>
        }
      />
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create New Item</DialogTitle>
          <DialogDescription>
            Save a snippet, command, prompt, note or link.
          </DialogDescription>
        </DialogHeader>
        <NewItemForm onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
