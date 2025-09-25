import prismaClient from "../../prisma";

class ListSuppliersService {
  async execute() {
    const suppliers = await prismaClient.supplier.findMany({
      select: {
        id: true,
        name: true,
        createdAt: true,
        updatedAt: true
      },
      orderBy: {
        createdAt: "desc"
      }
    });

    return suppliers;
  }
}

export { ListSuppliersService };
