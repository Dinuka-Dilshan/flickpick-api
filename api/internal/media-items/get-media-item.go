package mediaitems

import (
	"flickpick-api/internal/models"
	"log/slog"
	"sync"
)

func (mediaItemService *MediaItemService) GetMediaItemDetails(imdbId, mediaItemType string) (*models.MediaItem, []error) {

	type result struct {
		provider string //imdb or tmdb
		item     *models.MediaItem
		error    error
	}

	resultChannel := make(chan result, 2)
	var wg sync.WaitGroup
	wg.Go(func() {
		err, item := mediaItemService.TmdbClient.GetTmdbMediaItemDetails(imdbId, mediaItemType)

		resultChannel <- result{
			provider: "tmdb",
			item:     item,
			error:    err,
		}
	})

	wg.Go(func() {
		err, item := mediaItemService.ImdbClient.GetImdbMediaItemDetails(imdbId)

		resultChannel <- result{
			provider: "imdb",
			item:     item,
			error:    err,
		}
	})

	wg.Wait()
	close(resultChannel)

	var mediaItem models.MediaItem
	var errors []error

	for result := range resultChannel {
		if result.error != nil {
			slog.Error(result.error.Error())
			errors = append(errors, result.error)
			continue
		}

		if result.provider == "imdb" {
			backdrop := mediaItem.Artwork.Backdrop
			mediaItem = *result.item
			mediaItem.Artwork.Backdrop = backdrop
		} else {
			// we only use backdrop from tmdb
			mediaItem.Artwork.Backdrop = result.item.Artwork.Backdrop
		}
	}

	return &mediaItem, errors

}
