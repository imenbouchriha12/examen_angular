export class Menu{
    id:number
    title:string
    image:string
    description:string
    mark: number = 0;           // valeur par défaut
    approved: boolean = false;  // valeur par défaut
    reservations:number[]
}