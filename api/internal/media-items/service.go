package mediaitems

import (
	"flickpick-api/internal/imdb"
	"flickpick-api/internal/tmdb"
)

type MediaItemService struct {
	ImdbClient imdb.ImdbService
	TmdbClient tmdb.TmdbService
}
