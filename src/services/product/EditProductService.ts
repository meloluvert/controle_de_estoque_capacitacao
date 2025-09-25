import prismaClient from "../../prisma";

import type { EditProductRequest } from "../../models/interfaces/product/EditProductRequest";
class EditProductService {
  async execute({
    name,
    price,
    description,
    banner,
    product_id,
    amount,
  }: EditProductRequest) {
    const productEdited = await prismaClient.product.update({
      where: {
        id: product_id,
      },
      data: {
        name: name,
        price: price,
        amount: Number(amount),
        banner: banner,
        description: description,
      },
    });

    return productEdited;
  }
}

export { EditProductService };
