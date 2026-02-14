import { Pipe, PipeTransform } from '@angular/core';
import { Iplayers } from '../model/players';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(playersArr: Array<Iplayers>, searchValue : string) : Array<Iplayers> {
    if(!searchValue){
      return playersArr
    }
    return playersArr.filter(p =>{
      return p.team.toLocaleLowerCase().includes(searchValue.toLocaleLowerCase())
      
    })
  }

}
