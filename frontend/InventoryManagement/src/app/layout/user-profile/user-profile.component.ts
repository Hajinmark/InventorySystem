import { Component, OnInit, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faUserCircle } from '@fortawesome/free-solid-svg-icons';
import { UserprofileService } from '../../services/userprofile.service';
import { CommonModule, formatDate } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IUserDetails } from '../../models/userprofile';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-user-profile',
  imports: [FontAwesomeModule, CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css'
})
export class UserProfileComponent implements OnInit {

  faUserCircle = faUserCircle;
  
  userLoggedIn ! : string;
  userProfile! : FormGroup
  userDetails : IUserDetails[] = [];

  //basic Info
  fullName ? : string;
  email ? : string;

  isButtonVisible : boolean = false;

  constructor(private service : UserprofileService, private fb : FormBuilder, private route : ActivatedRoute)
  {
    
  }
  toastr = inject(ToastrService);

  ngOnInit(): void {
    this.getUsername();
    this.DisplayUserDetails();
    this.initForm();
  }

  initForm()
  {
    this.userProfile = this.fb.group({
        firstName : ['',[Validators.required]],
        middleName : ['',[Validators.required]],
        lastName: ['',[Validators.required]],
        birthDate : ['',[Validators.required]],
        gender : ['',[Validators.required]],
        contactNumber : ['',[Validators.required]],
        address : ['',[Validators.required]]
    });
  }

  onUpdateUserProfile()
  {
    if(this.userProfile.valid)
    {
      const data = this.userProfile.value;
      this.service.UserUpdate(data, this.userLoggedIn).subscribe({
        next: (res) =>
        {
          this.onShowSuccess('Successfully updated your profile');
        },
        error: (err) =>
        {
          alert(JSON.stringify(err));
        }
      });
    }
  }
  
  onEditProfile()
  {
    this.isButtonVisible = true;
  }

  onCancel()
  {
    this.isButtonVisible = false;
  }

  getUsername()
  {
    this.userLoggedIn = this.route.snapshot.paramMap.get('username') ?? "";
  }

  DisplayUserDetails()
  {
    this.service.UserDetails(this.userLoggedIn).subscribe({
      next : (response) =>{
        this.userDetails = response;
        this.fullName = this.userDetails[0].firstName + " " + this.userDetails[0].middleName + " " + this.userDetails[0].lastName
        this.email = this.userDetails[0].email;

        this.userProfile.patchValue({
          firstName : this.userDetails[0].firstName,
          middleName : this.userDetails[0].middleName,
          lastName : this.userDetails[0].lastName,
          birthDate : formatDate(this.userDetails[0].birthDate, 'yyyy-MM-dd', 'en-US'),
          gender : this.userDetails[0].gender,
          contactNumber : this.userDetails[0].contactNumber,
          address : this.userDetails[0].address
        });
      }
    })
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
