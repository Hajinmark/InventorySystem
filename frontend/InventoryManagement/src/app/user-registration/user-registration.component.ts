import { Component, inject, OnInit } from '@angular/core';
import { ListOfUser } from '../models/user-registration';
import { UserRegistrationService } from '../services/user-registration.service';
import { CommonModule, formatDate } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEdit, faEye } from '@fortawesome/free-solid-svg-icons';
import { NgxPaginationModule } from 'ngx-pagination';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { format } from 'node:path';
import { first } from 'rxjs';
import { interval } from 'rxjs';

@Component({
  selector: 'app-user-registration',
  imports: [CommonModule, FontAwesomeModule, NgxPaginationModule, ReactiveFormsModule, FormsModule],
  templateUrl: './user-registration.component.html',
  styleUrl: './user-registration.component.css'
})
export class UserRegistrationComponent implements OnInit{

  userList : ListOfUser[] = [];

  faEye = faEye;
  faEdit = faEdit;
  page: number = 1;
  pageSize: number = 10;

  isReadOnly : boolean = true;

  UserRegistrationForm ! : FormGroup
  UserUpdateRegistrationForm ! : FormGroup;
  searchForm ! : FormGroup;

  displayUserModal : boolean = false;
  displayUpdateModal : boolean = false;
  displayViewModal : boolean = false;
  selectedUser ! : string;

  isClickedView : boolean = false;
  
  service = inject(UserRegistrationService);
  fb = inject(FormBuilder);
  toastr = inject(ToastrService);

  ngOnInit(): void {
    this.LoadUsersList();
    this.initForm();
  }

  initForm()
  {
    this.UserRegistrationForm = this.fb.group({
      username : ['', [Validators.required, Validators.minLength(3)]],
      email : ['',[Validators.required, Validators.minLength(3)]],
      passwordHash : ['',[Validators.required, Validators.minLength(8)]],

      userProfileDTO : this.fb.group({
        firstName : ['',[Validators.required]],
        middleName : ['',[Validators.required]],
        lastName: ['',[Validators.required]],
        birthDate : ['',[Validators.required]],
        gender : ['',[Validators.required]],
        contactNumber : ['',[Validators.required]],
        address : ['',[Validators.required]]
      })
    });


    this.UserUpdateRegistrationForm = this.fb.group({
      username : ['', [Validators.required, Validators.minLength(3)]],
      email : ['',[Validators.required, Validators.minLength(3)]],
      isActive : [true,[Validators.required]],
      userProfileDTO : this.fb.group({
        firstName : ['',[Validators.required]],
        middleName : ['',[Validators.required]],
        lastName: ['',[Validators.required]],
        birthDate : ['',[Validators.required]],
        gender : ['',[Validators.required]],
        contactNumber : ['',[Validators.required]],
        address : ['',[Validators.required]]
      })
    });

    this.searchForm = this.fb.group({
      username : [''],
      firstName : [''],
      lastName : [''],
      email : ['']
    });
  }
  
  onSearchUsers()
  {
    const username = this.searchForm.get('username')?.value;
    const firstName = this.searchForm.get('firstName')?.value;
    const lastName = this.searchForm.get('lastName')?.value;
    const email = this.searchForm.get('email')?.value;

    this.service.filterUsers(username, firstName, lastName, email).subscribe({
      next : (res) =>{
        this.userList = res
        console.log(res);
      }
    });
  }
  onHideViewModal()
  {
    this.displayViewModal = !this.displayViewModal;
  }

  onShowDisplayViewModal(username : string)
  {
    this.displayViewModal = !this.displayViewModal;

    const data = this.userList.find(x => x.username == username); 
    this.selectedUser = data!.username;

    const userData  = {
      username : data?.username,
      email : data?.email,

      userProfileDTO :{
        firstName : data?.firstName,
        middleName : data?.middleName,
        lastName : data?.lastName,
        birthDate : formatDate(data!.birthDate,'yyyy-MM-dd','en-US'),
        gender : data?.gender,
        contactNumber : data?.contactNumber,
        address : data?.address
      }
    }
    
    this.UserUpdateRegistrationForm.patchValue(userData);

    this.isClickedView =  true;
   
    this.onViewDetails(this.isClickedView);
  }

