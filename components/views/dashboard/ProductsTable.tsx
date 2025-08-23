"use client";
import React, { useRef, useState } from "react";
import ReusableDataTable from "@/components/ui/data-table";
import { Chip, Button } from "@heroui/react";
import { EllipsisVertical, Link } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CSVLink } from "react-csv";
import Image from "next/image";
import CreateModal from "@/components/shared/modals/CreateModal";
import CreateProduct from "@/components/forms/CreateProduct";
import { useProductsQuery } from "@/hooks/products/useProductsQuery";
import { useProductMutations } from "@/hooks/products/useProductMutations";
import DeleteModal from "@/components/shared/modals/DeleteModal";
import { useRouter } from "next/navigation";

const columns = [
  { name: "Product Name", uid: "name", sortable: true },
  { name: "Sku", uid: "sku", sortable: true },
  { name: "Price", uid: "price", sortable: true },
  { name: "Rating", uid: "rating_average", sortable: true },
  { name: "Status", uid: "status", sortable: true },
  { name: "Variants", uid: "variants", sortable: true },
  { name: "Created At", uid: "createdAt", sortable: true },
  { name: "Actions", uid: "actions" },
];

// Hoist to a module-level constant so it doesn't create a new reference each render
const STATUS_MAP = {
  AVAILABLE: { color: "success", label: "Available" },
  OUT_OF_STOCK: { color: "danger", label: "Out of stock" },
  DISCONTINUED: { color: "warning", label: "Discontinued" },
} as const;

type ProductWithStatus = Product & { status?: keyof typeof STATUS_MAP };

const ProductsTable = () => {
  const [page, setPage] = React.useState(1);
  const [limit, setLimit] = React.useState(10); // Or get from table's onRowsPerPageChange
  const [search, setSearch] = React.useState("");
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const csvLink = useRef<
    CSVLink & HTMLAnchorElement & { link: HTMLAnchorElement }
  >(null);

  const router = useRouter();

  const { data, isLoading, isError } = useProductsQuery<ProductsResponse>({
    searchParams: { page, limit, search },
  });

  const { deleteProduct, isDeletingProduct } = useProductMutations({
    setError: undefined,
  });

  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const renderCell = React.useCallback(
    (product: Product, columnKey: React.Key) => {
      const cellValue = product[columnKey as keyof Product];

      switch (columnKey) {
        case "name":
          return (
            <div className="flex items-center gap-2">
              <Image
                src={product.images?.length > 0 ? product.images[0] : ""}
                alt={product.name ?? ""}
                width={42}
                height={42}
                className="rounded-full object-contain"
              />
              <div className="flex flex-col gap-1">
                <span className="text-primary">{product.sku}</span>

                <p className=""> {product.name}</p>
              </div>
            </div>
          );
        case "price":
          return <div className="">${product.price.toFixed(2)}</div>;
        case "rating_average":
          return (
            <Chip
              color={
                product.rating_average >= 4
                  ? "success"
                  : product.rating_average >= 2
                  ? "warning"
                  : "danger"
              }
              size="sm"
              variant="flat"
            >
              {product.rating_average}
            </Chip>
          );
        case "variants":
          return (
            <div className="flex items-center gap-2">
              {product.variants?.map((variant) => (
                <Chip key={variant.id} size="sm" variant="flat">
                  {variant?.attributes?.length > 0
                    ? variant?.attributes?.map((attr) => {
                        return `${attr.name}: ${attr.value}`;
                      })
                    : "No Attributes"}
                </Chip>
              ))}
            </div>
          );
        case "createdAt":
          return (
            <div className="">
              {`${new Date(product.createdAt).toLocaleDateString()} ${new Date(
                product.createdAt
              ).toLocaleTimeString()}`}
            </div>
          );
        case "status": {
          const statusKey = (product as ProductWithStatus).status;
          return (
            <Chip
              variant="flat"
              color={
                statusKey
                  ? (STATUS_MAP[statusKey]?.color as
                      | "default"
                      | "primary"
                      | "secondary"
                      | "success"
                      | "warning"
                      | "danger"
                      | undefined)
                  : undefined
              }
              className=""
            >
              {statusKey ? STATUS_MAP[statusKey]?.label : "—"}
            </Chip>
          );
        }
        case "actions":
          return (
            <div className="relative flex justify-end items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <EllipsisVertical className="h-4 w-4 cursor-pointer" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem
                    className="cursor-pointer"
                    onClick={() => {
                      router.push(`/products/edit/${product.id}`);
                    }}
                  >
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="cursor-pointer"
                    onClick={() => {
                      setSelectedId(product.id);
                      setOpenDeleteModal(true);
                    }}
                  >
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          );
        default:
          if (typeof cellValue === "string" || typeof cellValue === "number") {
            return <div className="">{cellValue}</div>;
          }

          if (Array.isArray(cellValue)) {
            const items = cellValue as Array<unknown>;
            const text = items
              .map((item) => {
                if (typeof item === "string" || typeof item === "number") {
                  return String(item);
                }
                if (
                  item &&
                  typeof item === "object" &&
                  "name" in (item as Record<string, unknown>)
                ) {
                  return String((item as Record<string, unknown>).name);
                }
                return null;
              })
              .filter(
                (v): v is string => v !== null && v !== undefined && v !== ""
              )
              .join(", ");
            return <div className="">{text || "—"}</div>;
          }

          return <div className="">—</div>;
      }
    },
    []
  );

  if (isError) {
    return (
      <div className="text-center p-4">
        Failed to load products. Please try again later.
      </div>
    );
  }

  const onExport = () => {
    console.log("Export triggered");
    csvLink.current?.link.click();
  };

  return (
    <>
      <CreateModal
        isOpen={isCreateModalOpen}
        onClose={() => setCreateModalOpen(false)}
        title="Create Product"
        description="Fill in the form below to create a new product."
        trigger={
          <Button onClick={() => setCreateModalOpen(true)} className="hidden">
            Add New
          </Button>
        }
      >
        <CreateProduct />
      </CreateModal>

      <DeleteModal
        title="Delete Product"
        description="Are you sure you want to delete this product?"
        isLoading={isDeletingProduct}
        isOpen={openDeleteModal}
        onClose={() => setOpenDeleteModal(false)}
        onConfirm={() => {
          deleteProduct(selectedId as string);
          setOpenDeleteModal(false);
          setSelectedId(null);
        }}
      />
      <ReusableDataTable
        isLoading={isLoading}
        data={data?.data ?? []}
        page={data?.pagination?.page ?? 1}
        setPage={setPage}
        setSearch={setSearch}
        totalPages={data?.pagination?.total_pages ?? 1}
        limit={data?.pagination?.limit ?? 10}
        setLimit={setLimit}
        totalItems={data?.pagination?.results ?? 0}
        emptyContentMessage="No products found"
        columns={columns}
        renderCell={renderCell}
        searchKey="name"
        onAddNew={() => setCreateModalOpen(true)}
        onExport={onExport}
        initialVisibleColumns={"all"}
        totalItemsLabel="products"
        searchPlaceholder="Search by product name..."
      />
      <CSVLink
        data={data?.data ?? []}
        filename="products.csv"
        className="hidden"
        ref={csvLink}
        target="_blank"
      />
    </>
  );
};

export default ProductsTable;
