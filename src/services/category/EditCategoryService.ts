import prismaClient from "../../prisma";

import type { EditCategoryRequest } from "../../models/interfaces/category/EditCategoryRequest";

class EditCategoryService{
    async execute({name, category_id}:EditCategoryRequest){
        if(category_id == " " || name == " " || !category_id || !name){
            throw new Error("Invalid argument to edit category");
            
        }

        const categoryEdited = await prismaClient.category.update({
            where:{
                id: category_id
            },
            data: {
                name: name
            }

        })

        return categoryEdited
    }
}

export {EditCategoryService}