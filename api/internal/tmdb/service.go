package tmdb

import apiClient "flickpick-api/internal/api-client"

type TmdbService struct {
	Client  apiClient.Client
	TmdbUrl string
}
