import { Component, inject } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '@products/services/products.service';
import { map } from 'rxjs';
import { ProductCard } from '@products/components/product-card/product-card';
import { Pagination } from '@shared/components/pagination/pagination';
import { PaginationService } from '@shared/components/pagination/pagination.service';

@Component({
  selector: 'app-gender-pages',
  imports: [ProductCard, Pagination],
  templateUrl: './gender-pages.html',
})
export class GenderPages {
  route = inject(ActivatedRoute);
  productService = inject(ProductService);
  paginationServices = inject(PaginationService);

  gender = toSignal(this.route.params.pipe(map(({ gender }) => gender)));

  productResource = rxResource({
    params: () => ({ gender: this.gender(), page: this.paginationServices.currentPage() - 1 }),
    stream: ({ params }) => {
      return this.productService.getProducts({
        gender: params.gender,
        offset: params.page * 9,
      });
    },
  });
}
