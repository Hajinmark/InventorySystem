export interface IFetchCategory 
{
    id : number;
    categoryId: string;
    categoryName: string;
    description: string;
}

export interface IAddCategory
{
    categoryName: string;
    description: string;
}

export interface IUpdateCategory
{
    categoryName: string;
    description: string;
}