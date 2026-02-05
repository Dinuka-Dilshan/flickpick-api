package main

import (
	"context"
	apiClient "flickpick-api/internal/api-client"
	"flickpick-api/internal/imdb"
	mediaitems "flickpick-api/internal/media-items"
	"flickpick-api/internal/models"
	"flickpick-api/internal/tmdb"
	"os"

	"github.com/aws/aws-lambda-go/events"
	"github.com/aws/aws-lambda-go/lambda"
)

var mediaItemService mediaitems.MediaItemService

func init() {
	tmdbApiKey := os.Getenv("TMDB_API_KEY")

	client := apiClient.CreateApiClient(tmdbApiKey)

	mediaItemService = mediaitems.MediaItemService{
		ImdbClient: imdb.ImdbService{
			Client:     *client,
			GraphqlUrl: "https://caching.graphql.imdb.com/",
			SearchUrl:  "https://v3.sg.media-imdb.com/suggestion/",
		},
		TmdbClient: tmdb.TmdbService{
			Client:  *client,
			TmdbUrl: "https://api.themoviedb.org/3/",
		},
	}
}

var handleRequest models.AwsLAmbdaFunction = func(ctx context.Context, request events.APIGatewayV2HTTPRequest) (events.APIGatewayV2HTTPResponse, error) {

	mediaType, mediaTypeOk := request.PathParameters["mediaType"]
	if !mediaTypeOk || (mediaType != "tv" && mediaType != "movie") {
		return models.CreateApiErrorResponse("Invalid request", 400), nil
	}

	id, ok := request.PathParameters["id"]

	if !ok || len(id) == 0 {
		return models.CreateApiErrorResponse("Invalid id", 400), nil
	}

	item, errors := mediaItemService.GetMediaItemDetails(id, mediaType)

	if len(errors) > 1 {
		return models.CreateApiErrorResponse("Unknown error occured", 500), nil
	}

	return models.CreateApiSuccessResponse(item, 200), nil
}

func main() {
	lambda.Start(handleRequest)
}
