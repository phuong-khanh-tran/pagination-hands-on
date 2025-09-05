import { z } from "zod"

export const Product = z.object({
    id: z.number(),
    title: z.string(),
    thumbnail: z.string()
})
export type ProductType = z.infer<typeof Product>

export const ProductList = z.object({
    products: z.array(Product),
    total: z.number(),
    limit: z.number()
})

export type ProductListType = z.infer<typeof ProductList>


