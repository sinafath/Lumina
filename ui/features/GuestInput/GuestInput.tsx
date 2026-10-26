
"use client";

import { useState } from "react";
import {
  Button as AriaButton,
  Dialog,
  DialogTrigger,
  Popover,
} from "react-aria-components";
import { Minus, Plus} from "@/ui/components/Icons";
import { themeType } from "@/ui/components/Input/theme";
import { cn } from "cn";

type GuestCounts = {
  adults: number;
  children: number;
};

const initialCounts: GuestCounts = {
  adults: 0,
  children: 0

};

export function GuestInput({ theme = "light" }: { theme: themeType }) {
  const [counts, setCounts] = useState(initialCounts);
  const rows = [
    {
      key: "adults" as const,
      title: "Adults",
      description: "Ages 18 or above",
      min: counts.children > 0 ? 1 : 0,
      max: 9,
    },
    {
      key: "children" as const,
      title: "Children",
      description: "Ages 0–17",
      min: 0,
      max: counts.adults === 0 ? 0: 9,
    }
  ];
  const updateCount = (
    key: keyof GuestCounts,
    delta: number
  ) => {
    setCounts((current) => {
      const { min = 0, max = 9 } = rows.find((row) => row.key === key) ?? {};
      return {
        ...current,
        [key]: Math.min(
          max,
          Math.max(min, current[key] + delta)
        ),
      };
    });
  };

  const guestLabel = [
    `${counts.adults} ${counts.adults === 1 ? "adult" : "adults"}`,
    ...(counts.children
      ? [
        `${counts.children} ${counts.children === 1 ? "child" : "children"
        }`,
      ]
      : []),
  ].join(" · ");


  const themeClassName = theme === "light" ?
    ` border-gray-400 text-gray-200 ` :
    `border-gray-800 text-black placeholder:text-gray-900`
  return (
    <DialogTrigger>
      <AriaButton
        className={cn(themeClassName, `
          flex   items-center gap-3
           w-full border-b pb-2 lg:h-8.75 text-start
          focus-visible:outline-none
          focus-visible:ring-2 focus-visible:ring-ring
        `)}
      >
        <span className="flex min-w-0 flex-1 flex-col gap-1 text-sm">
          {(counts.adults + counts.children) > 0 ? <span className="truncate text-sm">
            {guestLabel}
          </span>
            : <span className="text-base">Guests</span>
          }
        </span>
      </AriaButton>

      <Popover
        placement="bottom start"
        offset={0}
        className="
          w-[min(22rem,calc(100vw-2rem))]
            bg-background  border  p-3
          text-foreground
          mt-1
          outline-none
        "
      >
        <Dialog className="outline-none">
          <div className="mb-4">
            <h2 className="text-base font-semibold">
              Guests and rooms
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Who's coming along?
            </p>
          </div>

          <div className="divide-y">
            {rows.map((row) => {
              const value = counts[row.key];
              return (
                <div
                  key={row.key}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div className="flex items-center gap-2">
                    <div>
                      <p className="text-sm font-medium">
                        {row.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {row.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <AriaButton
                      aria-label={`Decrease ${row.title.toLowerCase()}`}
                      isDisabled={value <= row.min}
                      onPress={() =>
                        updateCount(row.key, -1)
                      }
                      className="
                        flex size-9 items-center justify-center
                        rounded-full border border-input
                        transition-colors hover:bg-accent
                        focus-visible:outline-none
                        focus-visible:ring-2 focus-visible:ring-ring
                        disabled:cursor-not-allowed
                        disabled:opacity-40
                      "
                    >
                      <Minus className="size-4" />
                    </AriaButton>

                    <span
                      aria-live="polite"
                      className="w-5 text-center text-sm tabular-nums"
                    >
                      {value}
                    </span>

                    <AriaButton
                      aria-label={`Increase ${row.title.toLowerCase()}`}
                      isDisabled={value >= row.max}
                      onPress={() =>
                        updateCount(row.key, 1)
                      }
                      className="
                        flex size-9 items-center justify-center
                        rounded-full border border-input
                        transition-colors hover:bg-accent
                        focus-visible:outline-none
                        focus-visible:ring-2 focus-visible:ring-ring
                        disabled:cursor-not-allowed
                        disabled:opacity-40
                      "
                    >
                      <Plus className="size-4" />
                    </AriaButton>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-2 flex justify-end">
            <AriaButton
              slot="close"
              className="
                rounded-sm bg-primary px-3 py-2
                text-sm  text-primary-foreground
                transition-opacity hover:opacity-90
                focus-visible:outline-none
                focus-visible:ring-2 focus-visible:ring-ring
              "
            >
              Done
            </AriaButton>
          </div>
        </Dialog>
      </Popover>
    </DialogTrigger>
  );
}
