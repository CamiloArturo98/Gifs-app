import { Gif } from "../interfaces/gifs.interface";
import { GiphyItem } from "../interfaces/giphy.interface";

export class GifMapper {
  static mapGiphyItemToGif ( giphyItem: GiphyItem ): Gif {
    return {
      id    : giphyItem.id,
      title : giphyItem.title,
      url   : giphyItem.images.original.url,
    }
  }

  static mapGiphyItemsToGiftArray( giphyItems: GiphyItem[] ): Gif[] {
    return giphyItems.map( this.mapGiphyItemToGif );
  }
}
