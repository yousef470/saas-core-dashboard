import { Target } from "lucide-react";

function EmptyChatState({ message }) {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 dark:text-slate-500 space-y-2 w-full">
      <Target
        size={32}
        className="text-slate-300 dark:text-slate-600 animate-pulse"
      />

      <h3 className="font-bold text-xs">
        {message}
      </h3>
    </div>
  );
}

export default EmptyChatState;