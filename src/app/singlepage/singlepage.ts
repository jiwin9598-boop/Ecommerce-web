import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Api } from '../api';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-singlepage',
  imports: [DecimalPipe],
  styleUrl: './singlepage.css',
  templateUrl: './singlepage.html',
})
export class Singlepage implements OnInit {
  product : any;
  id :any;
  quantity = 1;

  @ViewChild('checkoutModal') checkoutModal?: ElementRef<HTMLDialogElement>;

 constructor(private apiService: Api, private cdr: ChangeDetectorRef,private ar:ActivatedRoute){}

ngOnInit(): void {
  this.id = this.ar.snapshot.params['id'];
  this.apiService.getProductId(this.id).subscribe((res:any)=>{
    this.product = res;
    this.cdr.detectChanges();
  });

}

openCheckout(): void {
  this.quantity = 1;
  this.checkoutModal?.nativeElement.showModal();
}

closeCheckout(): void {
  this.checkoutModal?.nativeElement.close();
}

changeQuantity(amount: number): void {
  this.quantity = Math.max(1, this.quantity + amount);
}

getCheckoutTotal(): number {
  return Number(this.product?.price || 0) * this.quantity;
}

closeOnBackdrop(event: MouseEvent): void {
  if (event.target === this.checkoutModal?.nativeElement) {
    this.closeCheckout();
  }
}
}

