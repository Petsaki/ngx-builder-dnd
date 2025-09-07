import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DndModule } from '../../projects/ngx-builder-dnd/src/public-api';
import { BlockComponent } from './components/block/block.component';
import { StructureComponent } from './components/structure/structure.component';
import { SubStructureComponent } from './components/sub-structure/sub-structure.component';
import { BuilderService } from './services/builder.service';

@NgModule({
  declarations: [AppComponent, BlockComponent, StructureComponent, SubStructureComponent],
  imports: [BrowserModule, BrowserAnimationsModule, AppRoutingModule, DndModule],
  providers: [BuilderService],
  bootstrap: [AppComponent],
})
export class AppModule {}
