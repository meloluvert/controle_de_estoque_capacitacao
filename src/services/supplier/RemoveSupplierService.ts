import prismaClient from "../../prisma";

interface RemoveSupplierRequest {
  supplier_id: string;
}

class RemoveSupplierService {
  async execute({ supplier_id }: RemoveSupplierRequest) {
    if (!supplier_id) {
      throw new Error("Supplier ID is required");
    }

    const supplierDeleted = await prismaClient.supplier.delete({
      where: { id: supplier_id },
      select: {
        id: true,
        name: true
      }
    });

    return supplierDeleted;
  }
}

export { RemoveSupplierService };
