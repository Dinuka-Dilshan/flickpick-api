package main

import (
	"context"
	apiClient "flickpick-api/internal/api-client"
	"flickpick-api/internal/imdb"
	"flickpick-api/internal/models"

	"github.com/aws/aws-lambda-go/events"
	"github.com/aws/aws-lambda-go/lambda"
)

var imdbService *imdb.ImdbService

func init() {
	imdbService = &imdb.ImdbService{
		Client:    *apiClient.CreateApiClient("", true),
		SearchUrl: "https://v3.sg.media-imdb.com/suggestion/",
	}
}

var handleRequest models.AwsLAmbdaFunction = func(ctx context.Context, request events.APIGatewayV2HTTPRequest) (events.APIGatewayV2HTTPResponse, error) {

	query, ok := request.QueryStringParameters["q"]

	if !ok || len(query) == 0 {
		return models.CreateApiErrorResponse("invalid query", 400), nil
	}

	response, err := imdbService.SearchMediaItem(query)
	if err != nil {
		return models.CreateApiErrorResponse("unknown error", 500), nil
	}

	return models.CreateApiSuccessResponse(response, 200), nil

}

func main() {
	lambda.Start(handleRequest)
}
