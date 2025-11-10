"use client";

import * as React from "react";
import {
  TableRow as TR,
  Table,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { Column, Action } from "./types";

type TableRowProps<T> = {
  row: T;
  columns: Column<T>[];
  actions?: Action<T>[];
  renderSubRow?: (row: T) => React.ReactNode;
  idKey: keyof T;
};

export function TableRow<T>({
  row,
  columns,
  actions = [],
  renderSubRow,
}: TableRowProps<T>) {
  const [expanded, setExpanded] = React.useState(false);
  const statusColors: Record<string, { text: string; dot: string }> = {
    Active: { text: "text-green-500", dot: "bg-green-500" },
    Inactive: { text: "text-red-500", dot: "bg-red-500" },
  };

  return (
    <>
      <TR
        onClick={() => setExpanded(!expanded)}
        className={`
                    "cursor-pointer border border-gray-200 border-b-0 bg-white transition-all",
                    ${
                      expanded
                        ? "shadow-[0_-4px_6px_rgba(0,0,0,0.1),4px_0_6px_rgba(0,0,0,0.1),-4px_0_6px_rgba(0,0,0,0.1)] "
                        : "shadow-sm"
                    }
                `}
      >
        <TableCell>
          <Button variant="ghost" size="icon">
            {expanded ? (
              <ChevronDown className="" />
            ) : (
              <ChevronRight className="" />
            )}
          </Button>
        </TableCell>

        {columns.map((col) => {
          const status = statusColors[String(row[col.key])] ?? {
            text: "text-gray-500",
            dot: "bg-gray-300",
          };

          return (
            <TableCell key={String(col.key)}>
              {col.key === "status" ? (
                <div
                  className={`flex items-center gap-1 font-medium ${status.text}`}
                >
                  <span
                    className={`h-2 w-2 rounded-full inline-block ${status.dot}`}
                  />
                  {String(row[col.key]) ?? ""}
                </div>
              ) : row[col.key] !== undefined ? (
                String(row[col.key])
              ) : (
                ""
              )}
            </TableCell>
          );
        })}

        {actions.length > 0 && (
          <TableCell className="flex gap-2">
            {actions.map((action) => (
              <Button
                key={action.label}
                size="sm"
                variant="ghost"
                onClick={(e) => action.onClick(row, e)}
              >
                {action.element}
              </Button>
            ))}
          </TableCell>
        )}
      </TR>
      {renderSubRow && (
        <AnimatePresence>
          {expanded && (
            <TR>
              <TableCell
                colSpan={columns.length + 1 + actions.length}
                className="w-full p-0"
              >
                <div className="px-10 pb-2 -translate-y-2 shadow-[0_3px_5px_rgba(0,0,0,0.08),3px_0_5px_rgba(0,0,0,0.04),-3px_0_5px_rgba(0,0,0,0.04)]">
                  <Table className="">
                    <TableBody>{renderSubRow(row)}</TableBody>
                  </Table>
                </div>
              </TableCell>
            </TR>
          )}
        </AnimatePresence>
      )}
    </>
  );
}
