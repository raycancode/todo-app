import { Task } from "./type";

const mockTasks: Task[] = [
  {
    id: 1,
    title: "Set Up Backend Infrastructure",
    description:
      "Prepare the server environment and database for app development.",
    status: "todo",
    category: ["Backend"],
    subtasks: [
      {
        id: 1,
        title: "Choose hosting provider",
        completed: false,
      },
      {
        id: 2,
        title: "Set up database (PostgreSQL)",
        completed: false,
      },
    ],
    attachments: [
      {
        id: 1,
        label: "docs.google.com",
        url: "https://docs.google.com/document/d/1234567890/edit",
        type: "link",
      },
    ],
  },

  {
    id: 2,
    title: "Design a sign up page",
    status: "in_progress",
    category: ["Design"],
    subtasks: [],
    attachments: [],
  },
  {
    id: 3,
    title: "Develop Authentication Module",
    description:
      "Prepare the server environment and database for app development.",
    status: "in_progress",
    category: ["Backend", "Frontend"],
    subtasks: [
      {
        id: 3,
        title: "Create API endpoints for authentication",
        completed: true,
      },
      {
        id: 4,
        title: "Test with OAuth2 integration",
        completed: false,
      },
    ],
    attachments: [],
  },
  {
    id: 4,
    title: "Research Target Audience",
    description: "Gather insights on potential users' needs and behaviors.",
    status: "completed",
    category: [],
    subtasks: [
      {
        id: 5,
        title: "Conduct user surveys",
        completed: true,
      },
      {
        id: 6,
        title: "Create a summary report",
        completed: true,
      },
    ],
    attachments: [
      {
        id: 3,
        label: "forms.google.com",
        url: "https://forms.google.com/d/e/1234567890/viewform",
        type: "link",
      },
    ],
  },
  {
    id: 5,
    title: "Finalize a logo",
    description: "Choose a logo from one of the logo directories online",
    status: "completed",
    category: ["Design"],
    subtasks: [],
    attachments: [
      {
        id: 4,
        label: "poster.png",
        url: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
        type: "image",
      },
    ],
  },
];

export default mockTasks;
