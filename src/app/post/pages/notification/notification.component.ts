import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';

@Component({
  selector: 'app-notification',
  standalone: false,
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss',
})
export class NotificationComponent implements OnInit {

  notifications: any[] = [];

  readonly DEFAULT_ICON = 'assets/images/email.png';

  private readonly ICON_MAP: Record<string, string> = {
    renewal: 'assets/images/svgicons/Quick Pay.svg',
    maturity: 'assets/images/svgicons/Quick Pay.svg',
    issuance: 'assets/images/svgicons/Policy-Issuance-pending.svg',
    lapsed: 'assets/images/svgicons/Quick Pay.svg',
    pinLength: 'assets/images/svgicons/Quick Pay.svg',
    PanCard: 'assets/images/svgicons/PAN-update-01-01.svg',
    Email: 'assets/images/svgicons/Update-your-email-address-01.svg',
    Emandate: 'assets/images/svgicons/auto_debit.svg',
    LinkMobileNotification: 'assets/images/svgicons/Policy-Issuance-pending.svg',
    LinkEmailNotification: 'assets/images/svgicons/Policy-Issuance-pending.svg',
    LinkBankAccountDetailNotification: 'assets/images/svgicons/Policy-Issuance-pending.svg',
  };

  constructor(
    private sessionStorageService: SessionStorageService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.prepareNotifications();
  }

  prepareNotifications() {
    const list = this.sessionStorageService.getNotificationsData() || [];

    this.notifications = list.map((item: any) => ({
      icon: this.getIcon(item.type),
      message: this.getMessage(item),
      route: this.getRoute(item.type)
    }));
  }

  getIcon(type: string): string {
    return this.ICON_MAP[type] || this.DEFAULT_ICON;
  }

  getMessage(notificationObj: any): string {

    const d = notificationObj?.data || {};

    switch (notificationObj.type) {

      case 'renewal':
        return `Your policy #${d.policyNumber} is due for renewal on ${d.unpaidPremium}.
                Please ensure timely payment to continue enjoying your benefits.`;

      case 'maturity':
        return `Policy #${d.policyNumber} matures on ${d.maturityDate}.
                Please upload necessary documents to process maturity proceeds.`;

      case 'issuance':
        return `Your Application #${d.policyNumber} has been issued on ${d.policyIssueDate}.
                Thanks for choosing SBI Life.`;

      case 'lapsed':
        return `Alert! Policy #${d.policyNumber} will lose benefits if not renewed before ${d.unpaidPremium}.
                Renew now to keep benefits active.`;

      case 'pinLength':
      case 'PanCard':
      case 'Email':
      case 'Emandate':
        return d;

      case 'LinkMobileNotification':
        return `To update your registered Mobile number, please visit your nearest SBI Life Branch.`;

      case 'LinkEmailNotification':
        return 'To update your registered Email ID,';

      case 'LinkBankAccountDetailNotification':
        return 'To update your registered Bank Account details,';

      default:
        return d || 'You have a new notification.';
    }
  }

  getRoute(type: string): string | null {
    switch (type) {
      case 'LinkEmailNotification':
        return '/post/update-email';
      case 'LinkBankAccountDetailNotification':
        return '/post/update-bank-account';
      default:
        return null;
    }
  }

  onNotificationClick(route: string | null) {
    if (route) {
      this.router.navigate([route]);
    }
  }

}