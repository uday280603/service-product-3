import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../../model/Iproduct';
import { ProductService } from '../../service/product.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { SnackbarService } from '../../service/snackbar.service';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-product-table',
  templateUrl: './product-table.component.html',
  styleUrls: ['./product-table.component.scss']
})
export class ProductTableComponent implements OnInit {

  getAllProducts !: Iproduct[]

  constructor(private _productService : ProductService , private _matDialog : MatDialog , private _snackbar : SnackbarService) { }

  ngOnInit(): void {
    this.getAll()
  }
  getAll(){
    this._productService.fetchAll()
    .subscribe({
      next : data =>{
        this.getAllProducts = data;
      },
      error : err =>{
        console.log(err);
        
      }
    })

  }

  onEditProduct(editObj : Iproduct){
    this._productService.emitEditObj(editObj)
    
  }
  onRemove(removeId : number){
    let config = new MatDialogConfig()
    config.disableClose = true;
    config.width = '400px';
    config.data = `Are you sure to remove the product with id ${removeId}..?`
    let matREf = this._matDialog.open(GetconfirmComponent,config);
    matREf.afterClosed().subscribe(getConfirm =>{
      if(getConfirm) {
        this._productService.onREmoveProduct(removeId)
        .subscribe({
          next : data =>{
            this._snackbar.openSnackbar(data.msg);
          }
        })
      }
    })

    
  }

  trackByFun(index :number ,  item : Iproduct){
    return item.id
  }

}
