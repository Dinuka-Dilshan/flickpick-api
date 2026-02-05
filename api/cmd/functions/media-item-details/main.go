package main

import (
	"context"
	apiClient "flickpick-api/internal/api-client"
	"flickpick-api/internal/imdb"
	"flickpick-api/internal/models"
	"flickpick-api/internal/tmdb"
	"os"

	"github.com/aws/aws-lambda-go/events"
	"github.com/aws/aws-lambda-go/lambda"
)

var api Api

func init() {
	tmdbApiKey := os.Getenv("TMDB_API_KEY")

	client := apiClient.CreateApiClient(tmdbApiKey)

	api = Api{
		imdbClient: imdb.Imdb{
			Client:     *client,
			GraphqlUrl: "https://caching.graphql.imdb.com/",
			SearchUrl:  "https://v3.sg.media-imdb.com/suggestion/",
		},
		tmdbClient: tmdb.Tmdb{
			Client:  *client,
			TmdbUrl: "https://api.themoviedb.org/3/",
		},
	}
}

func handleRequest(ctx context.Context, request events.APIGatewayV2HTTPRequest) (events.APIGatewayV2HTTPResponse, error) {

	mediaType, mediaTypeOk := request.PathParameters["mediaType"]
	if !mediaTypeOk || (mediaType != "tv" && mediaType != "movie") {
		return models.CreateApiErrorResponse("Invalid request", 400), nil
	}

	id, ok := request.PathParameters["id"]

	if !ok || len(id) == 0 {
		return models.CreateApiErrorResponse("Invalid id", 400), nil
	}

	item, errors := api.getMediaItemDetails(id, mediaType)

	if len(errors) > 1 {
		return models.CreateApiErrorResponse("Unknown error occured", 500), nil
	}

	return models.CreateApiSuccessResponse(item, 200), nil
}

func main() {
	lambda.Start(handleRequest)
}
