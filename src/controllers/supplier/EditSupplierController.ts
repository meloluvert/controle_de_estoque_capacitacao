import { Request, Response } from "express";
import { EditSupplierService } from "../../services/supplier/EditSupplierService";

class EditSupplierController {
  async handle(request: Request, response: Response) {
    const { supplier_id, name } = request.body;

    const editSupplierService = new EditSupplierService();
    const supplierEdited = await editSupplierService.execute({ supplier_id, name });

    return response.json(supplierEdited);
  }
}

export { EditSupplierController };
