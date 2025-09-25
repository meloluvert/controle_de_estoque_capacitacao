import { Router, Request, Response } from "express";
import multer from 'multer';
import uploadConfig from "./config/multer";

import { AuthUserController } from "./controllers/user/AuthUserController";
import { isAuthenticated } from "./middlewares/isAuthenticated";

import { DetailUserController } from "./controllers/user/DetailUserController";
import { RemoveUserController } from "./controllers/user/RemoveUserController";

import { CreateCategoryController } from "./controllers/category/CreateCategoryController";
import { EditCategoryController } from "./controllers/category/EditCategoryController";
import { ListCategoryController } from "./controllers/category/ListCategoryController";
import { RemoveCategoryController } from "./controllers/category/RemoveCategoryController";

import { CreateProductController } from "./controllers/product/CreateProductController";
import { CreateUserController } from "./controllers/user/CreateUserController";

import { EditProductService } from "./services/product/EditProductService";
import { EditProductController } from "./controllers/product/EditProductController";
import { ListProductByCategoryController } from "./controllers/product/ListProductByCategoryController";
import { ListProductsController } from "./controllers/product/LIstProductsController";
import { RemoveProductController } from "./controllers/product/RemoveProductController";
import { EditSupplierController } from "./controllers/supplier/EditSupplierController";
import { DetailProductController } from "./controllers/product/DetailProductController";

import { CreateSupplierController } from "./controllers/supplier/CreateSupplierController";
import { ListSuppliersController } from "./controllers/supplier/ListSuppliersController";
import { RemoveSupplierController } from "./controllers/supplier/RemoveSupplierController";


const router = Router();
const upload = multer(uploadConfig.upload("./tmp"));

router.get("/test", (request: Request, response: Response) => {
    return response.json({ ok: true });
});

// User Routes
router.post('/user', new CreateUserController().handle);
router.post('/session', new AuthUserController().handle);
router.get('/me', isAuthenticated, new DetailUserController().handle);
router.delete('/user/remove', new RemoveUserController().handle);

// Category Routes
router.post("/category", isAuthenticated, new CreateCategoryController().handle);
router.put("/category/edit", isAuthenticated, new EditCategoryController().handle);
router.get("/category/all", isAuthenticated, new ListCategoryController().handle);
router.delete("/category/remove", isAuthenticated, new RemoveCategoryController().handle)

// Product Routes
router.post("/product", isAuthenticated, upload.single("file"), new CreateProductController().handle);
router.put("/product/edit", isAuthenticated, upload.single("file"), new EditProductController().handle)
router.get("/product", isAuthenticated, new ListProductByCategoryController().handle)
router.get("/products", isAuthenticated, new ListProductsController().handle)
router.delete("/product/remove", isAuthenticated, new RemoveProductController().handle)
router.get("/product/:id", isAuthenticated, new DetailProductController().handle);

//suppplier

router.post("/supplier", isAuthenticated, new CreateSupplierController().handle);
router.get("/suppliers", isAuthenticated, new ListSuppliersController().handle);
router.put("/supplier/edit", isAuthenticated, new EditSupplierController().handle);
router.delete("/supplier/remove", isAuthenticated, new RemoveSupplierController().handle);

export { router };