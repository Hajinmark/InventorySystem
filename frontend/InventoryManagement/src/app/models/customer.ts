export interface IAddCustomer
{
    firstName : string,
    lastName : string,
    email : string,
    address : string,
    phoneNumber : string,
    city : string
}

export interface IAllCustomer
{
    customerID : number,
    customerCode : string,
    firstName : string,
    lastName : string,
    fullName : string,
    email : string,
    phoneNumber : string,
    address : string,
    city : string,
    status : boolean
}

export interface IUpdateCustomer
{
  firstName : string,
  lastName : string,
  phoneNumber : string,
  address : string,
  city : string
}



