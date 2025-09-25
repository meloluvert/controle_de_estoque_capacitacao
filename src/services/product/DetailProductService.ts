import prismaClient from "../../prisma";

class DetailProductService {
  async execute(product_id: string) {
    if (!product_id) {
      throw new Error("Product ID is required");
    }

    const product = await prismaClient.product.findUnique({
      where: { id: product_id },
      include: {
        supplier: true
      }
    });
    if (!product) {
      throw new Error("Product not found");
    }

    return product;
  }
}

export { DetailProductService };
