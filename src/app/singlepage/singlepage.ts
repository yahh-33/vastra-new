import { Component } from '@angular/core';
import { Api } from '../api';
import { ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-singlepage',
  imports: [],
  templateUrl: './singlepage.html',
  styleUrl: './singlepage.css',
})
export class Singlepage {
  singleData: any;
  productId: any;
  constructor(private api:Api, private cdr: ChangeDetectorRef, private ar: ActivatedRoute){}
  ngOnInit() {

        this.productId = this.ar.snapshot.params['id'];
        this.api.getSingleProduct(this.productId).subscribe((res: any) => {
          this.singleData = res;
          this.cdr.detectChanges();
        });
    };
  }

