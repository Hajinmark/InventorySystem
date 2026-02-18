export interface IOrderList
{
    orderID : number,
    orderNumber : string,
    customerID : number,
    customerName : string,
    productID : number,
    productName : string,
    quantity : number,
    unitPrice : number,
    totalPrice : number,
    totalAmount : number,
    status : string,
    orderDate : Date,
    remarks : string
}

export interface IOrdersStatus
{
    pending : number,
    processing : number,
    completed : number,
    cancelled : number
}

export interface IUpdatOrderDetails
{
    status : string,
    remarks : string
}