export interface CartItem
{
    productName : number,
    unitPrice : number,
    quantity : number,
    totalPrice : number
}

export interface OrderDetail
{
    productID : number,
    quantity : number
}

export interface Order
{
   customerID : number,
   shipAddress : string,
   orderDetails : OrderDetail[]
}