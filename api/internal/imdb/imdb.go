package imdb

import apiClient "flickpick-api/internal/api-client"

type Imdb struct {
	Client     apiClient.Client
	GraphqlUrl string
	SearchUrl  string
}
