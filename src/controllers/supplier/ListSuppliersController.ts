import { Request, Response } from "express";
import { ListSuppliersService } from "../../services/supplier/ListSuppliersService";

class ListSuppliersController {
  async handle(req: Request, res: Response) {
    const listSuppliersService = new ListSuppliersService();
    const suppliers = await listSuppliersService.execute();

    return res.json(suppliers);
  }
}

export { ListSuppliersController };
