"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TaskEditorProps {
  value?: string;
  onChange?: (value: string) => void;
  editable?: boolean;
  placeholder?: string;
}

export function TaskEditor({
  value = "",
  onChange,
  editable = true,
  placeholder = "Start outlining your thinking…",
}: TaskEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        bulletList: { HTMLAttributes: { class: "list-disc pl-4" } },
        orderedList: { HTMLAttributes: { class: "list-decimal pl-4" } },
        codeBlock: { HTMLAttributes: { class: "rounded-lg bg-slate-900/80 p-4 font-mono" } },
      }),
      Placeholder.configure({ placeholder }),
    ],
    content: value,
    editable,
    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML());
    },
  });

  if (!editor) return null;

  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
      {editable && (
        <div className="mb-3 flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="subtle"
            type="button"
            onClick={() => editor.chain().focus().toggleBold().run()}
          >
            Bold
          </Button>
          <Button
            size="sm"
            variant="subtle"
            type="button"
            onClick={() => editor.chain().focus().toggleItalic().run()}
          >
            Italic
          </Button>
          <Button
            size="sm"
            variant="subtle"
            type="button"
            onClick={() => editor.chain().focus().toggleBulletList().run()}
          >
            Bullets
          </Button>
          <Button
            size="sm"
            variant="subtle"
            type="button"
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
          >
            Numbers
          </Button>
          <Button
            size="sm"
            variant="subtle"
            type="button"
            onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          >
            Code
          </Button>
        </div>
      )}
      <EditorContent editor={editor} className={cn("min-h-[280px] text-sm leading-relaxed", editable ? "prose prose-invert" : "prose prose-invert opacity-80")}/>
    </div>
  );
}
