package imdb

import apiClient "flickpick-api/internal/api-client"

type ImdbService struct {
	Client     apiClient.Client
	GraphqlUrl string
	SearchUrl  string
}
