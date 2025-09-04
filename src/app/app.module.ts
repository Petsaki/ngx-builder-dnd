import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DndModule } from '../../projects/ngx-builder-dnd/src/public-api';
import { BlockComponent } from './components/block/block.component';

@NgModule({
  declarations: [AppComponent, BlockComponent],
  imports: [BrowserModule, BrowserAnimationsModule, AppRoutingModule, DndModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
