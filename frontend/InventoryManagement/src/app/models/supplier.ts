export interface IFetchSupplier
{
    id : number;
    supplierId : string,
    companyName : string,
    address : string,
    city : string,
    country : string,
    zipCode : string
}

export interface IAddSupplier
{
    companyName : string,
    address : string,
    city : string,
    zipCode : string
}

export interface IUpdateSupplier
{
    companyName : string,
    address : string,
    city : string,
    zipCode : string
}


