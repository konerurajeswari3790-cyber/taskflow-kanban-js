# TaskFlow: Collaborative Sprint & Kanban Workspace (Week 2)

An interactive browser-based Kanban board built with Vanilla JavaScript during the **SkillMe Web Development Internship** (Task 2: Add, Move & Delete Tasks with JavaScript).

🔗 **Live Demo:** https://konerurajeswari3790-cyber.github.io/taskflow-kanban-js/

## Features Implemented
- **Single Source of Truth:** Manages all board tasks in a central `tasks` JavaScript array and dynamically renders the board via `render()`.
- **Add Tasks:** Validates non-empty task titles on form submit and adds new tasks to the **To Do** column with unique `Date.now()` IDs without reloading the page.
- **Directional Task Movement:** Moves tasks left or right across **To Do**, **In Progress**, and **Done** while automatically updating column task counts.
- **Safe Deletion:** Removes tasks after user confirmation via `confirm()`.
- **Event Delegation:** Handles clicks on dynamically generated task card buttons through a single listener on the board container using `data-id` and `data-action` attributes.

## Tech Stack
- HTML5
- CSS3 (CSS Grid & Custom Properties)
- Vanilla JavaScript (DOM Manipulation & Event Delegation)

## How to Run
1. Clone this repository:
   ```bash
   git clone [https://github.com/konerurajeswari3790-cyber/taskflow-kanban-js.git](https://github.com/konerurajeswari3790-cyber/taskflow-kanban-js.git)
