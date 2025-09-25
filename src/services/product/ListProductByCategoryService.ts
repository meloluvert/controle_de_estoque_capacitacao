import prismaClient from "../../prisma";

interface ListProductByIdRequest {
    category_id: string

}

class ListProductByCategoryService{
    async execute({category_id}: ListProductByIdRequest){
        const findProductByCategoryId =  await prismaClient.product.findMany({
            where:{ 
                category_id: category_id
            }
        })

        return findProductByCategoryId
    }
}

export {ListProductByCategoryService}