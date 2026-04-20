"use client";

import { TodoCard } from "@/components/component/todo-card";
import { Button } from "@/components/ui/button";
import mockTasks from "@/utils/mock-data";
import { Task } from "@/utils/type";
import { useEffect, useState } from "react";

export default function Home() {
  const [todoTasks, setTodoTasks] = useState<Task[]>([]);
  const [doingTasks, setDoingTasks] = useState<Task[]>([]);
  const [doneTasks, setDoneTasks] = useState<Task[]>([]);

  useEffect(() => {
    setTodoTasks(mockTasks.filter((task) => task.status === "todo"));
    setDoingTasks(mockTasks.filter((task) => task.status === "in_progress"));
    setDoneTasks(mockTasks.filter((task) => task.status === "completed"));
  }, []);

  return (
    <div className="w-full flex-1 bg-[#F2F4F7] px-[160px] py-[32px] flex flex-col gap-8 items-center justify-start">
      <div className="flex items-center w-full justify-between">
        <span className="text-[24px] leading-[36px] font-semibold text-gray-800 align-top">
          Your tasks
        </span>

        <div className="flex items-center gap-[10px] h-fit">
          <Button
            variant="default"
            className="text-white rounded-[8px] bg-[#4186F4] h-[42px] py-[16px] px-[20px] text-[14px] font-medium border-none"
          >
            Add a task
          </Button>
          <Button
            variant="outline"
            className="h-[42px] py-[16px] px-[20px] text-[14px] font-medium bg-[#F2F4F7] rounded-[8px] border-[#1D2939]"
          >
            Invite
          </Button>
        </div>
      </div>
      <div className="flex items-start justify-start w-full h-full gap-8">
        <div className="flex items-center justify-start w-full gap-4 flex-wrap">
          <div className="flex items-center justify-start w-full">
            <span className="text-[12px] font-bold text-[#667085]">TO DO</span>
          </div>
          {todoTasks.map((task) => (
            <TodoCard key={task.id} task={task} />
          ))}
        </div>

        <div className="flex items-center justify-start w-full gap-4 flex-wrap">
          <div className="flex items-center justify-start w-full">
            <span className="text-[12px] font-bold text-[#667085]">DOING</span>
          </div>
          {doingTasks.map((task) => (
            <TodoCard key={task.id} task={task} />
          ))}
        </div>

        <div className="flex items-center justify-start w-full gap-4 flex-wrap">
          <div className="flex items-center justify-start w-full">
            <span className="text-[12px] font-bold text-[#667085]">DONE</span>
          </div>
          {doneTasks.map((task) => (
            <TodoCard key={task.id} task={task} />
          ))}
        </div>
      </div>
    </div>
  );
}
