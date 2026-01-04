import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-autor',
  templateUrl: './autor.page.html',
  styleUrls: ['./autor.page.scss'],
  standalone:false,
})
export class AutorPage implements OnInit {

  autor: {
    name: string;
    email: string;
    web: string;
    phone: string;
  };

  constructor() {
    this.autor = {
      name: 'Monse MG',
      email: 'monsemgarcia@gmail.com',
      web: 'http://www.asaberdondevamos.com',
      phone: '',
    };
   }

  ngOnInit() { console.log('ngOnInit AutorPage'); }
  ionViewWillEnter() { console.log('ionViewWillEnter AutorPage'); }
  ionViewDidEnter() { console.log('ionViewDidEnter AutorPage'); }
  ionViewWillLeave() { console.log('ionViewWillLeave AutorPage'); }
  ionViewDidLeave() { console.log('ionViewDidLeave AutorPage'); }
  ionViewWillUnload() { console.log('ionViewWillUnload AutorPage'); }

  
}
