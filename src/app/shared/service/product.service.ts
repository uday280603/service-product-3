import { Injectable } from '@angular/core';
import { Iproduct, Ires } from '../model/Iproduct';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  productArr : Iproduct[] = [
    {
      id: 1,
      name: 'Laptop',
      price: 55000,
      category: 'Electronics',
      stock: 10,
    },
    {
      id: 2,
      name: 'Smartphone',
      price: 25000,
      category: 'Electronics',
      stock: 15,
    },
    {
      id: 3,
      name: 'Headphones',
      price: 2000,
      category: 'Accessories',
      stock: 30,
    },
  ];

  constructor() {}

  editObjSub$ : Subject<Iproduct> = new Subject<Iproduct>();
  editObjObs : Observable<Iproduct> = this.editObjSub$.asObservable()

  fetchAll(): Observable<Iproduct[]>{
    return of(this.productArr)

  }

  createProduct(newObj : Iproduct) : Observable<Ires<Iproduct>>{
this.productArr.unshift(newObj);
return of({
  msg : `The product with id ${newObj.id} is Added successfully...!`,
  data : newObj
})

  }

  emitEditObj(editObj : Iproduct){
    this.editObjSub$.next(editObj)
  }

  onUpdate(updatedObj : Iproduct) : Observable<Ires<Iproduct>>{
    let GETINDEX = this.productArr.findIndex(p => p.id === updatedObj.id);
    this.productArr[GETINDEX] = updatedObj;
    return of({
      msg : `Thw product with id ${updatedObj.id} isUpdated Successfully..!`,
      data : updatedObj
    })
  }

  onREmoveProduct(removeId : number) : Observable<Ires<Iproduct>>{
    let GETINDEX = this.productArr.findIndex(p => p.id === removeId);
    let arr  = this.productArr.splice(GETINDEX,1);
    return of({
      msg : `The product with id ${removeId} is Removed Successfully..!`,
      data : arr[0]
    })
  }
}
