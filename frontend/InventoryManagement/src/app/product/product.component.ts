import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { IProducts } from '../models/product';
import { CommonModule } from '@angular/common';
import { faTrash, faEdit, faClose, faPlus, faWarning} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgxPaginationModule } from 'ngx-pagination';
import { FormBuilder, FormGroup, FormsModule, Validators, FormControl } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { IFetchCategory } from '../models/category';
import { SupplierService } from '../services/supplier.service';
import { IFetchSupplier } from '../models/supplier';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product',
  imports: [CommonModule, FontAwesomeModule, NgxPaginationModule, FormsModule, ReactiveFormsModule],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent implements OnInit{
  
  faTrash = faTrash;
  faEdit = faEdit;
  faClose = faClose;
  faPlus = faPlus;
  faWarning = faWarning;
  
  // List 
  productList : IProducts[] = [];
  categoryList : IFetchCategory[] = [];
  supplierList : IFetchSupplier[] = [];

  // Forms
  addProductForm ! : FormGroup;
  updateProductForm ! : FormGroup;

  page: number = 1;
  pageSize: number = 10;

  // modal
  showAddModal : boolean = false;
  showDeleteModal : boolean = false;
  showUpdateModal : boolean = false;

  productId ! : string;
  searchProduct : string = '';
  productPrice !: number;

  constructor(private readonly service : ProductService, private readonly supplier_service : SupplierService, private fb : FormBuilder, 
    private toastr : ToastrService) {
  }

  ngOnInit(){
    this.addProductForm = this.fb.group({
      productName : ['', Validators.required],
      description : ['', Validators.required],
      categoryId : ['', Validators.required],
      supplierId : ['', Validators.required],
      quantity : ['', Validators.required],
      price : ['', [Validators.required, Validators.pattern('^[0-9]*$')]]
    });

    this.updateProductForm = this.fb.group({
      productName : ['', Validators.required],
      description : ['', Validators.required],
      categoryId : ['', Validators.required],
      supplierId : ['', Validators.required],
      quantity : ['', Validators.required],
      price : ['', Validators.required],
    });

    this.onLoadProducts();
    //this.onSearchProductsByName();
    this.onLoadCategories();
    this.onLoadSuppliers();
    this.onDecimalPlaces();
  }


  onSearchProductsByName()
  {
    this.service.searchProductByName(this.searchProduct).subscribe({
      next : (data) =>
      {
        this.productList = data;
      },
      error : (err) =>
      {
        this.onLoadProducts();
      }
      
    });
  }

  onUpdateProduct()
  {
    
    if(this.updateProductForm.valid)
    {
      console.log('Product Id : ',this.productId);
      this.service.updateProduct(this.productId, this.updateProductForm.value).subscribe({
        next : (response) =>
        {
          this.toastr.success('Successfully Updated ', response.productName);
          this.showUpdateModal = !this.showUpdateModal;
          this.onLoadProducts();
        },
        error : (err) =>
        {
          if(err.status === 409)
            this.toastr.warning('The product name you entered was already exist');
        }
      })
    }
    else
    {
      console.log('not valid');
    }
  }


  onSetToInactiveProduct()
  {
    this.service.inactiveProduct(this.productId).subscribe({
      next : () => { 
        this.toastr.success('Successfully Deleted');
        this.showDeleteModal = !this.showDeleteModal;
        this.onLoadProducts();
      }
    })
  }

  onHideUpdateModal()
  {
    this.showUpdateModal = false;
  }

  onShowUpdateModal(data : IProducts)
  {

    this.productId = data.productId;
    
    this.updateProductForm.patchValue({
      productName : data.productName,
      description : data.description,
      categoryId : data.categoryId,
      supplierId : data.supplierId,
      quantity : data.quantity,
      price : data.price
    }); 
    
    this.showUpdateModal = !this.showUpdateModal;
  }

  onHideDeleteModal()
  {
    this.showDeleteModal = false;
  }

  onShowDeleteModal(data : IProducts)
  {
    this.productId = data.productId;
    this.showDeleteModal = !this.showDeleteModal;
  }

  onAddNewProduct()
  {

    if(this.addProductForm.valid)
    {
        this.service.addNewProducts(this.addProductForm.value).subscribe({
          next : (response) =>
          {
            this.toastr.success('Successfully Added');
            this.onLoadProducts();
            this.closeAddModal();
          },
          error : (err) =>
          {
            if(err.status === 409)
              this.toastr.warning('Product Already Exist');
          }
        });
    }

    else{
      console.log('Not valid');
    }
   
  }

  onLoadSuppliers()
  {
    this.supplier_service.fetchSuppliers().subscribe({
      next : (data) =>
      {
        this.supplierList = data;
      }
    })
  }

  closeAddModal()
  {
    this.showAddModal = false;
  }

  openAddModal()
  {
    this.showAddModal = !this.showAddModal;
  }
  
  onLoadCategories()
  {
    this.service.fetchCategory().subscribe({
      next : (response) =>{
        this.categoryList = response;
      }
    });
  }

  onLoadProducts()
  {
    this.service.fetchProducts().subscribe({
      next : (response) =>
      {
        this.productList = response;
      },
      error : (err) =>
      {
        console.log('Error: ', err);
      }
    })
  }

  allowNumericDigitsOnlyOnKeyUp(e : any) 
  {		
		  if (!/[0-9]/.test(e.key)) 
        e.preventDefault();
	}

  onDecimalPlaces()
  {
    let priceVal = this.addProductForm.get('price')?.value;
    this.productPrice = priceVal, '.00';
    console.log('Price : ',this.productPrice);
  }
}
