import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Menu } from 'src/app/models/menu.model';
import { ProductManuService } from 'src/app/services/product-manu.service';

@Component({
  selector: 'app-manu-view',
  templateUrl: './manu-view.component.html',
  styleUrls: ['./manu-view.component.scss']
})
export class ManuViewComponent {
menuView!: Menu;
id!: string | null;
constructor(private acRouter: ActivatedRoute, private service: ProductManuService){};

ngOnInit(){
  this.id = this.acRouter.snapshot.paramMap.get('id');
  if(this.id){
    this.service.getMenuById(this.id).subscribe(value => this.menuView = value);
  }
}
}
