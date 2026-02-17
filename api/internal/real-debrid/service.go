package realdebrid

import apiClient "flickpick-api/internal/api-client"

type RealDebridService struct {
	clientId   string
	httpClient *apiClient.Client
	authUrl    string
}

func CreateRealDebridService(
	clientId string,
	httpClient *apiClient.Client,
	authUrl string) *RealDebridService {
	return &RealDebridService{
		clientId:   clientId,
		httpClient: httpClient,
		authUrl:    authUrl,
	}
}
