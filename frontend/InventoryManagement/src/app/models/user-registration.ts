export interface IUserUpdate
{
    username : string,
    email : string,
    //passwordHash : string,
    userProfileDTO : UserProfileUpdate
}

export interface UserProfileUpdate
{
    firstName : string,
    middleName : string,
    lastName : string,
    birthDate : Date,
    gender : string,
    contactNumber : string,
    address : string
}

export interface IUser
{
    username : string,
    email : string,
    passwordHash : string,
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

export interface ListOfUser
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