import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-base-pre',
  standalone: false,
  templateUrl: './base-pre.component.html',
  styleUrl: './base-pre.component.scss',
})
export class BasePreComponent implements OnInit  {

  loginType = "pre";

  constructor() {}

  ngOnInit(): void {}

}
