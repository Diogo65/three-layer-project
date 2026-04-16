import { Address } from './adress';
import { Product } from 'src/app/product/models/product';

export class Supplier {
    id: string;
    name: string;
    document: string;
    active: boolean;
    supplierType: number;
    address: Address;
    products: Product[]
}

