import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  constructor() {}

  ngOnInit() { console.log('ngOnInit HomePage'); }
  ionViewWillEnter() { console.log('ionViewWillEnter HomePage'); }
  ionViewDidEnter() { console.log('ionViewDidEnter HomePage'); }
  ionViewWillLeave() { console.log('ionViewWillLeave HomePage'); }
  ionViewDidLeave() { console.log('ionViewDidLeave HomePage'); }
  ionViewWillUnload() { console.log('ionViewWillUnload HomePage'); }
  
}
