import { Controller, Get, Param, Query } from "@nestjs/common";
import { ProductsService } from "./products.service";

@Controller("products")
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  async getProducts(
    @Query("category") category?: string,
    @Query("division") division?: string,
    @Query("search") search?: string,
    @Query("featured") featured?: string,
    @Query("sort") sort?: string
  ) {
    return this.productsService.getAllProducts({
      category,
      division,
      search,
      featured: featured === "true" ? true : featured === "false" ? false : undefined,
      sort,
    });
  }

  @Get("featured")
  async getFeatured() {
    return this.productsService.getAllProducts({ featured: true });
  }

  @Get("categories")
  async getCategories() {
    return this.productsService.getCategories();
  }

  @Get("divisions")
  async getDivisions() {
    return this.productsService.getDivisions();
  }

  @Get(":slug")
  async getProduct(@Param("slug") slug: string) {
    return this.productsService.getProductBySlug(slug);
  }
}
