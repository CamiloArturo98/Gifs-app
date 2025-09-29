import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { GifsService } from '../../services/gif.service';
import { GifListComponent } from "../../components/gif-list/gif-list.component";

@Component({
  selector: 'gif-history-page',
  imports: [GifListComponent],
  templateUrl: './gif-history-page.component.html',
})
export default class GifHistoryPageComponent {
  gifService = inject( GifsService );
  q = toSignal(
    inject(ActivatedRoute).params.pipe(
      map( params => params['q'] ?? 'No query' )
    )
  )
  gifsByKey = computed( () => this.gifService.getHistoryGifs( this.q(  ) ) );
}
