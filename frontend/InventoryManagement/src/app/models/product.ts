export interface IProducts
{
    id : number,
    productId: string;
    productName: string;
    description: string;
    categoryId: number,
    supplierId: number,
    categoryName: string;
    supplierName: string;
    quantity: number,
    price: number,
    createdAt: Date,
    updatedAt: Date
}

export interface NewProduct
{
    productName : string,
    description : string,
    categoryId : number,
    supplierId : number,
    quantity : number,
    price : number
}

export interface UpdateProduct
{
    productName : string,
    description : string,
    categoryId : number,
    supplierId : number,
    quantity : number,
    price : number
}