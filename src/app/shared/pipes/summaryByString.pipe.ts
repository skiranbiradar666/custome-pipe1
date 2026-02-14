import { Pipe, PipeTransform } from "@angular/core";



@Pipe({
    name : 'summaryByString'
})
export class SummaryByStringPipe implements PipeTransform{

    transform(value:string, limit : number = 30) {

        if(value.length === 0){
            return ""
        }
        return value.substring(0, limit) + '...'
        
    }
}