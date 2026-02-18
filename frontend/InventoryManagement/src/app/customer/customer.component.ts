import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomerService } from '../services/customer.service';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { response } from 'express';
import { SupplierService } from '../services/supplier.service';
import { faPlus, faEdit, faTrash, faClose, faFileExcel, faWarning } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IAllCustomer, IUpdateCustomer } from '../models/customer';
import { NgxPaginationModule } from 'ngx-pagination';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-customer',
  imports: [CommonModule, ReactiveFormsModule, FormsModule, FontAwesomeModule, NgxPaginationModule],
  templateUrl: './customer.component.html',
  styleUrl: './customer.component.css'
})
export class CustomerComponent implements OnInit{

  // Modals 
  showAddCustomerModal : boolean = false; 
  showDeleteCustomerModal : boolean = false;
  showUpdateCustomerModal : boolean = false;

   // Pagination
  page: number = 1;
  pageSize: number = 10;

  // Forms
  addCustomerForm! : FormGroup;
  updateCustomerForm! : FormGroup

  // List
  cities? : any[];
  customers ? : IAllCustomer[] = [];

  // FontAwesome icons
  faTrash = faTrash;
  faEdit = faEdit;
  faPlus = faPlus;
  faClose = faClose;
  faFileExcel = faFileExcel;  
  faWarning = faWarning;

  // ID
  selectedCustomerCode ! : string;

  // search customer
  customerCode ? : string
  firstName ? : string
  lastName ? : string
  email ? : string
  searchCustomers ? : IAllCustomer[] = [];
  isSearchClicked = false;

  constructor(private service : CustomerService, private fb : FormBuilder, private cityService : SupplierService, private toastr : ToastrService) {}
  ngOnInit(): void {

    this.onLoadCities();
    this.onLoadCustomers();

    this.addCustomerForm = this.fb.group({
      firstName : ['', [Validators.required]],
      lastName : ['', [Validators.required]],
      email : ['', [Validators.required]],
      address : ['', [Validators.required]],
      phoneNumber : ['',[Validators.required, Validators.pattern('^[0-9]*$')]],
      city : ['', [Validators.required]]
    });

    this.updateCustomerForm = this.fb.group({
      firstName : ['', [Validators.required]],
      lastName : ['', [Validators.required]],
      phoneNumber : ['', [Validators.required]],
      address : ['', [Validators.required]],
      city : ['', [Validators.required]]
    });
  }

  resetFields()
  {
    this.addCustomerForm.get('firstName')?.reset();
    this.addCustomerForm.get('lastName')?.reset();
    this.addCustomerForm.get('email')?.reset();
    this.addCustomerForm.get('phoneNumber')?.reset();
    this.addCustomerForm.get('address')?.reset();
    this.addCustomerForm.get('city')?.reset();
  }

  onResetCustomersList()
  {
    this.isSearchClicked = false;
    this.onLoadCustomers();
    this.customerCode = '';
    this.firstName = '';
    this.lastName = '';
    this.email = '';
  }

  onLoadSearchCustomer()
  {
    this.isSearchClicked = true;
    this.service.searchCustomer(this.customerCode, this.firstName, this.lastName, this.email).subscribe({
      next : (response)=>{
        this.customers = response;
      }
    });
  }
  
  onUpdateCustomer()
  {
    if(this.updateCustomerForm.valid)
    {
      this.service.updateCustomer(this.selectedCustomerCode , this.updateCustomerForm.value).subscribe({
      next : (response) =>{
        this.onShowSuccess('Successfully Updated')
        this.showUpdateCustomerModal = false;
      } 
      });
    }
    else
      this.updateCustomerForm.markAllAsTouched();
    
  }

  onShowUpdateCustomerModal(customer : IAllCustomer)
  {
    this.updateCustomerForm = this.fb.group({
      firstName : customer.firstName,
      lastName : customer.lastName,
      phoneNumber : customer.phoneNumber,
      address : customer.address,
      city : customer.city
    });

    this.selectedCustomerCode = customer.customerCode;
    this.showUpdateCustomerModal = !this.showUpdateCustomerModal;
  }

  onHideUpdateCustomerModal()
  {
    this.showUpdateCustomerModal = !this.showUpdateCustomerModal;
  }

  onDeleteCustomer()
  {
    this.service.deleteCustomer(this.selectedCustomerCode).subscribe({
      next : (response) => {
        this.onShowSuccess('Successfully Deleted');
        this.showDeleteCustomerModal = false;
      }
    })

  }

  allowOnlyNumbers(event : any)
  {
    const value = event.target.value.replace(/[^0-9]/g, '');
    this.addCustomerForm.get('phoneNumber')?.setValue(value);
  }

  onLoadCustomers()
  {
    if(this.isSearchClicked)
    {
      this.onLoadSearchCustomer();
      console.log('clicked');
    }
      
    else
    {
      this.service.allCustomer().subscribe({
        next : (response) =>{
          this.customers = response
        }
      });
      console.log('not clicked');
    }
   
  }

  onLoadCities()
  {
    this.cityService.fetchCities().subscribe({
      next : (response) => this.cities = response
    })    
  }

  onAddNewCustomer()
  {
    if(this.addCustomerForm.valid)
    {
      this.service.addCustomer(this.addCustomerForm.value).subscribe({
        next:(response) =>
        {
          this.onShowSuccess('Successfully Added New Customer');
          this.showAddCustomerModal = false;
          this.resetFields();
        }
      });
    }
    else
    {
      this.addCustomerForm.markAllAsTouched();
    }
    
  }

  onHideDeleteModal()
  {
    this.showDeleteCustomerModal = !this.showDeleteCustomerModal;
  }

  onShowDeleteModal(customer : IAllCustomer)
  {
    this.selectedCustomerCode = customer.customerCode;
    this.showDeleteCustomerModal = !this.showDeleteCustomerModal;
  }

  onShowAddModal() 
  {
    this.showAddCustomerModal = !this.showAddCustomerModal;
  }
  
  onHideAddModal()
  {
    this.showAddCustomerModal = false;
    this.resetFields();
  }

  onShowSuccess(message : string)
  {
    this.toastr.success(message, 'Success');
  }
  
}
