"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import { Table } from "@tiptap/extension-table";
import { TableRow } from "@tiptap/extension-table-row";
import { TableCell } from "@tiptap/extension-table-cell";
import { TableHeader } from "@tiptap/extension-table-header";
import Youtube from "@tiptap/extension-youtube";
import { useEffect, useState } from "react";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  List,
  ListOrdered,
  Quote,
  Code,
  Undo2,
  Redo2,
  Link2,
  ImageIcon,
  Table as TableIcon,
  Maximize2,
  Heading1,
  Heading2,
  Heading3,
  FileText,
} from "lucide-react";
import { MediaPicker } from "./MediaPicker";
import { cn } from "@/lib/cn";

type Props = {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
};

function ToolBtn({
  active,
  onClick,
  children,
  title,
}: {
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
  title: string;
}) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-md text-slate-600 transition hover:bg-slate-100",
        active && "bg-sky-50 text-sky-700"
      )}
    >
      {children}
    </button>
  );
}

export function RichTextEditor({ value, onChange, placeholder }: Props) {
  const [fullscreen, setFullscreen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerKind, setPickerKind] = useState<"image" | "pdf" | "video">("image");

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3, 4, 5, 6] },
      }),
      Underline,
      Link.configure({ openOnClick: false }),
      Image,
      Placeholder.configure({
        placeholder: placeholder || "Start writing…",
      }),
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell,
      Youtube.configure({ width: 640, height: 360 }),
    ],
    content: value || "",
    immediatelyRender: false,
    onUpdate: ({ editor: ed }) => onChange(ed.getHTML()),
    editorProps: {
      attributes: {
        class:
          "prose prose-sm max-w-none min-h-[12rem] px-4 py-3 focus:outline-none",
      },
    },
  });

  useEffect(() => {
    if (!editor) return;
    if (value !== editor.getHTML()) {
      editor.commands.setContent(value || "", { emitUpdate: false });
    }
  }, [value, editor]);

  if (!editor) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-500">
        Loading editor…
      </div>
    );
  }

  const shell = (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-slate-200 bg-white",
        fullscreen && "fixed inset-4 z-[120] flex flex-col shadow-2xl"
      )}
    >
      <div className="flex flex-wrap items-center gap-0.5 border-b border-slate-200 bg-slate-50 px-2 py-1.5">
        <ToolBtn title="Undo" onClick={() => editor.chain().focus().undo().run()}>
          <Undo2 className="size-3.5" />
        </ToolBtn>
        <ToolBtn title="Redo" onClick={() => editor.chain().focus().redo().run()}>
          <Redo2 className="size-3.5" />
        </ToolBtn>
        <span className="mx-1 h-4 w-px bg-slate-200" />
        <ToolBtn
          title="H1"
          active={editor.isActive("heading", { level: 1 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        >
          <Heading1 className="size-3.5" />
        </ToolBtn>
        <ToolBtn
          title="H2"
          active={editor.isActive("heading", { level: 2 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          <Heading2 className="size-3.5" />
        </ToolBtn>
        <ToolBtn
          title="H3"
          active={editor.isActive("heading", { level: 3 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        >
          <Heading3 className="size-3.5" />
        </ToolBtn>
        <span className="mx-1 h-4 w-px bg-slate-200" />
        <ToolBtn
          title="Bold"
          active={editor.isActive("bold")}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold className="size-3.5" />
        </ToolBtn>
        <ToolBtn
          title="Italic"
          active={editor.isActive("italic")}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic className="size-3.5" />
        </ToolBtn>
        <ToolBtn
          title="Underline"
          active={editor.isActive("underline")}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <UnderlineIcon className="size-3.5" />
        </ToolBtn>
        <ToolBtn
          title="Bullet list"
          active={editor.isActive("bulletList")}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List className="size-3.5" />
        </ToolBtn>
        <ToolBtn
          title="Numbered list"
          active={editor.isActive("orderedList")}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered className="size-3.5" />
        </ToolBtn>
        <ToolBtn
          title="Quote"
          active={editor.isActive("blockquote")}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        >
          <Quote className="size-3.5" />
        </ToolBtn>
        <ToolBtn
          title="Code block"
          active={editor.isActive("codeBlock")}
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
        >
          <Code className="size-3.5" />
        </ToolBtn>
        <ToolBtn
          title="Table"
          onClick={() =>
            editor
              .chain()
              .focus()
              .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
              .run()
          }
        >
          <TableIcon className="size-3.5" />
        </ToolBtn>
        <ToolBtn
          title="Link"
          onClick={() => {
            const url = window.prompt("URL");
            if (!url) return;
            editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
          }}
        >
          <Link2 className="size-3.5" />
        </ToolBtn>
        <ToolBtn
          title="Image"
          onClick={() => {
            setPickerKind("image");
            setPickerOpen(true);
          }}
        >
          <ImageIcon className="size-3.5" />
        </ToolBtn>
        <ToolBtn
          title="PDF / Document"
          onClick={() => {
            setPickerKind("pdf");
            setPickerOpen(true);
          }}
        >
          <FileText className="size-3.5" />
        </ToolBtn>
        <ToolBtn
          title="Button CTA"
          onClick={() => {
            const label = window.prompt("Button label", "Learn more");
            const href = window.prompt("Button URL", "/contact");
            if (!label || !href) return;
            editor
              .chain()
              .focus()
              .insertContent(
                `<p><a href="${href}" class="cms-btn">${label}</a></p>`
              )
              .run();
          }}
        >
          <span className="text-[10px] font-bold">BTN</span>
        </ToolBtn>
        <div className="ml-auto">
          <ToolBtn title="Fullscreen" onClick={() => setFullscreen((v) => !v)}>
            <Maximize2 className="size-3.5" />
          </ToolBtn>
        </div>
      </div>
      <div className={cn(fullscreen && "flex-1 overflow-y-auto")}>
        <EditorContent editor={editor} />
      </div>
    </div>
  );

  return (
    <>
      {shell}
      <MediaPicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        accept={pickerKind}
        onSelect={(asset) => {
          if (pickerKind === "image") {
            editor.chain().focus().setImage({ src: asset.url, alt: asset.alt }).run();
          } else if (pickerKind === "video") {
            editor
              .chain()
              .focus()
              .insertContent(
                `<p><a href="${asset.url}">${asset.name || "Video"}</a></p>`
              )
              .run();
          } else {
            editor
              .chain()
              .focus()
              .insertContent(
                `<p><a href="${asset.url}">${asset.name || "Download PDF"}</a></p>`
              )
              .run();
          }
          setPickerOpen(false);
        }}
      />
    </>
  );
}
