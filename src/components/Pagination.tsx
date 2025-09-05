import { FC } from "react";
import Button, { IButtonProps } from "./Button";
import { LeftLIcon } from "@/icons/LeftLIcon";
import { RightLIcon } from "@/icons/RightLIcon";
import { first, last } from "lodash";

interface PaginationProps {
    page: number;
    totalItems: number;
    itemsPerPage: number;
    onChangePage: (page: number) => void;
}

const PaginationDots: FC = () => {
    return <div className="text-blue-800 self-end">...</div>;
};

const PaginationButton: FC<IButtonProps> = ({ children, ...rest }) => {
    return (
        <Button className="flex items-center justify-center min-w-9 min-h-9" {...rest}>
            {children}
        </Button>
    );
};

const Pagination: FC<PaginationProps> = (props) => {
    const { page, totalItems, itemsPerPage, onChangePage } = props;
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    const getDisplyPages = () => {
        if (totalPages <= 3) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }
        if (page === 1 || page === 2) {
            return [1, 2, 3];
        }
        if (page === totalPages || page === totalPages - 1) {
            return [totalPages - 2, totalPages - 1, totalPages];
        }
        return [page - 1, page, page + 1];
    };
    const pageShows = getDisplyPages();

    return (
        <div className="flex items-center gap-2">
            <PaginationButton onClick={() => onChangePage(page - 1)} disabled={totalPages === 0 || page === 1}>
                <LeftLIcon />
            </PaginationButton>
            {(first(pageShows) ?? 0) > 1 && <PaginationDots />}
            {pageShows.map((pageNum, i) => (
                <PaginationButton
                    variant={pageNum === page ? "primary" : "secondary"}
                    key={i}
                    onClick={() => onChangePage(pageNum)}
                >
                    {pageNum}
                </PaginationButton>
            ))}
            {(last(pageShows) ?? totalPages) < totalPages && <PaginationDots />}
            <PaginationButton onClick={() => onChangePage(page + 1)} disabled={totalPages === 0 || page === totalPages}>
                <RightLIcon />
            </PaginationButton>
        </div>
    );
};

export default Pagination;
