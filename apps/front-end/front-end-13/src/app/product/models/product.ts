export interface Product {
  id: string,
  name: string,
  description: string,
  image: string,
  imageUpload: string;
  value: number,
  creationDate: string,
  active: true,
  supplierId: string,
  supplierName: string
}

export interface Supplier{
  id: string,
  name: string,
}