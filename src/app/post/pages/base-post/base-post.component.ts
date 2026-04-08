import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-base-post',
  standalone: false,
  templateUrl: './base-post.component.html',
  styleUrl: './base-post.component.scss',
})
export class BasePostComponent  implements OnInit  {

  loginType = "post";

  constructor() {}

  ngOnInit(): void {}
}


