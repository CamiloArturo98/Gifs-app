import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { environment } from '@environments/environment';
import type { GiphyResponse } from '../interfaces/giphy.interface';
import { Gif } from '../interfaces/gifs.interface';
import { GifMapper } from '../mapper/mapper';
import { map, Observable, tap } from 'rxjs';

const getHistoryToLocalStorage = () => {
  const history = localStorage.getItem('History');
  return history ? JSON.parse( history ) : {  };
}

@Injectable({providedIn: 'root'})
export class GifsService {
  private htpp = inject(HttpClient);

  trendingGifs        = signal<Gif[]>( [] );
  trendingGifsLoading = signal(false);
  private trendingPage = signal<number>(0);

  trendingGifGroup = computed<Gif[][]>( () => {
    const group = [];
    for( let i = 0; i < this.trendingGifs().length; i +=3 ) {
      group.push( this.trendingGifs().slice( i, i + 3 ) );
    }
    return group;
  } );

  historySearch       = signal<Record<string, Gif[]>>(getHistoryToLocalStorage());
  historyKeys         = computed( () => Object.keys(this.historySearch()) );

  constructor(){
    this.loadTrendingGifs();
  }
  loadTrendingGifs() {
    if( this.trendingGifsLoading() ) return;

    this.trendingGifsLoading.set(true);

    this.htpp.get<GiphyResponse>( `${ environment.giphyUrl }/gifs/trending`, {

      params: {
        api_key : environment.api_key,
        limit   : 20,
        offset  : this.trendingPage() * 20,
      }

    } ).subscribe( (response) => {
      const gifs = GifMapper.mapGiphyItemsToGiftArray(response.data);
      this.trendingGifs.update(currentGifs => [
        ...currentGifs,
        ... gifs
      ]);
        this.trendingPage.update( currentPage => currentPage + 1 );
        this.trendingGifsLoading.set( false );
    } );
  }

  searchGifs( q:string ):  Observable<Gif[]>{

    return this.htpp.get<GiphyResponse>( `${ environment.giphyUrl }/gifs/search`, {

      params: {
        api_key : environment.api_key,
        limit   : 20,
        q : q,
      }

    } ).pipe (
      map( ({ data }) => data ),
      map( (items) => GifMapper.mapGiphyItemsToGiftArray(items) ),

      // HISTORY

      tap( items => {
          this.historySearch.update( currentHistory => ({
              ...currentHistory,
              [q.toLowerCase()] : items
          }) )
      } )
    )
  }
  getHistoryGifs( q:string ): Gif[] {
    return this.historySearch()[ q ] ?? [  ];
  }
  saveHistoryToLocalStoarge = effect( () => {
    localStorage.setItem( 'History', JSON.stringify( this.historySearch() ) );
  } )
}
