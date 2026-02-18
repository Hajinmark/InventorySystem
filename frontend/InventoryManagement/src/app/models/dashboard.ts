export interface IInventoryStatistics
{
    totalOrders: number,
    totalProducts : number,
    totalStocks : number,
    totalCustomers : number
}

export interface IRecentOrders
{
    orderNo : string,
    customerName : string,
    orderDate : Date
    status : string,
    total : number
}

export interface ITopCustomers
{
    customerName: string,
    orderCount : number
}

export interface ITopOrders
{
    productName: string,
    orderCount : number
}