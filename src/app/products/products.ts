import { ChangeDetectorRef, Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

import { Api } from '../api';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [CurrencyPipe, RouterLink],
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Product {
  cards: any[] = [];
    constructor(private Api_service: Api, private cdr: ChangeDetectorRef){}

    ngOnInit(){
      this.Api_service.getProducts().subscribe((res:any)=>{
        this.cards=res;
        this.cdr.detectChanges()
      })
    } 
}
