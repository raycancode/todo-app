import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Task } from "@/utils/type";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { LinkIcon } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const categoryColors = {
  Design: "bg-[#F2F4F7] text-[#475467]",
  Backend: "bg-[#D1FADF] text-[#12B066]",
  Frontend: "bg-[#7B61FF]/20 text-[#9747FF]",
};

export function TodoCard({ task }: { task: Task }) {
  return (
    <Card className="rounded-[8px] bg-white w-full h-fit flex flex-col gap-[20px] p-[20px] shadow">
      <CardHeader className="flex flex-col gap-1 p-0">
        <CardTitle className="text-[18px] font-bold text-[#1D2939]">
          {task.title}
        </CardTitle>
        {task.description && (
          <CardDescription className="text-[14px] font-medium text-[#1D2939]/60">
            {task.description}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent className="flex flex-col gap-[20px] p-0">
        {/* Subtasks */}
        {task.subtasks.length > 0 && (
          <div className="flex items-center justify-start flex-col gap-3">
            <div className="flex items-center justify-start w-full">
              <span className="text-[13px] leading-[16px] font-medium text-[#222222]/60">
                Sub tasks
              </span>
            </div>
            <FieldGroup className="flex items-center justify-start w-full gap-3">
              {task.subtasks.map((subtask) => (
                <Field orientation="horizontal" key={subtask.id}>
                  <Checkbox
                    className="w-5 h-5 data-[state=checked]:bg-[#12B066] data-[state=checked]:text-white data-[state=checked]:border-[#12B066]"
                    id={`subtask-${subtask.id}`}
                    name="terms-checkbox-basic"
                    checked={subtask.completed}
                    onCheckedChange={() => {
                      const subtaskToUpdate = task.subtasks.find(
                        (s) => s.id === subtask.id,
                      );
                      if (subtaskToUpdate) {
                        subtaskToUpdate.completed = !subtaskToUpdate.completed;
                      }
                      !subtask.completed;
                    }}
                  />
                  <FieldLabel
                    htmlFor={`subtask-${subtask.id}`}
                    className="text-[14px] font-medium text-[#222222]"
                  >
                    {subtask.title}
                  </FieldLabel>
                </Field>
              ))}
            </FieldGroup>
          </div>
        )}
        {/* Attachments */}
        {task.attachments.length > 0 && (
          <div className="flex flex-col items-start justify-start w-full gap-5">
            {task.attachments.map((attachment) => (
              <div key={attachment.id} className="w-full flex flex-col gap-5">
                <div className="flex min-w-0 items-center gap-[6px] leading-[16px]">
                  <LinkIcon className="h-[18px] w-[18px] shrink-0 text-[#ACACAC]" />

                  <Link
                    href={attachment.url}
                    target="_blank"
                    className="min-w-0 flex-1 truncate font-dm-sans tracking-[1%] leading-[16px] text-[14px] font-medium text-[#4186F4]"
                  >
                    {attachment.label}
                  </Link>
                </div>

                {attachment.type === "image" && (
                  <img
                    src={attachment.url}
                    alt={attachment.label}
                    className="h-[124px] w-full rounded-[8px] object-cover"
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Category */}
        {task.category.length > 0 && (
          <div className="flex flex-wrap items-center justify-start gap-2">
            {task.category.map((category) => (
              <Badge
                key={category}
                variant="default"
                className={cn(
                  categoryColors[category],
                  "text-[13px] font-semibold rounded-[6px] h-[24px] px-[8px] py-[6px]",
                )}
              >
                {category}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
