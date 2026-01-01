import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HighlightDirective } from './directives/highlight.directive';
import { StarsPipe } from './pipes/stars.pipe';
import { UppercaseFirstPipe } from './pipes/uppercase-first.pipe';



@NgModule({
  declarations: [
    HighlightDirective,
    StarsPipe,
    UppercaseFirstPipe
  ],
  imports: [
    CommonModule
  ],
    exports: [
    HighlightDirective,   // ⬅️ OBLIGATOIRE
    StarsPipe ,
    UppercaseFirstPipe
     
  ]
})
export class SharedModule { }
