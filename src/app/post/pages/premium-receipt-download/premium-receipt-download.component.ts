import { Component } from '@angular/core';

@Component({
  selector: 'app-premium-receipt-download',
  standalone: false,
  templateUrl: './premium-receipt-download.component.html',
  styleUrl: './premium-receipt-download.component.scss'
})
export class PremiumReceiptDownloadComponent {

  tabs = [
    {
      id: '1',

      name: 'Smart Platina Plus',

      number: 'IGS089002',

      policyNumber: '1223458922',

      status: 'Active',

      type: 'SAVINGS PLAN',

      active: true,

      frequency: 'Yearly',

      sumassured: '₹12,000,000',

      FUP: '10 Apr 2026',

      PremiumAmount: '₹19,612',
    },

    {
      id: '2',

      name: 'Smart Fortune Plus',

      number: 'IGS089002',

      policyNumber: '4567890111',

      status: 'Inactive',

      type: 'INVESTMENT PLAN',

      active: false,
      frequency: 'Yearly',

      sumassured: '₹15,000,000',

      FUP: '10 Jun 2028',

      PremiumAmount: '₹19,000',
    },

    {
      id: '3',

      name: 'Smart Elite Plus',

      number: 'IGS089003',

      policyNumber: '8877665544',

      status: 'Active',

      type: 'WEALTH PLAN',

      active: false,
      frequency: 'Yearly',

      sumassured: '₹9,000,000',

      FUP: '10 Jun 1998',

      PremiumAmount: '₹15,612',
    },

    {
      id: '4',

      name: 'Smart Fortune Plus',

      number: 'IGS089002',

      policyNumber: '4567890111',

      status: 'Inactive',

      type: 'INVESTMENT PLAN',

      active: false,
      frequency: 'Yearly',

      sumassured: '₹10,990,000',

      FUP: '10 Jun 2016',

      PremiumAmount: '₹19,912',
    },

    {
      id: '5',

      name: 'Smart Elite Plus',

      number: 'IGS089003',

      policyNumber: '8877665544',

      status: 'Active',

      type: 'WEALTH PLAN',

      active: false,
      frequency: 'Yearly',

      sumassured: '₹10,000,999',

      FUP: '10 Jun 2026',

      PremiumAmount: '₹10,912',
    },

    {
      id: '6',

      name: 'Smart Fortune Plus',

      number: 'IGS089002',

      policyNumber: '4567890111',

      status: 'Inactive',

      type: 'INVESTMENT PLAN',

      active: false,
      frequency: 'Yearly',

      sumassured: '₹10,000,000',

      FUP: '10 Jun 2026',

      PremiumAmount: '₹19,612',
    },

    {
      id: '7',

      name: 'Smart Elite Plus',

      number: 'IGS089003',

      policyNumber: '8877665544',

      status: 'Active',

      type: 'WEALTH PLAN',

      active: false,
      frequency: 'Yearly',

      sumassured: '₹10,000,000',

      FUP: '10 Jun 2026',

      PremiumAmount: '₹19,612',
    },
  ];

  onActiveTabChanged(tab: any) {
    console.log('Parent got active tab:', tab);

    // 👉 you can now update parent data or trigger logic
  }

}
