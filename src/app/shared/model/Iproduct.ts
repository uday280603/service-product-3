export interface Iproduct {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
}


export interface Ires<T>{
    msg : string;
    data : T
}