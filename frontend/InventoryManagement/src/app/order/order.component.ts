import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';
import { CustomerService } from '../services/customer.service';
import { OrderService } from '../services/order.service';
import { IAllCustomer } from '../models/customer';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IProducts } from '../models/product';
import { ToastrService } from 'ngx-toastr';
import { CartItem } from '../models/order';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPlus, faEdit, faTrash, faClose, faFileExcel, faWarning } from '@fortawesome/free-solid-svg-icons';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-order',
  imports: [CommonModule, ReactiveFormsModule, FormsModule, FontAwesomeModule, NgxPaginationModule],
  templateUrl: './order.component.html',
  styleUrl: './order.component.css'
})
export class OrderComponent implements OnInit{
  
  // FontAwesome icons
  faTrash = faTrash;
  faEdit = faEdit;
  faPlus = faPlus;
  faClose = faClose;
  faFileExcel = faFileExcel;  
  faWarning = faWarning;

  // Pagination
  page: number = 1;
  pageSize: number = 10;

  // modal
  isOrderOpen : boolean = false;
  showRemoveOrder : boolean  = false;
  showUpdateOrder : boolean = false;

  // text
  showTotalPrice : boolean = false;
  subTotal ! : number;
  vat ! : number;
  isDisabled : boolean = false;
  isItemSelected : boolean = false;
  selectedProductID ! : number;
  totalPrice ? : number;
  selectedOrderID ? : number;
  isSelectItemDisabled : boolean = true;

  // list
  customers : IAllCustomer[] = [];
  products : IProducts[] = [];
  orders : any[] = [];
  cartItems : CartItem[] = [];

  // forms
  customerForm! : FormGroup;
  orderForm! : FormGroup;
  updateOrderForm! : FormGroup;
  

  constructor(private service : OrderService, private fb : FormBuilder, private toastr : ToastrService) {}
  
  ngOnInit() 
  {
    this.onFetchCustomers();
    this.onFetchProduct();
    
    this.customerForm = this.fb.group({
     customerID : ['', [Validators.required]],
     phoneNumber : ['',[Validators.required]],
     email : ['',[Validators.required]],
     address : ['',[Validators.required]]
    });

    this.orderForm = this.fb.group({
      productName : ['', [Validators.required]],
      unitPrice : [0],
      quantity : [0,[Validators.required, Validators.min(1)]],
      totalPrice : [0]
    });

    this.updateOrderForm = this.fb.group({
      productName : [{value: '', disabled: true}],
      unitPrice : [{value : 0, disabled: true}],
      quantity : [0,[Validators.required, Validators.min(1)]],
      totalPrice : [0]
    })

    //this.getTotalPrice();
    this.onOrderedItems();
  }

  onShowUpdateOrder(productID : number)
  {
    this.showUpdateOrder = !this.showUpdateOrder;
    const order = this.orders.find(p => p.productName === productID);
    this.selectedOrderID = productID;

    this.updateOrderForm.patchValue({
      productName : order.productName,
      unitPrice : order.unitPrice,
      quantity : order.quantity,
      totalPrice : order.totalPrice
    });
  }

  onSubmitUpdateOrder()
  {
    const orders = JSON.parse(localStorage.getItem('Orders') || '[]');

    const index = orders.findIndex((o: any) => o.productName === this.selectedOrderID);

    if(index !== -1)
    {
      orders[index] = this.updateOrderForm.getRawValue();
      localStorage.setItem('Orders', JSON.stringify(orders));
      this.onShowSuccess('Successfully updated your order');
      this.showUpdateOrder = false;
      this.onOrderedItems();
    }
  } 

  onRemoveOrderById(productID : number)
  {
    if(productID)
    {
      const products = JSON.parse(localStorage.getItem('Orders') || '[]');
      const updatedProducts = products.filter((item : any) => Number(item.productName) !== Number(productID));

      localStorage.setItem('Orders',JSON.stringify(updatedProducts));
      
      this.onShowSuccess('Successfully removed this item in your cart');
      this.showRemoveOrder = false;
      this.onOrderedItems();
    }
  }

  onHideUpdateOrder()
  {
    this.showUpdateOrder = false;
  }

  onHideRemoveOrderModal()
  {
    this.showRemoveOrder = false;
  }

  onShowRemoveOrderModal(productID : number)
  {
    this.showRemoveOrder = !this.showRemoveOrder;
    this.selectedProductID = productID;
  }
  
  onPlaceOrder()
  {
    if(!this.customerForm.valid)
    {
      this.onShowError("Select your customer");
      this.customerForm.markAllAsTouched();
    }

    if(this.orders.length === 0)
    {
      if(!this.orderForm.valid)
      {
        this.onShowError("Select an item to order");
        this.orderForm.markAllAsTouched(); 
      } 
    }

    const customerID = this.customers.find(c => c.customerID === Number(this.customerForm.value.customerID))
    const shipAddress = customerID?.address ?? '';

    this.service.onAddOrder(Number(customerID?.customerID), shipAddress).subscribe({
      next: res => {
        this.onShowSuccess('Your orders have been submitted');
        localStorage.removeItem('Orders');
        location.reload();
      },
      error: err => {
        console.error('Failed to submit order', err);
      }
    });
    
  }

