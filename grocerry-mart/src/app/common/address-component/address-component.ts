import { Component, signal } from '@angular/core';
import { Address } from '../../interface/address';

@Component({
  selector: 'app-address-component',
  imports: [],
  templateUrl: './address-component.html',
  styleUrl: './address-component.css',
})
export class AddressComponent {

  selectedAddressId: number = 0;

  addressList = signal<Address[]>([
    {
      addId: 1,
      name: "Amarjeet Jaiswar",
      mobileNumber: 1234567892,
      address1: "372, Laxmi Kirana Store, Sangam Nagar, Salt Pant Road",
      address2: "Antop Hill, Wadala Ease",
      landmark: "Near Fire Brigade",
      city: "Pune",
      pincode: 123456,
      state: "Maharashtra",
      addType: "home",
      default: true
    },
    {
      addId: 2,
      name: "Jaiswar Amarjeet",
      mobileNumber: 1234567890,
      address1: "24, 3rd floor, Vankat Padmavati PG, Behinde Persistent office",
      address2: "Shivaji Nagar Chawk, Hinjewadi Phase 1",
      landmark: "Near Music Audotoriam",
      city: "Pune",
      pincode: 123456,
      state: "Maharashtra",
      addType: "office",
      default: false
    },
    {
      addId: 2,
      name: "Jaiswar Prisha",
      mobileNumber: 9988776655,
      address1: "324, 3rd floor, B-wing, Wanghini mahal",
      address2: "Maharana pratap station road, Bhayander west",
      landmark: "opposit Poddar School",
      city: "Thane",
      pincode: 123456,
      state: "Maharashtra",
      addType: "Home",
      default: false
    }
  ]);
}
