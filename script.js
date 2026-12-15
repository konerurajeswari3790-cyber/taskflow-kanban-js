const STATUS_ORDER = ["todo", "doing", "done"];

const PRIORITY_LABELS = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

let tasks = [
  {
    id: 1,
    title: "Design authentication flow wireframes",
    priority: "high",
    status: "todo",
  },
  {
    id: 2,
    title: "Set up CI/CD lint and test pipeline",
    priority: "medium",
    status: "todo",
  },
  {
    id: 3,
    title: "Audit color contrast across dashboard views",
    priority: "low",
    status: "todo",
  },
  {
    id: 4,
    title: "Implement REST API pagination for sprint backlog",
    priority: "high",
    status: "doing",
  },
  {
    id: 5,
    title: "Draft onboarding checklist copy for new teams",
    priority: "medium",
    status: "doing",
  },
  {
    id: 6,
    title: "Initialize repository and branch protection rules",
    priority: "low",
    status: "done",
  },
];

const addTaskForm = document.querySelector(".add-task-form");
const taskInput = document.querySelector("#task-input");
const prioritySelect = document.querySelector("#priority-select");
const board = document.querySelector(".board");

function createActionButton({ action, label, symbol, taskId, disabled = false, extraClass = "" }) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = extraClass ? `task-action-btn ${extraClass}` : "task-action-btn";
  button.textContent = symbol;
  button.dataset.action = action;
  button.dataset.id = String(taskId);
  button.setAttribute("aria-label", label);
  button.title = label;

  if (disabled) {
    button.disabled = true;
  }

  return button;
}

function createTaskCard(task) {
  const card = document.createElement("article");
  card.className = "task-card";
  card.dataset.id = String(task.id);

  const title = document.createElement("h3");
  title.className = "task-title";
  title.textContent = task.title;
  title.dataset.id = String(task.id);
  title.title = "Double-click to edit title";

  const meta = document.createElement("div");
  meta.className = "task-meta";

  const priorityKey = PRIORITY_LABELS[task.priority] ? task.priority : "medium";
  const priorityBadge = document.createElement("span");
  priorityBadge.className = `priority-label priority-${priorityKey}`;
  priorityBadge.textContent = PRIORITY_LABELS[priorityKey];

  const actions = document.createElement("div");
  actions.className = "task-actions";

  actions.append(
    createActionButton({
      action: "move-left",
      label: `Move "${task.title}" left`,
      symbol: "←",
      taskId: task.id,
      disabled: task.status === "todo",
    }),
    createActionButton({
      action: "move-right",
      label: `Move "${task.title}" right`,
      symbol: "→",
      taskId: task.id,
      disabled: task.status === "done",
    }),
    createActionButton({
      action: "delete",
      label: `Delete "${task.title}"`,
      symbol: "×",
      taskId: task.id,
      extraClass: "task-action-btn--delete",
    })
  );

  meta.append(priorityBadge, actions);
  card.append(title, meta);
  return card;
}

function render() {
  for (const status of STATUS_ORDER) {
    const column = board.querySelector(`.column[data-status="${status}"]`);
    if (!column) {
      continue;
    }

    const taskList = column.querySelector(".task-list");
    const countEl = column.querySelector(".task-count");
    const matchingTasks = tasks.filter((task) => task.status === status);

    taskList.replaceChildren(...matchingTasks.map(createTaskCard));
    if (countEl) {
      countEl.textContent = `(${matchingTasks.length})`;
    }
  }
}

function moveTask(taskId, direction) {
  const targetTask = tasks.find((task) => task.id === taskId);
  if (!targetTask) {
    return;
  }

  const currentIndex = STATUS_ORDER.indexOf(targetTask.status);
  const nextIndex = currentIndex + direction;
  if (nextIndex < 0 || nextIndex >= STATUS_ORDER.length) {
    return;
  }

  const nextStatus = STATUS_ORDER[nextIndex];
  tasks = tasks.map((task) =>
    task.id === taskId ? { ...task, status: nextStatus } : task
  );
  render();
}

function deleteTask(taskId) {
  const targetTask = tasks.find((task) => task.id === taskId);
  if (!targetTask) {
    return;
  }

  const confirmed = confirm(`Delete task "${targetTask.title}"?`);
  if (!confirmed) {
    return;
  }

  tasks = tasks.filter((task) => task.id !== taskId);
  render();
}

function startInlineEdit(titleElement) {
  const taskId = Number(titleElement.dataset.id);
  const targetTask = tasks.find((task) => task.id === taskId);
  if (!targetTask) {
    return;
  }

  const input = document.createElement("input");
  input.type = "text";
  input.className = "task-title-input";
  input.value = targetTask.title;
  input.setAttribute("aria-label", "Edit task title");

  let finished = false;

  const commit = (shouldSave) => {
    if (finished) {
      return;
    }
    finished = true;

    const trimmed = input.value.trim();
    if (shouldSave && trimmed && trimmed !== targetTask.title) {
      tasks = tasks.map((task) =>
        task.id === taskId ? { ...task, title: trimmed } : task
      );
    }

    render();
  };

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      commit(true);
    } else if (event.key === "Escape") {
      event.preventDefault();
      commit(false);
    }
  });

  input.addEventListener("blur", () => {
    commit(true);
  });

  titleElement.replaceWith(input);
  input.focus();
  input.select();
}

addTaskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = taskInput.value.trim();
  if (!title) {
    taskInput.value = "";
    taskInput.focus();
    return;
  }

  const newTask = {
    id: Date.now(),
    title,
    priority: prioritySelect.value,
    status: "todo",
  };

  tasks = [...tasks, newTask];
  taskInput.value = "";
  taskInput.focus();
  render();
});

board.addEventListener("click", (event) => {
  const actionButton = event.target.closest("button[data-action]");
  if (!actionButton || !board.contains(actionButton)) {
    return;
  }

  const taskId = Number(actionButton.dataset.id);
  const { action } = actionButton.dataset;

  if (action === "move-left") {
    moveTask(taskId, -1);
  } else if (action === "move-right") {
    moveTask(taskId, 1);
  } else if (action === "delete") {
    deleteTask(taskId);
  }
});

board.addEventListener("dblclick", (event) => {
  const titleElement = event.target.closest(".task-title");
  if (!titleElement || !board.contains(titleElement)) {
    return;
  }

  startInlineEdit(titleElement);
});

render();
