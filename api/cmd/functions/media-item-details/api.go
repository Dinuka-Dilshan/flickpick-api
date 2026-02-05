package main

import (
	"flickpick-api/internal/imdb"
	"flickpick-api/internal/tmdb"
)

type Api struct {
	imdbClient imdb.Imdb
	tmdbClient tmdb.Tmdb
}
