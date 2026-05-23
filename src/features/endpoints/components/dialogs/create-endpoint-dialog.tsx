import { type Dispatch, type SetStateAction } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import CreateEndpointForm from "../forms/create-endpoint-form";

interface Props {
  projectId: string;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

const CreateEndpointDialog = ({ projectId, open, setOpen }: Props) => {
  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          setOpen(false);
        }
      }}
    >
      <DialogContent className="rounded-xl border border-border sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create endpoint</DialogTitle>
          <DialogDescription>
            Add a webhook endpoint to receive and forward events for this
            project.
          </DialogDescription>
        </DialogHeader>
        <CreateEndpointForm
          projectId={projectId}
          onSuccess={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
};

export default CreateEndpointDialog;
