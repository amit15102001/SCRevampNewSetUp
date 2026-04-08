import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class KeyWordSearchService {
  constructor() {}
  keywordList = [
    { key: ['fund switch', 'change'], value: 'post/fund-switch' },
    { key: ['fund redirection', 'change'], value: 'post/fund-redirection' },
    { key: ['fund value', 'account value'], value: 'post/fund-value' },
    {
      key: ['update premium frequency', 'mode'],
      value: 'post/update-frequency',
    },
    { key: ['update bank account', 'bank'], value: 'post/update-bank-account' },
    {
      key: [
        'update address',
        'communication',
        'mailing',
        'correspondance',
        'permanent',
        'kyc',
      ],
      value: 'post/address-list',
    },
    { key: ['update pan'], value: 'post/update-pan' },
    { key: ['update email id'], value: 'post/update-email' },
    {
      key: ['payment history', 'premium', 'payout', 'total'],
      value: 'post/payment-history',
    },
    {
      key: ['premium paid acknowledgement', 'statement'],
      value: 'post/statements-and-documents',
    },
    {
      key: [
        'premium paid certificate',
        'statement',
        'ppc',
        'it certificate',
        'tax certificate',
      ],
      value: 'post/statements-and-documents',
    },
    {
      key: ['renewal premium receipt', 'payment receipt'],
      value: 'post/statements-and-documents',
    },
    {
      key: [
        'policy bond download',
        'soft copy',
        'policy document',
        'Duplicate',
      ],
      value: 'post/statements-and-documents',
    },
    {
      key: [
        'unit statement',
        'account statement',
        'fund value statement',
        'ulip',
      ],
      value: 'post/statements-and-documents',
    },
    {
      key: ['tds certificate', 'tax deducted certificate'],
      value: 'post/statements-and-documents',
    },
    {
      key: ['revival quote', 'quotation', 'revive'],
      value: 'post/online-revival-quotation',
    },
    {
      key: ['partial withdraw quote', 'withdrawal', 'quotation'],
      value: 'post/partial-withdrawal-quote',
    },
    { key: ['loan quote', 'quotation'], value: 'post/loan-quote' },
    {
      key: [
        'submit coe',
        'certificate of existence',
        'e-coe',
        'life certificate',
        'annuity',
      ],
      value: 'post/certificate-of-existence',
    },
    {
      key: ['upload maturity / claims benefit docs'],
      value: 'post/claim-tracker',
    },
    {
      key: [
        'set auto pay',
        'emandate',
        'auto debit',
        'standing instruction',
        'si',
        'ecs',
      ],
      value: 'post/set-auto-pay',
    },
    {
      key: ['update preferred debit date', 'change', 'debit date', 'hit date'],
      value: 'post/update-debit-date',
    },
    {
      key: ['service request tracker', 'sr', 'status'],
      value: 'post/track-your-sercive-request',
    },
    {
      key: ['proposal tracker', 'application', 'onboarding', 'status'],
      value: 'post/proposal-list',
    },
    {
      key: ['claim tracker', 'death', 'survival claim', 'status'],
      value: 'post/claim-tracker',
    },
    {
      key: [
        'online premium payment',
        'pay premium',
        'renewal',
        'installment',
        'renew',
      ],
      value: 'post/pay-renewal',
    },
    {
      key: ['online revival payment', 'revival', 'renew', 'dgh'],
      value: 'post/online-revival-quotation',
    },
    { key: ['bonus info'], value: 'post/bonus-details' },
    { key: ['Lapsed Terminated refunded'], value: 'post/LTR-request' },
    { key: ['Demat/Remat'], value: 'post/demat-remat' },
    { key: ['Premium Holiday'], value: 'post/premium-holiday' },
    {
      key: ['abr rider', 'abr', 'rider'],
      value: 'post/abr-rider',
    },
  ];
}
