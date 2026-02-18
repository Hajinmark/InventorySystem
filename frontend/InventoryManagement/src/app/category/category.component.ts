import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../services/category.service';
import { IAddCategory, IFetchCategory, IUpdateCategory } from '../models/category';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPlus, faEdit, faTrash, faClose, faFileExcel, faWarning } from '@fortawesome/free-solid-svg-icons';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, NgModel, FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { response } from 'express';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-category',
  imports: [CommonModule, FontAwesomeModule, ReactiveFormsModule, NgxPaginationModule, FormsModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css'
})
export class CategoryComponent implements OnInit {

  // FontAwesome icons
  faTrash = faTrash;
  faEdit = faEdit;
  faPlus = faPlus;
  faClose = faClose;
  faFileExcel = faFileExcel;  
  faWarning = faWarning;

  // List to hold categories
  listCategories : IFetchCategory[] = [];
  categoryList : IFetchCategory[] = [];

  // Modals of category
  isOpenAddCategoryModal : boolean = false;
  isOpenDeleleteCategoryModal : boolean = false;
  isOpenUpdateCategoryModal : boolean = false;

  // Forms
  addCategoryForm! : FormGroup;
  updateCategoryForm! : FormGroup;
  category ! : IAddCategory;
  promptMessage ? : string;
  updateCategory ! : IUpdateCategory;

  // Pagination
  page: number = 1;
  pageSize: number = 10;
  
  // ID to hold
  selectedCategoryId ? : any;
  selectedUpdateCategoryId ? : any;
  searchCategory ? : any;

  constructor(private service : CategoryService, private fb : FormBuilder, private toastr : ToastrService){}

  ngOnInit() {
    this.fethCategories();

    // addCategoryForm initialization
    this.addCategoryForm = this.fb.group({
      categoryName : ['', [Validators.required]],
      description : ['', [Validators.required]]
    });

    this.updateCategoryForm = this.fb.group({
      categoryName : ['', [Validators.required]],
      description : ['', [Validators.required]]
    })
  }

  filterCategoryList()
  {
    this.service.getCategoryByName(this.searchCategory).subscribe({
      next : (response)=>
      {
        this.listCategories = response;
      },
      error : (err) =>
      {
        if(err.status === 400)
          this.fethCategories();
      }
    });
  }

  onHideUpdateCategoryModal()
  {
    this.isOpenUpdateCategoryModal = !this.isOpenUpdateCategoryModal;
  }

  onSubmitUpdateCategory()
  {
    this.updateCategory = this.updateCategoryForm.value;
    this.service.updateCategory(this.selectedUpdateCategoryId, this.updateCategory).subscribe({
      next : () =>
      {
        this.onShowSuccess('Successfully Updated');
        this.onHideUpdateCategoryModal();
        this.fethCategories();
      }
      
    });
  }

  onShowUpdateCategoryModal(category? : IFetchCategory)
  {
    this.isOpenUpdateCategoryModal = !this.isOpenUpdateCategoryModal;
    console.log('Category', category);
    this.selectedUpdateCategoryId = category?.categoryId;
    this.updateCategoryForm.patchValue({
      categoryName: category?.categoryName,
      description: category?.description
    })
  }

  onDeleteCategory()
  {
    this.service.deleteCategory(this.selectedCategoryId).subscribe({
      error : (err) =>
      {
        if(err.status === 200)
        { 
          this.onShowSuccess('Successfully Deleted');
          this.hideDeleteCategoryModal();
          this.fethCategories();
        }
      }
    });
  }

  hideDeleteCategoryModal()
  {
    this.isOpenDeleleteCategoryModal = !this.isOpenDeleleteCategoryModal;
  }

  showDeleteCategoryModal(category? : IFetchCategory)
  {
    this.selectedCategoryId = category?.categoryId;
    this.isOpenDeleleteCategoryModal = !this.isOpenDeleleteCategoryModal;
  }

  downloadExcelCategories()
  {
    this.service.extractCategory().subscribe({
      next : (data :Blob) =>{
        const blob = new Blob([data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'categories.xlsx';
        a.click();
        window.URL.revokeObjectURL(url);

      },
      error: (err) => {
        console.error('Error downloading categories:', err);
      }
    });
  }

  onSubmitAddCategoryForm() 
  {
    this.category = this.addCategoryForm.value;
    if(this.addCategoryForm.valid)
    {
      this.service.createCategory(this.category).subscribe({
        next:(response) =>
        {
          this.onShowSuccess('Successfully Added New Category')
          this.fethCategories();
          this.hideAddCategoryModal();
          this.addCategoryForm.reset();
        },
        error: (err) =>
        {
          if(err.status === 409)
            this.onShowWarning('The category you want to add already exists');
        }
      });
    }
    else if(this.addCategoryForm.get('categoryName')?.invalid || this.addCategoryForm.get('description')?.invalid)
    {
      this.addCategoryForm.markAllAsTouched();
    }
  }

  fethCategories()
  {
    this.service.getAllCategories().subscribe({
      next:(data) =>
      {
        this.listCategories = data;
        //console.log('Categories : ',this.listCategories);
      },
      error: (err) => {
        //console.error('Error fetching categories:', err);
      },
    });
  }

  showAddCategoryModal()
  {
    this.isOpenAddCategoryModal = !this.isOpenAddCategoryModal;
  }

  hideAddCategoryModal()
  {
    this.isOpenAddCategoryModal = !this.isOpenAddCategoryModal;;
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
