"use client";
import React, { useTransition } from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Input,
  Button,
  Pagination,
} from "@heroui/react";
import {
  ArrowDownToLine,
  Loader2,
  Plus,
  PlusIcon,
  SearchIcon,
} from "lucide-react";
import { Button as SchadcnBTN } from "@/components/ui/button";
import { useDebouncedCallback } from "use-debounce";
export function capitalize(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : "";
}

export interface ReusableDataTableProps<T> {
  data: T[];
  columns: { name: string; uid: string; sortable?: boolean }[];
  renderCell: (item: T, columnKey: React.Key) => React.ReactNode;
  searchKey: string;
  statusKey?: string;
  statusOptions?: { name: string; uid: string }[];
  onAddNew?: () => void;
  initialVisibleColumns?: string[] | "all";
  totalItemsLabel?: string;
  emptyContentMessage?: string;
  searchPlaceholder?: string;
  totalPages?: number;
  limit: number;
  setLimit: (limit: number) => void;
  isLoading?: boolean;
  page: number;
  setPage: (page: number) => void;
  totalItems?: number;
  onExport?: () => void;
  setSearch: (search: string) => void;
}

export default function ReusableDataTable<
  T extends { id: React.Key; [key: string]: unknown }
>({
  data,
  columns,
  renderCell,
  onAddNew,
  initialVisibleColumns = "all",
  emptyContentMessage = "No items found",
  searchPlaceholder = "Search...",
  totalPages,
  totalItemsLabel,
  limit,
  setLimit,
  isLoading,
  page,
  setPage,
  totalItems,
  onExport,
  setSearch,
}: ReusableDataTableProps<T>) {
  const [isPending, startTransition] = useTransition();
  const [selectedKeys, setSelectedKeys] = React.useState<
    "all" | Set<React.Key>
  >(new Set([]));
  const [visibleColumns] = React.useState(new Set(initialVisibleColumns));
  const [filterValue, setFilterValue] = React.useState("");

  const headerColumns = React.useMemo(() => {
    return columns.filter((column) =>
      Array.from(visibleColumns).includes(column.uid)
    );
  }, [visibleColumns, columns]);

  const debounced = useDebouncedCallback((value) => {
    startTransition(() => {
      setSearch(value);
    });
  }, 500);

  const onSearchChange = React.useCallback(
    (value?: string) => {
      if (value) {
        setFilterValue(value);
        debounced(value);
      } else {
        setFilterValue("");
        debounced("");
      }
    },
    [debounced]
  );

  const onClear = React.useCallback(() => {
    setFilterValue("");
    setSearch("");
  }, [setSearch]);

  const topContent = React.useMemo(() => {
    return (
      <div className="flex flex-col gap-4  ">
        <div className="flex justify-between gap-3 items-end">
          <Input
            isClearable
            className="w-full sm:max-w-[44%]"
            placeholder={searchPlaceholder}
            startContent={<SearchIcon />}
            value={filterValue}
            onClear={onClear}
            onValueChange={onSearchChange}
          />
          <div className="flex gap-3">
            {/* <Dropdown>
              <DropdownTrigger className="hidden sm:flex">
                <Button
                  endContent={<ChevronDownIcon className="text-small" />}
                  variant="flat"
                >
                  Columns
                </Button>
              </DropdownTrigger>
              <DropdownMenu
                disallowEmptySelection
                aria-label="Table Columns"
                closeOnSelect={false}
                selectedKeys={visibleColumns}
                selectionMode="multiple"
                // onSelectionChange={setVisibleColumns}
              >
                {columns.map((column) => (
                  <DropdownItem key={column.uid} className="capitalize">
                    {capitalize(column.name)}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown> */}
            {onExport && (
              <SchadcnBTN
                variant={"outline"}
                className="cursor-pointer rounded-xl"
                onClick={onExport}
              >
                <div className="flex items-center gap-1">
                  Export
                  <ArrowDownToLine />
                </div>
              </SchadcnBTN>
            )}
            {onAddNew && (
              <SchadcnBTN
                color="primary"
                className="cursor-pointer rounded-xl"
                onClick={onAddNew}
              >
                <div className="flex items-center gap-1">
                  Add New
                  <Plus className="h-4 w-4 cursor-pointer" />
                </div>
              </SchadcnBTN>
            )}
          </div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-default-400 text-small">
            Total {totalItems} {totalItemsLabel}
          </span>
          <label className="flex items-center text-default-400 text-small">
            Rows per page:
            <select
              className="bg-transparent outline-solid outline-transparent text-default-400 text-small"
              onChange={(e) =>
                startTransition(() => {
                  setLimit(Number(e.target.value));
                })
              }
              defaultValue={limit}
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="15">15</option>
            </select>
          </label>
        </div>
      </div>
    );
  }, [
    // visibleColumns,
    searchPlaceholder,
    // columns,
    onAddNew,
    limit,
    setLimit,
    totalItems,
    totalItemsLabel,
    filterValue,
    onClear,
    onSearchChange,
    onExport,
    startTransition,
  ]);

  const bottomContent = React.useMemo(() => {
    return (
      <div className="py-2 px-2 flex justify-between items-center">
        <span className="w-[30%] text-small text-default-400">
          {selectedKeys === "all"
            ? "All items selected"
            : `${selectedKeys.size} of ${data.length} selected`}
        </span>
        <Pagination
          isCompact
          showControls
          showShadow
          className="cursor-pointer"
          color="primary"
          page={page}
          total={totalPages as number}
          onChange={(newPage) =>
            startTransition(() => {
              setPage(newPage);
            })
          }
        />
        <div className="hidden sm:flex w-[30%] justify-end gap-2">
          <Button
            isDisabled={page === 1}
            size="sm"
            variant="flat"
            onPress={() => {
              startTransition(() => {
                setPage(page - 1);
              });
            }}
          >
            Previous
          </Button>
          <Button
            isDisabled={page === totalPages}
            size="sm"
            variant="flat"
            onPress={() => {
              startTransition(() => {
                setPage(page + 1);
              });
            }}
          >
            Next
          </Button>
        </div>
      </div>
    );
  }, [selectedKeys, page, data.length, setPage, totalPages, startTransition]);

  return (
    <Table
      className="bg-white p-4 rounded-3xl border-[color:var(--Neutral-100,#E7E7E7)] [background:#FFF] border-2 border-solid"
      // isHeaderSticky
      aria-label="Example table with custom cells, pagination and sorting"
      bottomContent={bottomContent}
      bottomContentPlacement="outside"
      classNames={{
        wrapper: "h-fit bg-transparent shadow-none",
      }}
      selectedKeys={selectedKeys as "all"}
      selectionMode="multiple"
      topContent={topContent}
      topContentPlacement="outside"
      onSelectionChange={setSelectedKeys}
      // onSortChange={setSortDescriptor}
    >
      <TableHeader
        columns={
          initialVisibleColumns === "all"
            ? columns
            : columns.filter((col) => initialVisibleColumns.includes(col.uid))
        }
      >
        {(column) => (
          <TableColumn
            key={column.uid}
            align={column.uid === "actions" ? "center" : "start"}
            allowsSorting={column.sortable}
          >
            {column.name}
          </TableColumn>
        )}
      </TableHeader>
      <TableBody
        isLoading={isLoading || isPending ? isLoading || isPending : false}
        loadingContent={<Loader2 className="animate-spin text-primary" />}
        emptyContent={emptyContentMessage}
        items={data}
      >
        {(item) => (
          <TableRow
            key={item.id}
            className="border-b last-of-type:border-0 text-[color:var(--Neutral-800,#454545)] text-sm font-normal leading-[150%]"
          >
            {(columnKey) => (
              <TableCell>{renderCell(item, columnKey)}</TableCell>
            )}
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
