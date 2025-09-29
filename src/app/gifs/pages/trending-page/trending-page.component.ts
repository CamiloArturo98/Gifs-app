import { AfterViewInit, Component, ElementRef, inject, viewChild } from '@angular/core';
import { GifsService } from '../../services/gif.service';
import { ScrollService } from '../../shared/services/scroll-state.service';


@Component({
  selector: 'app-trending-page',
  templateUrl: './trending-page.component.html',
})
export default class TrendingPageComponent implements AfterViewInit {

  gifsService        = inject( GifsService );
  scrollStateService = inject( ScrollService );
  scrollDiv          = viewChild<ElementRef<HTMLDivElement>>('groupDiv');

  ngAfterViewInit(): void {
    const scroll = this.scrollDiv()?.nativeElement;
    if( !scroll ) return;

    scroll.scrollTop = this.scrollStateService.trendingScrollState();
  }

  onScroll( event: Event ) {
    const scroll = this.scrollDiv()?.nativeElement;
    if( !scroll ) return;
    const scrollTop    = scroll.scrollTop,
          clientHeight = scroll.clientHeight,
          scrollHeight = scroll.scrollHeight,
          isAtBottom   = scrollTop + clientHeight + 300 >=scrollHeight;
          this.scrollStateService.trendingScrollState.set( scrollTop );
          if( isAtBottom ) {
            this.gifsService.loadTrendingGifs();
          }
        }

}
