import { ImageIcon } from "lucide-react";


export const ImagePlaceholder = ({ text, className = "" }: { text: string, className?: string }) => (
  <div className={`bg-slate-200 border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-500 ${className}`}>
    <ImageIcon className="w-12 h-12 mb-2 opacity-50" />
    <span className="text-sm font-medium">{text}</span>
  </div>
);