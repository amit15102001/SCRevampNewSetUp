import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-base-campaign',
  standalone: false,
  templateUrl: './base-campaign.component.html',
  styleUrl: './base-campaign.component.scss',
})
export class BaseCampaignComponent implements OnInit {

  preLoginType: any = 'pre';
  openLoginType: any = 'open';
  chatbotLoginType: any = 'chatbot';
  
  constructor() { }

  ngOnInit(): void {
  }

}
