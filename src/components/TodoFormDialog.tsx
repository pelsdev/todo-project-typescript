import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { Todo, TodoFormData } from "@/types/todo";

interface TodoFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: TodoFormData) => void;
  initialData?: Todo | null;
  loading: boolean;
  title: string;
}

const TodoFormDialog: React.FC<TodoFormDialogProps> = ({
  open,
  onClose,
  onSubmit,
  initialData,
  loading,
  title,
}) => {
  const [form, setForm] = useState<TodoFormData>({ title: "", completed: false });

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || "",
        completed: !!initialData.completed,
      });
    } else {
      setForm({ title: "", completed: false });
    }
  }, [initialData, open]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              Title
            </Label>
            <Input
              id="title"
              name="title"
              value={form.title}
              onChange={handleChange}
              className="col-span-3"
              required
              autoFocus
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Status</Label>
            <div className="flex items-center space-x-2 col-span-3">
              <Checkbox
                id="completed"
                name="completed"
                checked={form.completed}
                onCheckedChange={(checked: boolean) =>
                  setForm((prev) => ({ ...prev, completed: checked === true }))
                }
              />
              <Label htmlFor="completed" className="font-normal">
                Completed
              </Label>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" onClick={handleSubmit} disabled={loading}>
              {loading ? "Saving..." : "Save"}
            </Button>
            <DialogClose asChild>
              <Button type="button" variant="secondary">
                Cancel
              </Button>
            </DialogClose>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TodoFormDialog;
