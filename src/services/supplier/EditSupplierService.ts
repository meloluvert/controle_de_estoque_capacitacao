import prismaClient from "../../prisma";

interface EditSupplierRequest {
  supplier_id: string;
  name: string;
}

class EditSupplierService {
  async execute({ supplier_id, name }: EditSupplierRequest) {
    if (!supplier_id) {
      throw new Error("Supplier ID is required");
    }
    if (!name || name.trim() === "") {
      throw new Error("Invalid supplier name");
    }

    const supplierEdited = await prismaClient.supplier.update({
      where: { id: supplier_id },
      data: { name },
      select: {
        id: true,
        name: true,
        updatedAt: true
      }
    });

    return supplierEdited;
  }
}

export { EditSupplierService };
