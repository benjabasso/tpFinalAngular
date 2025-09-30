import { Component } from '@angular/core';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { ProductCard } from '../../components/product-card/product-card';
import {ProductModel, ProductService} from "./products.service";
import { firstValueFrom } from 'rxjs';



@Component({
  selector: 'app-products',
  imports: [Header, Footer, ProductCard],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

  products: ProductModel[] = [];
  cargando: boolean = true;
  constructor(private productService: ProductService) {}

  async ngOnInit(): Promise<void> {
    try {
      const data = await firstValueFrom(this.productService.getProducts());
      this.products = data;

    } catch (error) {
      console.error('Error al consumir la data:', error);
    } finally {
      this.cargando = false;
    }

}
}