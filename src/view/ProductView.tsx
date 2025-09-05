"use client";

import Pagination from "@/components/Pagination";
import ProductCard from "@/components/ProductCard";
import { ProductListType } from "@/schema/ProductSchema";
import { FC, useState } from "react";

interface ProductViewProps {
    data: ProductListType | null;
}

const ProductView: FC<ProductViewProps> = ({ data }) => {
    const PAGE_SIZE = 20;
    const [page, setPage] = useState<number>(1);
    const start = PAGE_SIZE * (page - 1);
    const end = start + PAGE_SIZE;

    return (
        <div className="flex justify-center">
            {data && (
                <div className="flex grow flex-col gap-4 max-w-[900px]">
                    <Pagination
                        page={page}
                        totalItems={data.total}
                        itemsPerPage={10}
                        onChangePage={(page) => setPage(page)}
                    />

                    <div className="grid grid-cols-3 gap-2">
                        {data.products.slice(start, end).map((row) => {
                            return <ProductCard key={row.id} img={row.thumbnail} title={row.title} />;
                        })}
                    </div>

                    <Pagination
                        page={page}
                        totalItems={data.total}
                        itemsPerPage={10}
                        onChangePage={(page) => setPage(page)}
                    />
                </div>
            )}
        </div>
    );
};

export default ProductView;
