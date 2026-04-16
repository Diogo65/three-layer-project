import { Component } from '@angular/core';
import { Supplier } from '../models/supplier';
import { DomSanitizer } from '@angular/platform-browser';

import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detalhes',
  templateUrl: './details.component.html'
})
export class DetailsComponent {

  supplier: Supplier = new Supplier();
  addressMap;

  constructor(
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer) {

      this.supplier = this.route.snapshot.data['supplier'];
      this.addressMap = this.sanitizer.bypassSecurityTrustResourceUrl("https://www.google.com/maps/embed/v1/place?q=" + this.FullAddress() + "&key=AIzaSyAP0WKpL7uTRHGKWyakgQXbW6FUhrrA5pE");
  }

  public FullAddress(): string {
    return this.supplier.address.street + ", " + this.supplier.address.number + " - " + this.supplier.address.neighborhood + ", " + this.supplier.address.city + " - " + this.supplier.address.state;
  }
}
