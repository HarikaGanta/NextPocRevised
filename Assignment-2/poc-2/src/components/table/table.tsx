"use client";

import * as React from "react";
import { Table as UITable, TableHeader, TableBody, TableHead, TableRow as TR } from "@/components/ui/table";
import { TableProps } from "./types";
import { TableRow } from "./tableRow";

export function Table<T>({
  columns,
  data,
  actions,
  renderSubRow,
  idKey = "id" as keyof T,
}: TableProps<T>) {
  return (
    <div className="w-full rounded-lp-1 overflow-y-auto [scrollbar-width:none]">
      <UITable className=" border-separate border-spacing-y-2 ">
        <TableHeader className="bg-gray-100">
          <TR className="shadow-sm border-5 border-gray-500">
            {renderSubRow && <TableHead/>}
            {columns.map((col) => (
              <TableHead key={String(col.key)}>{col.label}</TableHead>
            ))}
            {actions && actions.length > 0 && <TableHead className=""></TableHead>}
          </TR>
        </TableHeader>

        <TableBody>
          {data.map((row) => (
            // <span>
              <TableRow
                key={String(row[idKey])}
                row={row}
                columns={columns}
                actions={actions}
                renderSubRow={renderSubRow}
                idKey={idKey}
              />
            // </span>
          ))}
        </TableBody>
      </UITable>
    </div>
  );
}
