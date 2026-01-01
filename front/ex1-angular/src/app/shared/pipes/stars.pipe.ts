import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'stars'
})
export class StarsPipe implements PipeTransform {

  transform(value: number | null | undefined): string {
    const maxStars = 5;
    const rating = Math.min(Math.max(value ?? 0, 0), maxStars);

    return '⭐'.repeat(rating) + '☆'.repeat(maxStars - rating);
  }

}
