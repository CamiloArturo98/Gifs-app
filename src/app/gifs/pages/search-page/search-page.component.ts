import { Component, inject, signal } from '@angular/core';
import { GifListComponent } from "../../components/gif-list/gif-list.component";
import { GifsService } from '../../services/gif.service';
import { Gif } from '../../interfaces/gifs.interface';

@Component({
  selector: 'app-search-page',
  imports: [GifListComponent],
  templateUrl: './search-page.component.html',
})
export default class SearchPageComponent {

  gifService = inject( GifsService );
  gifs       = signal<Gif[]>([]);
  onSearch( q:string ){
    this.gifService.searchGifs(q).subscribe( resp => {
      this.gifs.set( resp );
    } );
  }
}