  onViewDetails(view : boolean)
  {
    if(view)
    {
      this.UserUpdateRegistrationForm.get('username')?.disable();
      this.UserUpdateRegistrationForm.get('email')?.disable();
      this.UserUpdateRegistrationForm.get('userProfileDTO.firstName')?.disable();
      
      this.UserUpdateRegistrationForm.get('userProfileDTO.middleName')?.disable();
      this.UserUpdateRegistrationForm.get('userProfileDTO.lastName')?.disable();
      this.UserUpdateRegistrationForm.get('userProfileDTO.birthDate')?.disable();
      this.UserUpdateRegistrationForm.get('userProfileDTO.gender')?.disable();
      this.UserUpdateRegistrationForm.get('userProfileDTO.contactNumber')?.disable();
      this.UserUpdateRegistrationForm.get('userProfileDTO.address')?.disable();
    }
  }

  
  onUpdateUserInfo()
  {
    const data = this.UserUpdateRegistrationForm.value;
    const source = interval(2000);
    
    if(this.UserUpdateRegistrationForm.valid)
    {
      this.service.UpdateUserDetails(data,this.selectedUser).subscribe({
        next : (response)=>
        {
          this.onShowSuccess("Successfully Update");
          this.displayUpdateModal = !this.displayUpdateModal;
          this.LoadUsersList();
        }
      });
    }
  }

  onHideUpdate()
  {
    this.displayUpdateModal = !this.displayUpdateModal;
  }
  onShowUpdate(username ?: string)
  {
    const data = this.userList.find(x => x.username == username); 
    this.selectedUser = data!.username;

    const userData  = {
      username : data?.username,
      email : data?.email,
      isActive : data?.status,
      userProfileDTO :{
        firstName : data?.firstName,
        middleName : data?.middleName,
        lastName : data?.lastName,
        birthDate : formatDate(data!.birthDate,'yyyy-MM-dd','en-US'),
        gender : data?.gender,
        contactNumber : data?.contactNumber,
        address : data?.address
      }
    }
    
    this.UserUpdateRegistrationForm.patchValue(userData);
    this.displayUpdateModal = !this.displayUpdateModal;
  }

  addNewUser()
  {
    if(this.UserRegistrationForm.valid)
    {
      let userInfo = this.UserRegistrationForm.value;
      console.log('Data ',JSON.stringify(userInfo));
      this.service.CreateNewUser(userInfo).subscribe({
        next: (response)=>
        {
          this.onShowSuccess("Successfully Added New User");
          this.LoadUsersList();
        },
        error: (err)=>{
          this.onShowError(err.message);
        }
      });
    }
    else
    {
      if(this.UserRegistrationForm.get('passwordHash')?.errors?.['minlength'])
        this.onShowError("Password must be 8 characters length");

      if(this.UserRegistrationForm.get('username')?.errors?.['minlength'])
        this.onShowError("Username must be 3 characters length");

      if(this.UserRegistrationForm.get('email')?.errors?.['minlength'])
        this.onShowError("Email must be 3 characters length");
      
      else if(!this.UserRegistrationForm.valid)
        this.onShowError("Fill out all of the required fields");

      this.UserRegistrationForm.markAllAsTouched();
    }
  }

  showAddUserModal()
  {
    this.displayUserModal = !this.displayUserModal;
  }
  
  LoadUsersList()
  {
    this.service.FetchUserDetails().subscribe({
      next : (response) =>{
        this.userList = response;
      }
    });
  }

  onShowSuccess(message : string)
  {
    this.toastr.success(message, 'Success');
  }

  onShowError(message : string)
  {
    this.toastr.warning(message, 'Warning');
  }
}
