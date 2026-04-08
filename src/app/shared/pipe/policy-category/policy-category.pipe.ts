import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'policyCategory',
  pure: true ,// important for performance,
    standalone: false

})
export class PolicyCategoryPipe implements PipeTransform {

  private policyRules = [
    {
      policyType: ['traditional', 'health'],
      policyTypeSub: ['health insurance', 'term assurance'],
      category: 'Protection',
    },
    {
      policyType: ['traditional'],
      policyTypeSub: ['term assurance'],
      category: 'Protection - TROP',
    },
    {
      policyType: ['traditional'],
      policyTypeSub: ['variable life insurance', 'endowment'],
      category: 'Savings - Non-Participating',
    },
    {
      policyType: ['traditional', 'endowment'],
      policyTypeSub: [
        'endowment',
        'endowment plan',
        'money back',
        'traditional',
        'whole life',
      ],
      category: 'Savings - Par',
    },
    {
      policyType: ['ulip'],
      policyTypeSub: ['ulip'],
      category: 'ULIP',
    },
    {
      policyType: ['ulip pension'],
      policyTypeSub: ['ulip'],
      category: 'Retirement - ULIP',
    },
    {
      policyType: ['pension', 'individual pension', 'pension qrops'],
      policyTypeSub: ['pension', 'individual pension'],
      category: 'Retirement - Non ULIP',
    },
  ];

  transform(policyType: string, policyTypeSub: string): string {
    if (!policyType || !policyTypeSub) {
      return 'N/A';
    }

    const pt = policyType.toLowerCase().trim();
    const pts = policyTypeSub.toLowerCase().trim();

    const rule = this.policyRules.find(r =>
      r.policyType.some(t => pt.includes(t)) &&
      r.policyTypeSub.some(s => pts.includes(s))
    );

    return rule?.category ?? 'N/A';
  }
}

