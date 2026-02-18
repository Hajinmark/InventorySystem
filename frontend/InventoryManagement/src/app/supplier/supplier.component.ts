import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgxPaginationModule} from 'ngx-pagination';
import { faTrash, faEdit, faPlus, faClose, faFileExcel, faWarning } from '@fortawesome/free-solid-svg-icons';
import { IAddSupplier, IFetchSupplier, IUpdateSupplier } from '../models/supplier';
import { SupplierService } from '../services/supplier.service';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { CategoryComponent } from '../category/category.component';

@Component({
  selector: 'app-supplier',
  imports: [ReactiveFormsModule, FontAwesomeModule, NgxPaginationModule, CommonModule, FormsModule],
  templateUrl: './supplier.component.html',
  styleUrl: './supplier.component.css'
})
export class SupplierComponent implements OnInit{

  faTrash = faTrash;
  faEdit = faEdit;
  faPlus = faPlus;
  faClose = faClose;
  faFileExcel = faFileExcel;  
  faWarning = faWarning;

  // Load Data
  suppliersList ? : IFetchSupplier[];
  citiesList ? : any[];
  searchCompanyName ! : string;
  // Show and hide modal
  showAddSupplierForm : boolean = false;
  showDeleteSupplierForm : boolean = false;
  showUpdateSupplierForm : boolean = false;

  // Forms
  addSupplierForm! : FormGroup;
  addSupplier! : IAddSupplier;
  updateSupplierForm ! : FormGroup;
  updateSupplier ! : IUpdateSupplier;
  
  // Data
  supplierId ! : string;
  selectedSupplierId ! : string;

  constructor(private service : SupplierService, private fb : FormBuilder, 
    private toastr : ToastrService) {}

  ngOnInit()
  {
    this.onLoadSuppliers();
    this.onLoadCities();

    this.addSupplierForm = this.fb.group({
      companyName :['',[Validators.required]],
      address : ['',[Validators.required]],
      city : ['',[Validators.required]],
      zipCode : ['',[Validators.required]]
    });

    this.updateSupplierForm = this.fb.group({
      companyName :['',[Validators.required]],
      address : ['',[Validators.required]],
      city : ['',[Validators.required]],
      zipCode : ['',[Validators.required]]
    });
  }

  onlyNumbers(event : KeyboardEvent)
  {
    const charCode = event.which ? event.which : event.keyCode;
    if(charCode < 48 || charCode > 57)
      event.preventDefault();
  }

  onSearchCompanyName()
  {
    this.service.loadSearchName(this.searchCompanyName).subscribe({
      next : (response) =>{
        if(this.searchCompanyName)
          this.suppliersList = response;
      },
      error : (err) =>{
        if(err.status === 400)
        {
          this.onLoadSuppliers();
        }
      }
    });
  }

  onSubmitUpdateSupplier()
  {
    this.updateSupplier = this.updateSupplierForm.value;
    this.service.updateSupplier(this.selectedSupplierId, this.updateSupplier).subscribe({
      next : () =>
      {
        this.onHideUpdateSupplier();
        this.toastr.success('Successfully Updated');
        this.onLoadSuppliers();
      }
    })
  }

  onHideUpdateSupplier()
  {
    this.showUpdateSupplierForm = !this.showUpdateSupplierForm;
  }

  onShowUpdateSupplier(supplier : IFetchSupplier)
  {
    
    this.showUpdateSupplierForm = !this.showUpdateSupplierForm;
    this.selectedSupplierId = supplier.supplierId;

    this.updateSupplierForm.patchValue({
      companyName : supplier.companyName,
      address : supplier.address,
      city : supplier.city,
      zipCode : supplier.zipCode
    })

  }

  onDeleteSupplier()
  {
    this.service.setToInactiveSupplier(this.supplierId).subscribe({
      next:(response)=>
      {
        this.hideDeleteSupplierForm();
        this.onLoadSuppliers();
        this.toastr.success('Successfully Deleted');
      }
    });
  }

  onShowDeleteSupplierForm(supplier : IFetchSupplier)
  {
    this.showDeleteSupplierForm = !this.showDeleteSupplierForm;

    if(supplier !== null)
    {
      this.supplierId = supplier.supplierId;
      console.log('Supplier ID ',this.supplierId);
    }
    
  }

  hideDeleteSupplierForm()
  {
    this.showDeleteSupplierForm = !this.showDeleteSupplierForm;
  }

  onAddSupplier()
  {
      //this.addSupplier = this.addSupplierForm.value;
      if(this.addSupplierForm.valid)
      {
        this.service.addSupplier(this.addSupplierForm.value).subscribe({
          next : (data) =>
          {
            this.onHideAddSupplierModal();
            this.onLoadSuppliers();
            this.toastr.success('Successfully Added New Company');
          },
          error : (err) =>
          {
            if(err.status === 409)
            {
              this.toastr.warning('Company name was already exist');
            }
          }
        });
      }
     
  }

  onLoadCities()
  {
    this.service.fetchCities().subscribe({
      next: (data) =>
      {
        this.citiesList = data;
        // console.log('data: ', data);
      }
    });

  }
  onOpenAddSupplierModal()
  {
    this.showAddSupplierForm = !this.showAddSupplierForm;
  }
  
  onHideAddSupplierModal()
  {
    this.showAddSupplierForm = !this.showAddSupplierForm;
  }

  onLoadSuppliers()
  {
    this.service.fetchSuppliers().subscribe({
      next : (data) =>{
        this.suppliersList = data;
      }
    });
  }
  
  onShowSuccess(message : string)
  {
    this.toastr.success(message, 'Success');
  }

  onShowInfo(message : string)
  {
    this.toastr.info(message, 'Info');
  }

  onShowWarning(message : string)
  {
    this.toastr.warning(message, 'Warning');
  }

}
