export type Category = "Design" | "Backend" | "Frontend";

export interface Subtask {
  id: number;
  title: string;
  completed: boolean;
}

export type TaskStatus = "todo" | "in_progress" | "completed";

export type AttachmentType = "link" | "image";

interface BaseAttachment {
  id: number;
  label: string;
  url: string;
  type: AttachmentType;
}

export interface LinkAttachment extends BaseAttachment {
  type: "link";
}

export interface ImageAttachment extends BaseAttachment {
  type: "image";
}

export type Attachment = LinkAttachment | ImageAttachment;

export interface Task {
  id: number;
  title: string;
  description?: string;
  status: TaskStatus;
  category: Category[];
  subtasks: Subtask[];
  attachments: Attachment[];
}
