import { FC } from "react";

interface ProductCardProps {
    img: string;
    title: string;
}

const ProductCard: FC<ProductCardProps> = ({ img, title }) => {
    return (
        <div className="border border-gray-800 flex flex-col items-center gap-2 p-2">
            <img src={img} alt={title} width={150} height={150} />
            <div>{title}</div>
        </div>
    );
};

export default ProductCard;
