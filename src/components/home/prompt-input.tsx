"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUp, ChevronDown, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";

import {
  getRandomPromptTemplate,
  promptTemplateCategories,
} from "@/components/home/prompt-template";

export function PromptInput() {
  const [prompt, setPrompt] = useState("");
  const router = useRouter();
  const isPending = false;

  function handleSubmit() {}

  function applySuggestion(nextPrompt: string) {
    setPrompt(nextPrompt);
  }

  function shuffleSuggestions() {
    setPrompt(getRandomPromptTemplate().prompt);
  }

  return (
    <div className="flex w-full flex-col gap-8">
      <InputGroup className="h-auto min-h-40 flex-col rounded-3xl border border-border/60 bg-card/80 p-2 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.2)] backdrop-blur-xl transition-all duration-300 focus-within:border-indigo-500/50 focus-within:shadow-indigo-500/10 has-[>textarea]:h-auto">
        <InputGroupTextarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="Ask chai0 to build..."
          rows={4}
          // disabled={isPending}
          className="min-h-32 resize-none px-4 pt-4 text-base leading-relaxed placeholder:text-muted-foreground/70"
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              handleSubmit();
            }
          }}
        />

        <InputGroupAddon
          align="block-end"
          className="w-full justify-between border-t border-border/30 px-3 py-3"
        >
          <Button
            variant="outline"
            size="sm"
            className="h-9 gap-2 rounded-xl border-border/60 bg-transparent px-3 transition-colors hover:bg-muted"
          >
            <InputGroupText className="text-xs font-medium">
              chai0 Max
            </InputGroupText>

            <ChevronDown className="size-3.5 opacity-60" />
          </Button>

          <InputGroupButton
            size="icon-sm"
            variant="default"
            onClick={handleSubmit}
            disabled={!prompt.trim() || isPending}
            aria-label="Submit prompt"
            className="size-10 rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/20 transition-all duration-200 hover:bg-indigo-500 active:scale-95 disabled:opacity-40"
          >
            {isPending ? (
              <Spinner className="size-4" />
            ) : (
              <ArrowUp className="size-5" />
            )}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>

      <div className="flex w-full flex-col gap-6 text-left">
        {promptTemplateCategories.map((category) => (
          <div key={category.name} className="flex flex-col gap-3">
            <p className="px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              {category.name}
            </p>

            <div className="flex flex-wrap gap-2.5">
              {category.templates.map(
                ({ label, icon: Icon, prompt: templatePrompt }) => (
                  <Button
                    key={label}
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-9 gap-2 rounded-xl border-border/50 bg-card/40 px-3.5 text-xs font-medium backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/40 hover:bg-indigo-500/5 hover:text-indigo-500 hover:shadow-sm"
                    disabled={isPending}
                    onClick={() => applySuggestion(templatePrompt)}
                  >
                    <Icon className="size-3.5 opacity-70" />
                    {label}
                  </Button>
                ),
              )}
            </div>
          </div>
        ))}

        <div className="flex justify-center pt-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="group h-9 gap-2 rounded-xl px-4 text-muted-foreground transition-colors hover:bg-indigo-500/10 hover:text-indigo-500"
            disabled={isPending}
            onClick={shuffleSuggestions}
          >
            <RefreshCw className="size-3.5 transition-transform duration-500 group-hover:rotate-180" />
            Random idea
          </Button>
        </div>
      </div>
    </div>
  );
}