  getTotalAmount() : number
  {
    const totalAmount = this.subTotal + this.vat;
    return totalAmount;
  } 

  getVAT() : number
  {
    //return this.vat = this.subTotal * 0.12;
    const vat = this.subTotal * 0.12;
    const rounded = Number(vat.toFixed(2));
    return this.vat = rounded;
  }

  getSubTotal() : number
  {
    return this.subTotal = this.orders.reduce((sum, item) => sum + item.totalPrice, 0);
  }

  getCart() : CartItem[]
  {
    const cart = JSON.parse(localStorage.getItem('Orders') || '[]');
    
     return cart.map((item: any) => ({
      productName: Number(item.productID),
      unitPrice: Number(item.unitPrice),
      quantity: Number(item.quantity),
      totalPrice: Number(item.totalPrice)
    }));
  }

  getItemName(product_id : number) 
  {
    const item = this.products.find(i => Number(i.id) === Number(product_id));
    return item?.productName;
  }

  onOrderedItems()
  {
    //const orderedItems = localStorage.getItem('Orders');
    const data = JSON.parse(localStorage.getItem('Orders') || '[]');
    this.orders = Array.isArray(data) ? data : [data];
  }

  onReset()
  {
    localStorage.removeItem('Orders');
    this.onOrderedItems();
  }
  
  onSubmitOrder()
  {
    if (!this.orderForm.valid)
    {
      this.orderForm.markAllAsTouched();
      return;
    } 

    const storedOrders: any[] =
      JSON.parse(localStorage.getItem('Orders') || '[]');
    const ordersArray = Array.isArray(storedOrders) ? storedOrders : [];
    const product = this.products.find(p => Number(p.id) === Number(this.orderForm.get('productName')?.value))

    const orderedItems = JSON.parse(localStorage.getItem('Orders') || '[]');

    const isOrderedExist = orderedItems
      .find((x: { productName: number; }) => Number(x.productName) === Number(this.orderForm.get('productName')?.value));

    if(Number(this.orderForm.get('quantity')?.value) > Number(product?.quantity))
      this.onShowError('You’ve reached the maximum allowed quantity for this item.');

    if(isOrderedExist)
      this.onShowError('This item is already in your cart.');

    else
    {
      const newOrder = this.orderForm.getRawValue();
      ordersArray.push(newOrder);

      localStorage.setItem('Orders', JSON.stringify(ordersArray));
      this.orders = ordersArray;

      this.onShowSuccess('Successfully added this item in your cart');
      this.orderForm.reset();
      this.isOrderOpen = false;
    }
  }

  onShowError(message : string)
  {
    this.toastr.warning(message, 'Warning');
  }

  onShowSuccess(message : string)
  {
    this.toastr.success(message, 'Success');
  }

  defaultTotalPrice(quantity : number, price : number) : number
  {
    return quantity * price;
  }

  computeTotalPrice(form : FormGroup) : number
  {
    form.get('quantity')?.valueChanges.subscribe(quantity => 
    {
      const price = form.get('unitPrice')?.value || 0;
      this.totalPrice = price * quantity
      form.get('totalPrice')?.setValue(this.totalPrice);
    });

    return this.totalPrice!;
  }

  getTotalPrice()
  {
    this.orderForm.get('quantity')?.valueChanges.subscribe(quantity => 
    {
      const price = this.orderForm.get('unitPrice')?.value || 0;
      this.totalPrice = price * quantity
      this.orderForm.get('totalPrice')?.setValue(this.totalPrice);
    });
  }

  onSelectedItem()
  {
    this.orderForm.get('quantity')?.setValue(0);

    let item = this.orderForm.value.productName;
    let selected = this.products.find(o => o.id == item);

    if(selected)
    {
      this.orderForm.patchValue({
        unitPrice : selected.price
      });

      this.isItemSelected = true;
      this.orderForm.get('unitPrice')?.disable();
    }

  }

  onFetchProduct()
  {
    this.service.onDisplayProducts().subscribe({
      next : (res) => 
      {
        this.products = res
      }
    });
  }

  onSelectedCustomer()
  {
    let customerID = this.customerForm.value.customerID;
    let selected = this.customers.find(c => c.customerID == customerID)
    
    if(selected)
    {
      this.customerForm.patchValue({
        phoneNumber : selected.phoneNumber,
        email : selected.email,
        address : selected.address
      });

      this.isDisabled = true;
      
      if(this.isDisabled === true)
      {
        this.customerForm.get('phoneNumber')?.disable();
        this.customerForm.get('email')?.disable();
        this.customerForm.get('address')?.disable();
      }
      
    }
  }

  onFetchCustomers()
  {
    this.service.onDisplayCustomers().subscribe({
      next : (res) =>{
        this.customers = res
      }
    });
  }

  onShowOrder() 
  {
    this.isOrderOpen = !this.isOrderOpen;
  }

  onHideOrder()
  {
    this.isOrderOpen = false;
  }

}
