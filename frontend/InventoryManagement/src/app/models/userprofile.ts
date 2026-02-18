export interface IUserDetails
{
    username: string,
    email: string,
    firstName: string,
    middleName: string,
    lastName: string,
    birthDate : Date,
    gender: string,
    contactNumber: string,
    address: string,
    createdAt: Date,
    status : boolean
}

export interface IUserUpdate
{
    username : string,
    email : string,
    userProfileDTO : UserProfile
}

export interface UserProfile
{
    firstName : string,
    middleName : string,
    lastName : string,
    birthDate : Date,
    gender : string,
    contactNumber : string,
    address : string
}