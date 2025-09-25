import prismaClient from "../../prisma";

interface SupplierRequest {
  name: string;
}

class CreateSupplierService {
  async execute({ name }: SupplierRequest) {
    if (!name || name.trim() === "") {
      throw new Error("Invalid supplier name");
    }

    const supplier = await prismaClient.supplier.create({
      data: { name },
      select: {
        id: true,
        name: true,
        createdAt: true
      }
    });

    return supplier;
  }
}

export { CreateSupplierService };
