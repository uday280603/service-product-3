import { NgFor } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from '../../model/Iproduct';
import { ProductService } from '../../service/product.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss'],
})
export class ProductFormComponent implements OnInit {
  editObjToPatch!: Iproduct;
  @ViewChild('productForm') productForm!: NgForm;

  isInEditMode: boolean = false;

  constructor(
    private _productService: ProductService,
    private _snackbar: SnackbarService,
  ) {}

  ngOnInit(): void {
    this.getEditObj();
  }

  onAddProduct() {
    if (this.productForm.valid) {
      let NEW_OBJ: Iproduct = {
        ...this.productForm.value,
        id: Date.now(),
      };
      this._productService.createProduct(NEW_OBJ).subscribe({
        next: (data) => {
          this._snackbar.openSnackbar(data.msg);
          this.productForm.reset();
        },
      });
    }
  }

  getEditObj() {
    this._productService.editObjObs.subscribe({
      next: (data) => {
        this.editObjToPatch = data;
        this.productForm.form.patchValue(data);
        this.isInEditMode = true;
      },
    });
  }

  onUpdate() {
    if (this.productForm.valid) {
      let UPDATED_OBJ: Iproduct = {
        ...this.productForm.value,
        id: this.editObjToPatch.id,
      };
      this._productService.onUpdate(UPDATED_OBJ).subscribe({
        next: (data) => {
          this._snackbar.openSnackbar(data.msg);
          this.isInEditMode = false;
           this.productForm.reset()
        },
        error: (err) => {
          this._snackbar.openSnackbar(err);
        },
      });
    }
  }
}
