import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductManuService } from 'src/app/services/product-manu.service';

@Component({
  selector: 'app-manu-form',
  templateUrl: './manu-form.component.html',
  styleUrls: ['./manu-form.component.scss'],
})
export class ManuFormComponent implements OnInit {
  menuForm!: FormGroup;
  id!: string | null;

  constructor(
    private fb: FormBuilder,
    private service: ProductManuService,
    private router: Router,
    private acRouter: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.menuForm = this.fb.group({
      name: ['', [Validators.required]],
      description: ['', [Validators.required]],
      price: [0, [Validators.required, Validators.min(0)]],
      category: ['', [Validators.required]],
      image: ['', [Validators.required]],
      calories: [null], // optional
      prepTime: [null], // optional
      ingredients: this.fb.array([]), // optional array of strings
      available: [true], // default true
    });

    this.id = this.acRouter.snapshot.paramMap.get('id');
    if (this.id) {
      this.service
        .getMenuById(this.id)
        .subscribe((value) => this.menuForm.patchValue(value));
    }
  }

  onSubmit() {
    if (this.menuForm.valid) {
      const data = this.menuForm.value;

      if (this.id) {
        this.service.updateMenu(this.id, data).subscribe({
          next: () => {
            alert('Menu updated successfully.');
          },
          error: (err) => console.error(err),
        });
      } else {
        this.service.addMenu(data).subscribe({
          next: () => {
            alert('Menu added successfully.');
            this.menuForm.reset({ available: true });
          },
          error: (err) => console.error(err),
        });
      }
      this.router.navigate(['/menu/list'])
    } else {
      this.menuForm.markAllAsTouched();
    }
  }
}
