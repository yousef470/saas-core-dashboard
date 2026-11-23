import { useState, useEffect, useMemo, useContext } from "react";

import { motion } from "framer-motion";

import useTheme from "../hooks/useTheme";
import useAuth from "../hooks/useAuth";

import { PermissionContext } from "../context/permission-context";

import { mockAdminDashboardData } from "../data/mockAdminDashboardData";

import KanbanHeader from "../components/dashboard-pages/kanban/KanbanHeader";
import KanbanStats from "../components/dashboard-pages/kanban/KanbanStats";
import KanbanBoard from "../components/dashboard-pages/kanban/KanbanBoard";

import AddTaskModal from "../components/dashboard-pages/kanban/modals/AddTaskModal";
import EditTaskModal from "../components/dashboard-pages/kanban/modals/EditTaskModal";
import DeleteTaskModal from "../components/dashboard-pages/kanban/modals/DeleteTaskModal";

const initialData = {
  tasks: {
    "task-1": {
      id: "task-1",
      content: "تطوير نظام الدفع",
      desc: "ربط بوابة Stripe مع النظام الجديد",
      priority: "High",
      category: "Dev",
      date: "2026-06-12",
      status: "todo",
    },

    "task-2": {
      id: "task-2",
      content: "تصميم الهوية البصرية",
      desc: "عمل لوجو جديد لنسخة برو",
      priority: "Medium",
      date: "2026-06-15",
      category: "Design",
      status: "progress",
    },

    "task-3": {
      id: "task-3",
      content: "تحليل البيانات",
      desc: "استخراج تقارير الربع الثاني",
      priority: "Low",
      date: "2026-06-20",
      category: "Analytics",
      status: "todo",
    },

    "task-4": {
      id: "task-4",
      content: "تحسين الأداء",
      desc: "تقليل حجم الصور في الموقع",
      priority: "High",
      date: "2026-06-22",
      category: "Dev",
      status: "done",
    },
  },

  columns: {
    "col-1": {
      id: "col-1",
      title: "To Do",
      titleAr: "قيد الانتظار",
      taskIds: ["task-1", "task-3"],
    },

    "col-2": {
      id: "col-2",
      title: "In Progress",
      titleAr: "قيد التنفيذ",
      taskIds: ["task-2"],
    },

    "col-3": {
      id: "col-3",
      title: "Done",
      titleAr: "تم الإنجاز",
      taskIds: ["task-4"],
    },
  },

  columnOrder: ["col-1", "col-2", "col-3"],
};

const TASKS_PER_COLUMN = 5;

const getDefaultNewTask = () => ({
  title: "",
  desc: "",
  priority: "Medium",
  category: "Dev",
  columnId: "col-1",
  date: "",
  status: "todo",
  assignedTo: "",
});

