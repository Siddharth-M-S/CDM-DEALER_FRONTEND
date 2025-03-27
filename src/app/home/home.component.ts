import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent 
{
  carMod = [
    {
      name: 'Renault Kwid',
      image: 'assets/kwid.jpg',
      description: 'Compact and stylish hatchback.',
      engine: '1.0L Petrol',
      power: '68 HP',
      topSpeed: '150 km/h',
      fuelEfficiency: '22 km/l',
    },
    {
      name: 'Renault Duster',
      image: 'assets/duster.jpg',
      description: 'Rugged and powerful SUV.',
      engine: '1.5L Diesel',
      power: '110 HP',
      topSpeed: '180 km/h',
      fuelEfficiency: '17 km/l',
    },
    {
      name: 'Renault Triber',
      image: 'assets/triber.jpg',
      description: 'Versatile 7-seater for families.',
      engine: '1.0L Petrol',
      power: '72 HP',
      topSpeed: '160 km/h',
      fuelEfficiency: '20 km/l',
    },
    {
      name: 'Renault Magnite',
      image: 'assets/magnite.jpg',
      description: 'Stylish and compact SUV.',
      engine: '1.0L Turbo Petrol',
      power: '100 HP',
      topSpeed: '190 km/h',
      fuelEfficiency: '18 km/l',
    }
  ];

  currentIndex = 0;
  nextCar() {
    console.log('Next Car clicked! Current Index:', this.currentIndex);
    if (this.currentIndex < this.carMod.length - 1) {
      this.currentIndex++;
    } else {
      this.currentIndex = 0; 
    }
    console.log('Next Car Index:', this.currentIndex);
  }

  previousCar() {
    console.log('Previous Car clicked! Current Index:', this.currentIndex);
    if (this.currentIndex > 0) {
      this.currentIndex--;
    } else {
      this.currentIndex = this.carMod.length - 1;
    }
    console.log('Previous Car Index:', this.currentIndex);
  }
  carModels = [
    {
      name: 'Renault Kwid',
      description: 'Compact, stylish, and packed with features.',
      image: 'assets/kwid.jpg',
    },
    {
      name: 'Renault Duster',
      description: 'Strong and capable for any adventure.',
      image: 'assets/duster.jpg',
    },
    {
      name: 'Renault Triber',
      description: 'Family car with ample space and versatility.',
      image: 'assets/triber.jpg',
    },
  ];

  viewCarDetails(model: any) {
    console.log('View details for', model.name);
  }
}


  