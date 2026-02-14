import { Component } from '@angular/core';
import { Iplayers } from './shared/model/players';
import { cricketPlayers } from './shared/const/players';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  searchPlayer : string = ''
  title = 'We all face times when we need a little encouragement and motivation to keep going. Whether it’s a personal challenge, a professional obstacle, or simply needing a boost in everyday life, the right words can inspire and uplift. Below, we’ve compiled a collection of over 100 quotes from various leaders, thinkers, and influencers to provide that much-needed motivation. These quotes focus on perseverance, success, personal growth, and the power of resilience, with each one offering a unique message of encouragement.';

  playersArr : Array<Iplayers> = cricketPlayers
}