function Kanban() {
  const { user, users = [], isGuest } = useAuth();

  const { lang, t } = useTheme();

  const { hasPermission } = useContext(PermissionContext);

  const isGuestAdmin =
    isGuest &&
    user?.accountType === "owner" &&
    user?.isDemo === true;

  const [searchTerm, setSearchTerm] = useState("");

  const [data, setData] = useState(() => {
    if (isGuestAdmin) {
      return JSON.parse(JSON.stringify(initialData));
    }

    try {
      const saved = localStorage.getItem("kanbanData");

      return saved ? JSON.parse(saved) : initialData;
    } catch {
      return initialData;
    }
  });

  const [showTaskModal, setShowTaskModal] = useState(false);

  const [taskToDelete, setTaskToDelete] = useState(null);

  const [editingTask, setEditingTask] = useState(null);

  const [newTask, setNewTask] = useState(getDefaultNewTask);

  const [visibleTasks, setVisibleTasks] = useState({
    "col-1": TASKS_PER_COLUMN,
    "col-2": TASKS_PER_COLUMN,
    "col-3": TASKS_PER_COLUMN,
  });

  const normalizedRole = String(user?.role || "").toLowerCase();

  const isOwner =
    user?.accountType === "owner" ||
    normalizedRole === "owner";

  const isAdmin = normalizedRole === "admin";

  const canViewAllTasks = isOwner || isAdmin;

  const canViewKanban = hasPermission(
    user?.role,
    "kanban",
    "view"
  );

  const canCreateTask = hasPermission(
    user?.role,
    "kanban",
    "create"
  );

  const canEditTask = hasPermission(
    user?.role,
    "kanban",
    "edit"
  );

  const canDeleteTask = hasPermission(
    user?.role,
    "kanban",
    "delete"
  );

  const canAssignTasks = canViewAllTasks;

  const directoryUsers = useMemo(() => {
    return isGuestAdmin
      ? mockAdminDashboardData.users
      : users;
  }, [isGuestAdmin, users]);

  const employees = useMemo(() => {
    return directoryUsers.filter(
      (item) =>
        item &&
        item.accountType === "employee" &&
        item.id !== user?.id
    );
  }, [directoryUsers, user?.id]);

  useEffect(() => {
    if (isGuestAdmin) return;

    localStorage.setItem("kanbanData", JSON.stringify(data));
  }, [data, isGuestAdmin]);

  const visibleData = useMemo(() => {
    if (canViewAllTasks) {
      return data;
    }

    const visibleTasksMap = {};

    Object.entries(data.tasks).forEach(([taskId, task]) => {
      if (task?.assignedTo === user?.id) {
        visibleTasksMap[taskId] = task;
      }
    });

    const visibleColumns = {};

    Object.entries(data.columns).forEach(
      ([columnId, column]) => {
        visibleColumns[columnId] = {
          ...column,
          taskIds: column.taskIds.filter(
            (taskId) => visibleTasksMap[taskId]
          ),
        };
      }
    );

    return {
      ...data,
      tasks: visibleTasksMap,
      columns: visibleColumns,
    };
  }, [data, canViewAllTasks, user?.id]);

  const onDragEnd = (result) => {
    if (!canEditTask) return;

    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const start = data.columns[source.droppableId];

    const finish = data.columns[destination.droppableId];

    if (!start || !finish) return;

    const draggedTask = data.tasks[draggableId];

    if (!draggedTask) return;

    if (
      !canViewAllTasks &&
      draggedTask.assignedTo !== user?.id
    ) {
      return;
    }

    if (start === finish) {
      const newTaskIds = Array.from(start.taskIds);

      newTaskIds.splice(source.index, 1);

      newTaskIds.splice(destination.index, 0, draggableId);

      const newColumn = {
        ...start,
        taskIds: newTaskIds,
      };

      setData({
        ...data,
        columns: {
          ...data.columns,
          [newColumn.id]: newColumn,
        },
      });

      return;
    }

    const startTaskIds = Array.from(start.taskIds);

    startTaskIds.splice(source.index, 1);

    const newStart = {
      ...start,
      taskIds: startTaskIds,
    };

    const finishTaskIds = Array.from(finish.taskIds);

    finishTaskIds.splice(
      destination.index,
      0,
      draggableId
    );

    const newFinish = {
      ...finish,
      taskIds: finishTaskIds,
    };

    const statusMap = {
      "col-1": "todo",
      "col-2": "progress",
      "col-3": "done",
    };

    const updatedTask = {
      ...draggedTask,
      status: statusMap[destination.droppableId],
    };

    setData({
      ...data,

      tasks: {
        ...data.tasks,
        [draggableId]: updatedTask,
      },

      columns: {
        ...data.columns,
        [newStart.id]: newStart,
        [newFinish.id]: newFinish,
      },
    });
  };

  const handleOpenAddTask = () => {
    if (!canCreateTask) return;

    setNewTask({
      ...getDefaultNewTask(),
      assignedTo: canAssignTasks
        ? ""
        : user?.id || "",
    });

    setShowTaskModal(true);
  };

  const handleAddTask = () => {
    if (!canCreateTask) return;

    if (!newTask.title.trim()) return;

    const taskId = `task-${Date.now()}`;

    const columnStatusMap = {
      "col-1": "todo",
      "col-2": "progress",
      "col-3": "done",
    };

    const assignedTo = canAssignTasks
      ? newTask.assignedTo || ""
      : user?.id || "";

    const task = {
      id: taskId,
      content: newTask.title,
      desc: newTask.desc,
      priority: newTask.priority,
      category: newTask.category,
      date: newTask.date,
      status: columnStatusMap[newTask.columnId],
      assignedTo,
    };

    const column = data.columns[newTask.columnId];

    if (!column) return;

    const updatedColumn = {
      ...column,
      taskIds: [...column.taskIds, taskId],
    };

    setData({
      ...data,

      tasks: {
        ...data.tasks,
        [taskId]: task,
      },

      columns: {
        ...data.columns,
        [updatedColumn.id]: updatedColumn,
      },
    });

    setShowTaskModal(false);

    setNewTask(getDefaultNewTask());
  };

  const handleOpenEditTask = (task) => {
    if (!canEditTask) return;

    if (
      !canViewAllTasks &&
      task.assignedTo !== user?.id
    ) {
      return;
    }

    setEditingTask({
      ...task,
      assignedTo: task.assignedTo || "",
    });
  };

  const handleSaveTaskEdit = () => {
    if (!editingTask || !canEditTask) return;

    const originalTask = data.tasks[editingTask.id];

    if (!originalTask) return;

    if (
      !canViewAllTasks &&
      originalTask.assignedTo !== user?.id
    ) {
      return;
    }

    const statusToColumn = {
      todo: "col-1",
      progress: "col-2",
      done: "col-3",
    };

    const targetColumnId =
      statusToColumn[editingTask.status];

    if (!targetColumnId) return;

    const updatedTask = {
      ...editingTask,
      assignedTo: canAssignTasks
        ? editingTask.assignedTo || ""
        : originalTask.assignedTo || user?.id || "",
    };

    const newColumns = {};

    Object.values(data.columns).forEach((column) => {
      newColumns[column.id] = {
        ...column,
        taskIds: column.taskIds.filter(
          (id) => id !== editingTask.id
        ),
      };
    });

    newColumns[targetColumnId] = {
      ...newColumns[targetColumnId],
      taskIds: [
        ...newColumns[targetColumnId].taskIds,
        editingTask.id,
      ],
    };

    setData({
      ...data,

      tasks: {
        ...data.tasks,
        [editingTask.id]: updatedTask,
      },

      columns: newColumns,
    });

    setEditingTask(null);
  };

  const handleDeleteTask = (taskId) => {
    if (!canDeleteTask) return;

    const task = data.tasks[taskId];

    if (!task) return;

    if (
      !canViewAllTasks &&
      task.assignedTo !== user?.id
    ) {
      return;
    }

    const newTasks = {
      ...data.tasks,
    };

    delete newTasks[taskId];

    const newColumns = {};

    Object.values(data.columns).forEach((column) => {
      newColumns[column.id] = {
        ...column,
        taskIds: column.taskIds.filter(
          (id) => id !== taskId
        ),
      };
    });

    setData({
      ...data,
      tasks: newTasks,
      columns: newColumns,
    });
  };

  const filteredColumns = useMemo(() => {
    const normalizedSearch = searchTerm.toLowerCase();

    const newColumns = {
      ...visibleData.columns,
    };

    Object.keys(newColumns).forEach((colId) => {
      const column = newColumns[colId];

      const filteredTaskIds = column.taskIds.filter((taskId) => {
        const task = visibleData.tasks[taskId];

        if (!task) return false;

        return (
          String(task.content || "")
            .toLowerCase()
            .includes(normalizedSearch) ||
          String(task.desc || "")
            .toLowerCase()
            .includes(normalizedSearch)
        );
      });

      newColumns[colId] = {
        ...column,
        taskIds: filteredTaskIds,
      };
    });

    return newColumns;
  }, [visibleData, searchTerm]);

  const handleLoadMore = (columnId) => {
    setVisibleTasks((prev) => ({
      ...prev,
      [columnId]: prev[columnId] + TASKS_PER_COLUMN,
    }));
  };

  if (!canViewKanban) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        dir={lang === "ar" ? "rtl" : "ltr"}
      >
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {lang === "ar"
              ? "ليس لديك صلاحية لعرض Kanban"
              : "You do not have permission to view Kanban"}
          </h2>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen overflow-x-hidden"
    >
      <div
        className={`relative space-y-8 ${
          lang === "ar"
            ? "text-right"
            : "text-left"
        }`}
        dir={lang === "ar" ? "rtl" : "ltr"}
      >
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 blur-[140px] pointer-events-none" />

        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 blur-[140px] pointer-events-none" />

        <div className="relative z-10 space-y-8">
          <KanbanHeader
            user={user}
            lang={lang}
            t={t}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            onAddTask={handleOpenAddTask}
          />

          <KanbanStats
            data={visibleData}
            t={t}
          />

          <KanbanBoard
            data={visibleData}
            filteredColumns={filteredColumns}
            visibleTasks={visibleTasks}
            t={t}
            onDragEnd={onDragEnd}
            onEditTask={handleOpenEditTask}
            onDeleteTask={setTaskToDelete}
            onLoadMore={handleLoadMore}
            onAddTask={handleOpenAddTask}
            canEditTask={canEditTask}
            canDeleteTask={canDeleteTask}
            users={directoryUsers}
          />
        </div>
      </div>

      <AddTaskModal
        isOpen={showTaskModal}
        newTask={newTask}
        setNewTask={setNewTask}
        onClose={() => setShowTaskModal(false)}
        onAdd={handleAddTask}
        t={t}
        employees={employees}
        canAssignTasks={canAssignTasks}
        lang={lang}
      />

      <EditTaskModal
        task={editingTask}
        setTask={setEditingTask}
        onClose={() => setEditingTask(null)}
        onSave={handleSaveTaskEdit}
        t={t}
        employees={employees}
        canAssignTasks={canAssignTasks}
        lang={lang}
      />

      <DeleteTaskModal
        task={
          taskToDelete
            ? data.tasks[taskToDelete]
            : null
        }
        onClose={() => setTaskToDelete(null)}
        onDelete={() => {
          if (taskToDelete) {
            handleDeleteTask(taskToDelete);
          }

          setTaskToDelete(null);
        }}
        t={t}
      />
    </motion.div>
  );
}

export default Kanban;