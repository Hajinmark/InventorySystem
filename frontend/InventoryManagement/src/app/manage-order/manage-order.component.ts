import { Component, OnInit } from '@angular/core';
import { ManageOrderService } from '../services/manage-order.service';
import { CommonModule, NgForOf } from '@angular/common';
import { IOrderList, IOrdersStatus } from '../models/manage-order';
import { NgxPaginationModule } from 'ngx-pagination';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { faPlus, faEdit, faTrash, faClose, faFileExcel, faWarning, faEye } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-manage-order',
  imports: [CommonModule, NgxPaginationModule, ReactiveFormsModule, FontAwesomeModule, FormsModule],
  templateUrl: './manage-order.component.html',
  styleUrl: './manage-order.component.css'
})
export class ManageOrderComponent implements OnInit{

  // FontAwesome icons
  faEye = faEye;
  faTrash = faTrash;
  faEdit = faEdit;
  faPlus = faPlus;
  faClose = faClose;
  faFileExcel = faFileExcel;  
  faWarning = faWarning;

  customerOrders : IOrderList[] = [];
  pending ? : number;
  completed ? : number;
  process ? : number;
  cancelled ? : number;

  // Pagination
  page: number = 1;
  pageSize: number = 5;

  // Forms
  searchForm ! : FormGroup;
  viewForm ! : FormGroup;
  updateForm !: FormGroup;

  // text
  selectedStatus = 'All';
  selectedOrderID ? : number;
   
  // modals
  showViewModal : boolean = false;
  showUpdateModal : boolean = false;

  isSelectedOrderID ! : number;
  isSelectedProductID ! : number;

  orderDetails = {
      orderNo : '',
      customerName : '',
      orderDate : '',
      status : '',
      item : '',
      price : 0,
      quantity : 0,
      total : 0
  }
  

  constructor(private service : ManageOrderService, private fb : FormBuilder,private toastr : ToastrService) {

  }
  ngOnInit(): void {
    this.onCustomerOrderList();
    this.onDisplayOrdersStatus();
    
    this.searchForm = this.fb.group({
      status : [this.selectedStatus],
      fromDate : [null],
      toDate : [null],
      searchOrder : ['']
    });

    this.updateForm = this.fb.group({
      status : [''],
      remarks : ['']
    });
  }


  onUpdateOrderDetails()
  {
    this.service.updateOrderSDetails(this.updateForm.value, this.isSelectedOrderID, this.isSelectedProductID).subscribe({
      next : (res)=>
      {
        this.onShowSuccess('Successfully Updated');
        this.showUpdateModal = false;
        this.onCustomerOrderList();
      },
      error : (err) =>
      {
        console.log('error ',err);
      }
    })
  }

  onShowSuccess(message : string)
  {
    this.toastr.success(message, 'Success');
  }

  onHideUpdateModal()
  {
    this.showUpdateModal = false;
  }

  onShowUpdateModal(orderID : number, productID : number)
  {
    this.showUpdateModal = !this.showUpdateModal;
    this.isSelectedOrderID = orderID;
    this.isSelectedProductID = productID;
    const order = this.customerOrders.find(x => x.orderID === orderID && x.productID === productID);
    this.updateForm.patchValue({
      status : order?.status,
      remarks : order?.remarks
    })
  }

  onHideViewModal()
  {
    this.showViewModal = !this.showViewModal;
  }

  onShowViewModal(orderID : number)
  {
    this.showViewModal = !this.showViewModal;
    this.selectedOrderID = Number(orderID);

    const details = this.customerOrders.find(x => x.orderID === this.selectedOrderID);

    if(details)
    {
      this.orderDetails.orderNo = details.orderNumber ?? '';
      this.orderDetails.customerName = details.customerName ?? '';
      this.orderDetails.orderDate = details?.orderDate ? details.orderDate.toString()  : '';
      this.orderDetails.status = details?.status ?? '';
      this.orderDetails.item = details?.productName ?? '';
      this.orderDetails.price = details?.unitPrice ?? 0;
      this.orderDetails.quantity = details?.quantity ?? 0;
      this.orderDetails.total = details?.totalPrice ?? 0;
    }
    
  }

  onFilterOrder()
  {
    const status = this.searchForm.get('status')?.value;
    const fromDate = this.searchForm.get('fromDate')?.value;
    const toDate = this.searchForm.get('toDate')?.value;
    const searchOrder = this.searchForm.get('searchOrder')?.value;
    
    this.service.searchOrder(status, fromDate, toDate, searchOrder).subscribe({
      next : (res)=>{
        this.customerOrders = res;
      },
      error : (err) => console.log('Error ',err)
    });
  }

  onCustomerOrderList()
  {
    this.service.orderList().subscribe({
      next: (response) =>{
        this.customerOrders = response;
      }
    })
  }

  onDisplayOrdersStatus()
  {
    this.service.countOrdersStatus().subscribe({
      next : (response) =>{
        this.pending = response[0].pending;
        this.completed = response[0].completed;
        this.process = response[0].processing;
        this.cancelled = response[0].cancelled;
        //console.log('Response ',response);
      }
    });
  }


}
